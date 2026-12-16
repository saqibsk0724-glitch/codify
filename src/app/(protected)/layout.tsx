import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import type { ReactNode } from "react";

export default async function SidebarLayout({
  children,
}: {
  children: ReactNode;
}) {
  await auth.protect();

  return (
    <main className="m-2 flex-1">
      <header className="border-sidebar-border bg-sidebar flex items-center justify-end rounded-md border px-4 py-2 shadow">
        <UserButton />
      </header>
      {children}
    </main>
  );
}
