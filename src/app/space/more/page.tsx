import { eq } from "drizzle-orm";
import { MoreContent } from "@/components/more-content";
import { requireCouple } from "@/lib/authorization";
import { getDb } from "@/lib/db";
import { user } from "@/lib/db/schema";
import { watchTogetherHref } from "@/lib/watch-together";

export default async function Page() {
  const actor = await requireCouple();
  const [me] = await getDb().select({ name: user.name }).from(user).where(eq(user.id, actor.userId)).limit(1);
  return <MoreContent watchHref={watchTogetherHref(actor.coupleId, me?.name)} />;
}
