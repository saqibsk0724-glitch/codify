import { auth, clerkClient } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";

import { Prisma } from "../../../generated/prisma";
import { db } from "@/server/db";

export default async function SyncUser() {
  const { userId } = await auth.protect();
  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  const emailAddress = user.primaryEmailAddress?.emailAddress;
  if (!emailAddress) notFound();

  const profile = {
    emailAddress,
    imageUrl: user.imageUrl,
    firstName: user.firstName,
    lastName: user.lastName,
  };

  try {
    await db.user.upsert({
      where: { id: userId },
      update: profile,
      create: { id: userId, ...profile },
    });
  } catch (error) {
    const unreachable =
      (error instanceof Prisma.PrismaClientInitializationError &&
        (error.errorCode === "P1001" ||
          error.message.includes("Can't reach database server"))) ||
      (error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P1001");
    if (!unreachable) throw error;

    return (
      <main className="m-auto p-6">
        <p>We couldn’t reach the database to sync your account.</p>
        <a href="/sync-user" className="underline">
          Try again
        </a>
      </main>
    );
  }

  redirect("/dashboard");
}
