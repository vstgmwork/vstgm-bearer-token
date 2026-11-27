# vstgm-bearer-token

1. npm install
2. Add your key in server.js (if you are planning to use the /generate and /authenticate) and save it
3. npm start

## Consent Page utag.js

Only the `/consent` page loads the local `/utag.js` wrapper.

- `/utag.js` then loads `https://qaportal.catchpoint.com/jp/351496/latest/InitialLoadScript.js`
- `pageHide` mode is enabled inside `public/utag.js`
- Other pages are left as they were before

## Little Stars kids tracker

Open `/kids-tracker/` after `npm start`, or open `public/kids-tracker/index.html`
by itself. The tracker is one self-contained HTML file with no external assets
or dependencies. The homepage links to it under Utilities.

Choose **Create family**, enter and confirm a case-sensitive parent code of
6–32 letters or numbers, then add children. Every child appears on the same page with their own habits, daily
kindness notes, earned stars, and editable rewards. **Start New Week** confirms
before clearing the whole family's stars and notes and advancing the shared
week date seven days. Names, tasks, and rewards stay. **Export / Print** opens
the browser print dialog, which also supports Save as PDF.

Completing a habit, awarding a kindness star, or adding a task triggers a short
celebration. Six effects (confetti, starbursts, balloons, rockets, rainbow ribbons,
and hearts) are shuffled so each appears before the set repeats, with no adjacent
repeats. Encouragement messages vary too. Milestones get a special reward message.
Effects do not block tapping or typing and respect the browser's reduced-motion
preference, which shows static encouragement instead. Undoing a star does not
celebrate, and loading saved data never replays an effect.

### Saving and site updates

- Data saves immediately in this browser's `localStorage` under the permanent
  key `little-stars.family-tracker`. Different browser profiles and devices
  have independent data. Multiple local families can use different codes.
  Existing six-digit codes continue working without changes or a data reset.
- The parent code is a convenience gate, not authentication or encryption.
  Site scripts and someone with access to the browser's storage can read data.
  It does not retrieve data from another device. An unlocked family is remembered
  in the current tab's `sessionStorage`; use **Lock / Switch family** to close it.
- Choreo redeployments retain data if the protocol, hostname, port, and storage
  key stay the same. Do not call `localStorage.clear()` on startup or change the
  key for an application release. A domain change requires JSON transfer.
- The stored document has `schemaVersion: 1`. Add explicit migrations in
  `decodeStore` for future schema changes. Unsupported or corrupt data is left
  untouched, and the page offers a raw recovery download rather than resetting it.
- Blocked storage or failed writes show a warning; unsaved changes remain in
  memory and can be backed up. A second tab's changes refresh the view. If local
  edits could not be saved, a conflicting external update pauses editing so a
  JSON backup can be taken before reloading.
- Clearing site data and private browsing may remove data. Persistence for
  `file:` URLs varies by browser; use the hosted HTTPS page for regular use.

**Backup JSON** downloads the open family's complete current state, excluding
the parent code. **Restore JSON** validates the file before replacing an open
family, with confirmation. From the access screen it creates a new local family
with a newly chosen code. Back up before resetting a week if you want history;
the app stores the current week only. Browser print/PDF is a readable record,
while JSON is the transferable backup.
