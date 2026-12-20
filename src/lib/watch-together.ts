import { createHmac } from "node:crypto";

/**
 * The couple's private room in the separate Watch Together app.
 * The `duo_` prefix makes it a room for two: no invite button, and a third
 * person is turned away.
 *
 * The room id comes from the couple id and a secret that only this app knows,
 * so the link stays the same every time and can't be guessed, and the couple
 * id never leaves the app. The name goes after `#`, which browsers never send
 * to a server.
 */
export function watchRoomId(secret: string, coupleId: string) {
  return `duo_${createHmac("sha256", secret).update(`olu-watch-room:${coupleId}`).digest("base64url").slice(0, 22)}`;
}

export function watchTogetherHref(coupleId: string, name: string | null | undefined) {
  const base = process.env.WATCH_APP_URL?.trim().replace(/\/+$/, "");
  const secret = process.env.WATCH_LINK_SECRET ?? "";
  if (!base || secret.length < 32) return null;
  const nameHash = name?.trim() ? `#name=${encodeURIComponent(name.trim().slice(0, 40))}` : "";
  return `${base}/r/${watchRoomId(secret, coupleId)}${nameHash}`;
}
