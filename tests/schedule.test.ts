import { CHANNEL, channelId, dateOfPost, dayNumber, dueSlots, postNumber, slotsOn, slotTimeISO, WEEKLY } from "../src/schedule";

test("Sunday schedules retain their independent post numbers and IST slot times", () => {
  expect(slotsOn("2026-11-22")).toEqual([
    { channel: CHANNEL, date: "2026-11-22", n: 7, slot: 0, publishAt: "2026-11-22T03:00:00.000Z" },
    { channel: WEEKLY, date: "2026-11-22", n: 1, slot: 0, publishAt: "2026-11-22T13:00:00.000Z" },
  ]);
  expect(dateOfPost(WEEKLY, 2)).toBe("2026-11-29");
  expect(dueSlots(Date.parse("2026-11-22T13:00:00Z"))).toEqual(slotsOn("2026-11-22", [WEEKLY]));
  expect(slotTimeISO("2026-11-22", "08:30")).toBe("2026-11-22T03:00:00.000Z");
});

test("no weekly slot on a weekday or outside its dated calendar", () => {
  expect(slotsOn("2026-11-23", [WEEKLY])).toEqual([]);
  expect(slotsOn("2026-11-15")).toEqual([]);
  expect(() => dayNumber(WEEKLY, "2026-11-23")).toThrow("is not a posting day");
  expect(() => dateOfPost(WEEKLY, 53)).toThrow("post 53 out of range");
  expect(() => postNumber(CHANNEL, "2026-11-22", 1)).toThrow("slot 1 out of range");
  expect(() => channelId("not-dharm-sankat")).toThrow("unknown channel");
});
