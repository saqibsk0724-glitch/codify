import { auth, clerkClient } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";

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

  await db.user.upsert({
    where: { id: userId },
    update: profile,
    create: { id: userId, ...profile },
  });

  redirect("/dashboard");
}
