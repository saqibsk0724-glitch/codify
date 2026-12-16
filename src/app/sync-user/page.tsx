import { auth } from "@clerk/nextjs/server";

export default async function SyncUser() {
  await auth.protect();

  return <div>SyncUser</div>;
}
