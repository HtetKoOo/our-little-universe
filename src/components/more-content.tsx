import { GalleryEntryLink } from "@/components/gallery-history";
import Link from "next/link";
import { BookHeart, Clapperboard, Images, Settings } from "lucide-react";

export function MoreContent({ watchHref = null }: { watchHref?: string | null } = {}) {
  return <section><p className="eyebrow">A FEW MORE LITTLE THINGS</p><h1>More of us.</h1><div className="more-links">
    <GalleryEntryLink><Images aria-hidden="true"/><span><strong>Gallery</strong><small>Our photos, memory albums and favorites.</small></span><b>→</b></GalleryEntryLink>
    {watchHref ? <a href={watchHref} target="_blank" rel="noopener noreferrer"><Clapperboard aria-hidden="true"/><span><strong>Watch together</strong><small>Your private movie room, in sync from anywhere.</small></span><b>↗</b></a> : null}
    <Link href="/space/story"><BookHeart aria-hidden="true"/><span><strong>Our Story</strong><small>Milestones that brought you here.</small></span><b>→</b></Link>
    <Link href="/space/settings"><Settings aria-hidden="true"/><span><strong>Our space</strong><small>Anniversary, shared details and account.</small></span><b>→</b></Link>
  </div></section>;
}
