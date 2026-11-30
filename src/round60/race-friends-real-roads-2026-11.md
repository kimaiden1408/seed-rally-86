# Race Friends on real roads: the course on every driver's page (round 60)

## Status

**Status: live** (30 November 2026, about 21:42 KST), with rounds 57 to 60 together, as the user asked ("give pictures
and publish", 21:40).
- **Website**: commit `32b982e` on `main`: the round 57 to 60 sources fast-forwarded onto it, then the page (round 60's
  build 31FD), its compressed copies and `real/` (round 59's courses; round 60 changed none).
  - Fetched back from GitHub Pages and from the race server on Render, both by hash (`index.html` `a39d7a31...`, and
    the Nordschleife's, Spa's and the Turini's course files; the GP-Strecke's from GitHub Pages too).
  - Render's brotli copy of the page unpacks to the same file.
  - `server.js` unchanged.
- **Game artifact**: version `1796042520-afed`, checked by hash (`index.html` build E9FE `43b56588...` and the eight
  courses; its other scripts and voices unchanged). The private test copy has the same build (version
  `1796041132-ba5d`).
- **Source and tests** are on `main` now too.
- **Race Friends is at version 14** (round 57 raised it from 13): a page still open on round 56 can't join these races
  until it is reloaded.

## What was wrong

The request: in Race Friends, a real-roads course sometimes loaded on the host's page and not on the other players'.
Five causes were found and each was reproduced on round 59's build with a stress test (`harness/mp60.js`: a race
server, page server and browsers all on one machine).

1. **The race room's cap on a page's presence.** Each page shares a small record with the room (its car, ready state,
   clock stamps; the host's also carries the race's settings). The room refuses a record over 4096 bytes, and the
   game swallowed the refusal, so the change was simply lost. A host whose record was near the cap - a car built in the
   workshop and dressed (its build code alone about 2,100 bytes), lap times left over from a long race on a circuit (a
   lap time is kept for three lines a lap and was never cleared afterwards), the settings of a series - had its next
   changes dropped: the others never heard of the new course, or of the start. In the test the course change (18 bytes)
   still fitted, but the start did not: the host raced alone while the other driver sat in the room showing "2 of 2
   ready".
2. **The start didn't wait for the course.** The host could start the moment its own page had the course, while the
   others were still downloading or building it. They were left watching. A driver couldn't even press Ready until the
   course was in (the button was greyed out as "Getting the course…"), and the host's list showed them only as "not
   ready".
3. **A failed layout counted as laid out.** The stage was marked as this race's course before it was built, so if
   building it threw an error the page believed it had the course: in the test, "ready" with nothing built, no message.
4. **Nothing laid it out again.** If the stage behind the menu was replaced after the course was laid out, or a
   download stopped without an error, nothing tried again: "Getting the course…" for good.
5. **Slow sending of a course made on the host's page.** The host's page sent the pieces from a timer with a cap of 3
   pieces a tick; a busy or background page fires its timers late, so two drivers took about 148 s to get a 5.5 MB
   course. Pieces were asked of the host even when another page had the course, and a room whose host went quiet was
   taken over by a page that didn't have the course.

## What changed

- **The presence kept under the cap** (`MP60.pub`, `MP60.shed`). Before each change the page works out the record's
  size; over 4,000 bytes, it sheds the parts the others can best do without, in this order: the clock echoes (trimmed,
  then dropped), the host's lag figures, a race's awards, highlights and splits, the lap times, the damage, the look
  inside a workshop build's code (the build itself kept), a car's look, and last the build code. A change that is still
  refused is logged in the console. Back in the room after a race, the lap times and awards are cleared.
- **Each driver's course state shown.** Each page shares how far it has the room's course: getting it (and how many
  percent), laying it out, or couldn't get it. The room's list shows it under each driver's name ("getting the course
  45%", "laying the course out", "could not get the course"), and the status line counts who is still getting it. The
  download of one of the game's own courses now shows a percentage too.
- **Ready while the course is coming.** The Ready button stays live: "Ready once the course is in". Pressed, it
  becomes "Ready ✓ once the course is in (tap to undo)" and the driver is ready the moment the course is laid out. A
  driver who was ready when the host changed the course is ready again once the new one is laid out.
- **The host's start waits.** If someone is still getting the course, the host's button reads "Start when everyone has
  the course". Pressed, it becomes "Starting when everyone has the course (tap to start now)": the race starts by
  itself once they have it (90 seconds at most), and a second tap starts it at once. A driver still getting the course
  when the host asks is put on the grid when it arrives, unless they tap "Sitting this one out". A page that couldn't
  get the course isn't waited for.
- **Laying out.** The page says "Laying the course out…" and shares that first, then builds a moment later. A failure
  is caught: the page goes back to a plain stage, tries once more after 3 seconds, and after a second failure says so
  ("The course could not be laid out on this page: …"). The stage is only marked as the course once it is built.
- **Laying it out again.** Once a second, a page that should have the course and has nothing under way to get or build
  it starts again.
- **Sending a course made on the host's page.** Pieces go out as each request arrives as well as on the timer, at up to
  40 pieces a second (12 while the sending page is racing, to stay inside the race server's 60 messages a second), and
  up to 12 at once however late the timer runs. Pieces are asked of a page that has the course laid out, preferring the
  host. A room left without its host is taken over by a page that has the course, where one is there.

Changes are all in the page; the race server is unchanged.

## Tests

Run in this workspace: the race server, the pages and up to three headless Chrome browsers on one machine, with
software WebGL. The times are how long things took here, from separate runs, and swing by several seconds between
runs; the machine was shared by every browser at once.

Stress test (`harness/mp60.js`), round 59's build against this round's:

| Situation | Round 59 | Round 60 |
| --- | --- | --- |
| Host's presence near the cap (dressed workshop car, lap times left over), picks a course and starts | Course got through; the start didn't: host raced alone | Driver had the course in 6.5 s; both raced |
| Driver's page 8× slower and its download 20 s late; it presses Ready while loading; host starts | Ready refused; driver left watching | Start waited 31.0 s; both raced |
| Driver's page 6× slower, download 25 s late, nothing pressed; host starts at once | Driver left watching | Start waited 30.6 s; both raced |
| Building the course throws once | Counted as laid out, nothing built | Built on the second try, 5.2 s |
| Building the course throws twice | Counted as laid out, nothing built | Said so; host's list shows "could not get the course"; the start didn't wait for it |
| Stage behind the menu replaced after the course was laid out | Never laid out again (30 s watched) | Laid out again in 5.9 s |
| 5.5 MB course made on the host's page, two drivers at once | 148 s, 149 s | 79 s, 78 s |
| Host's page frozen 20 s mid-transfer | 26.2 s after it came back | 22.6 s |
| Driver's page frozen 20 s mid-transfer | 32.1 s after it came back | 28.1 s |
| Driver's connection cut mid-transfer | 31.5 s | 28.1 s |
| Host switches own course → game's → own, a second apart | Host 16.6 s, driver 49.0 s | Host 15.0 s, driver 41.5 s |
| Driver joins during a race | Watched, raced the next | Watched with the course laid out, raced the next |

No page errors in any round 60 scenario. The round 60 column is the final build's run; a run on the build just before
it (the same but for the driver list's layout) gave the same outcomes, the times within 6 s of these.

How big a presence gets (`harness/size60.js`): a host's settings 303 bytes plain, 1,854 for a series of eight drivers
with a course made on the host's page; a dressed look 889 bytes; a workshop build's code 925 bytes plain, 2,110
dressed. A host with eight drivers in a series and a dressed workshop car comes to 4,852 bytes before any lap times:
over the cap with no race run at all.

Regression checks on the final builds:

- The seeded stages: `stagehash46.js` gives fa8afef7b331 on both builds, as before.
- Two pages racing real roads (`mp46.js`): one of the game's courses (Inje), a course made on the host's page, a
  circuit with laps (Monaco), the host leaving and the room handed on: both drivers on the grid every time, the same
  course hashes on both pages as round 59 (4466b3e, da1d94b6, 7eb853ab), the seeded stage the same on both (67440cba),
  no errors.
- The artifact offline (`art52t.js`): boots offline as build E9FE, Race friends to Real roads, Monaco with 2 laps,
  reopened from its address, driven at night in the rain, replay opened and closed; no errors, no network requests.
- Pit lanes (`pitdrive58.js`, the Nordschleife's 2 and the GP circuit's 3): all driven through at 60 km/h, no blow.
- The new texts in Korean, Japanese, Chinese, Spanish, French and German (`harness/i18n60.js`): each comes out in the
  language, including the status line's added sentences.

## Limits, plainly

- Everything was tested against a race server on this machine, not the live one on Render, so real internet delays
  were not measured. Slow phones were imitated by slowing the browser's CPU 6-8 times and holding back a file; no real
  phone was used.
- The claude.ai artifact copy uses the platform's own race room, which can't be reached from here. It is assumed to
  have the same 4 KB cap (the website's room was written to match it); the shedding works the same either way.
- When the shedding is needed, others may see this driver's car in its plain look or without its build, or miss this
  driver's lap times on the timing tower. That only happens past the cap, which the test needed a dressed workshop car
  and about 180 lap times to reach.
- A driver who still hasn't got the course after 90 seconds misses that race and is ready for the next.
- If a driver presses Ready at the same instant the host presses Start, the start can still miss them (their Ready
  arrives a moment later). Unchanged.
- A page of another version can't join these races at all: one still open on round 56 (version 13) has to be reloaded.
  (Rounds 57 to 59 were never live, so no page in use is on version 14 without this round's changes.)
- A course made on the host's page is still limited by the race server's message rate: at best about 600 KB a second
  shared between the drivers getting it.

## Files

In the repository, `src/round60`: `patches/r60.py` (the patch, 20 replacements, the same for both pages),
`patches/r60_mp.js` (the module: `MP60` and the changes to `MPRW`), `build60.sh`, `notes/stamps60.txt`,
`harness/mp60.js` (the stress test), `harness/size60.js` (how big a presence gets), and what the tests printed in
`results/`.
