import { auth } from "@clerk/nextjs/server";
import { Button } from "@/components/ui/button";

export default async function Home() {
  await auth.protect();
  return <Button>Click Me</Button>;
}
