import { test } from "node:test";
import assert from "node:assert/strict";
import { watchRoomId, watchTogetherHref } from "../src/lib/watch-together";

const secret = "s".repeat(32);

test("each couple gets one stable, unguessable room", () => {
  const room = watchRoomId(secret, "couple-a");
  assert.equal(room, watchRoomId(secret, "couple-a"));
  assert.notEqual(room, watchRoomId(secret, "couple-b"));
  assert.notEqual(room, watchRoomId("t".repeat(32), "couple-a"));
  assert.match(room, /^duo_[A-Za-z0-9_-]{22}$/);
  assert.equal(room.includes("couple-a"), false);
});

test("the button is hidden until both settings exist, and the name stays after #", () => {
  const saved = { url: process.env.WATCH_APP_URL, secret: process.env.WATCH_LINK_SECRET };
  try {
    delete process.env.WATCH_APP_URL;
    process.env.WATCH_LINK_SECRET = secret;
    assert.equal(watchTogetherHref("couple-a", "Htet"), null);
    process.env.WATCH_APP_URL = "https://watch.example.com/";
    process.env.WATCH_LINK_SECRET = "short";
    assert.equal(watchTogetherHref("couple-a", "Htet"), null);
    process.env.WATCH_LINK_SECRET = secret;
    assert.equal(watchTogetherHref("couple-a", "Htet Ko"), `https://watch.example.com/r/${watchRoomId(secret, "couple-a")}#name=Htet%20Ko`);
  } finally {
    if (saved.url === undefined) delete process.env.WATCH_APP_URL; else process.env.WATCH_APP_URL = saved.url;
    if (saved.secret === undefined) delete process.env.WATCH_LINK_SECRET; else process.env.WATCH_LINK_SECRET = saved.secret;
  }
});
