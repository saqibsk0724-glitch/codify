import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import type { ReactNode } from "react";
import { AppSidebar } from "./dashboard/app-sidebar";

export default async function SidebarLayout({
  children,
}: {
  children: ReactNode;
}) {
  await auth.protect();

  return (
    <SidebarProvider className="h-dvh">
      <AppSidebar />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-4 p-2">
        <header className="border-sidebar-border bg-sidebar flex items-center justify-between rounded-md border px-4 py-2 shadow">
          <SidebarTrigger />
          <UserButton />
        </header>
        <main className="border-sidebar-border bg-sidebar flex-1 overflow-auto rounded-md border p-4 shadow">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
