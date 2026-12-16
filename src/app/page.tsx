import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { Button } from "@/components/ui/button";

export default async function Home() {
  await auth.protect();
  return (
    <>
      <header className="flex h-16 items-center justify-end p-4">
        <UserButton />
      </header>
      <Button>Click Me</Button>
    </>
  );
}
