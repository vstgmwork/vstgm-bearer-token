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
by itself. This is a single self-contained HTML file with embedded CSS and vanilla
JavaScript. The homepage links to it under Utilities.

Create a family using a case-sensitive code of 6–32 letters or numbers. Existing
six-digit codes still work. Add children with a name and one of eight colours.
Every active child has a coloured column in the same shared work grid. Work items
are rows. Choose a date using the five tabs: two dates before today, today, and
two dates after today. Only today and the previous two dates can be updated;
future dates and earlier history have read-only completion stars. New children
appear from their creation date onward.

When adding work, **Repeat daily** is unchecked by default: the work appears only
on the date added. Check it to show the work on that date and following dates.
Starter habits and previously saved work remain daily. Rows show a **Daily** or
**One-time** label. Repetition never copies earned stars to another date.

Editing repetition applies from today onward. Turning it off keeps today and
all earlier schedules intact but stops future appearances; turning it on starts
daily repetition today. You can reopen an unarchived work item's settings from
an earlier grid to enable daily repetition again; this does not edit that past
day. Renaming alone does not reschedule a one-time item. Existing completions
outside a changed schedule remain visible as **Recorded**, count toward totals
and recognition, and remain in history and backups.

Use **Name / colour** or a work item's **Edit** button to change details. Name
and colour changes take effect from today; dated labels preserve earlier views.
Archiving keeps completion records. Work or children archived today remain
visible on dates with earned stars, labelled Archived, so totals stay explainable.
There is no weekly reset: records are retained automatically.

**History** offers week/month navigation, child filtering, daily breakdowns,
and a date picker to open any earlier day. Recognition uses Monday–Sunday weeks
and calendar months in the browser's local time. The self-contained, script-free
iframe shows the best kid of the last completed week and month, counting completed
work. Ties share recognition; zero completions gives no winner. Permitted recent
corrections recalculate results. Current periods show as in progress in History.
Date windows and recognition refresh on opening, focus, and local date rollover.

Completing work or adding a shared task triggers varied encouragement and one
of six shuffled effects: confetti, stars, balloons, rockets, ribbons, and hearts.
Effects do not intercept input, do not repeat consecutively, clean themselves up,
and honour reduced-motion settings. Undoing a star or loading history does not
celebrate.

**Export / Print** prints the selected daily grid or history view, including
recognition. Daily grids with many children are split into groups of six for
printing. The browser's print dialog also supports saving PDF.

### Saving, backups, and upgrades

- Keep the `little-stars.family-tracker` localStorage key permanent. Schema
  version 3 stores dated completions, child/work lifetimes, dated labels, and
  dated work-repetition settings.
  Different browser profiles and devices have independent data. Multiple local
  families can use different codes.
- The parent code is a convenience gate, not authentication or encryption.
  Site scripts and someone with access to browser storage can read data. An
  unlocked family is remembered in the current tab's sessionStorage; use
  **Lock / Switch family** to close it.
- Choreo redeployments retain data when protocol, hostname, port, and storage key
  stay the same. Do not clear storage or change the key for a release. A domain
  change requires JSON transfer. Clearing browser data and private browsing may
  remove data. Storage for directly opened `file:` URLs depends on the browser.
- Version-2 stores upgrade automatically by adding a daily schedule starting at
  each work item's original creation date. Existing IDs, names, archives, stars,
  label history, and legacy data are retained. Schedule changes are recorded by
  effective date so they cannot rewrite earlier scheduling.
- Version-1 stores also upgrade automatically. Their Monday–Sunday stars map to the
  Monday of the calendar week containing the saved Week Of date. Matching work
  names merge across children; repeated names within a child and unnamed tasks
  stay distinct. All earned work stars are kept. Original family details,
  appreciation notes, and reward settings remain in `legacyV1` backup data;
  kindness bonus stars do not count as completed work.
- Conversion is validated before an atomic write. Failed migrations and corrupt
  or unsupported records do not overwrite the original stored string; download
  stored data for recovery, resolve storage problems, and reload. No history
  erased by the old weekly reset can be recovered.
- Failed saves show a warning and allow a JSON backup of in-memory edits. Cross-tab
  changes refresh the page state; conflicting unsaved edits pause editing so a
  backup can be downloaded before reloading. Records are never pruned silently.

**Backup JSON** exports the open family's full history and legacy data, excluding
the parent code. **Restore JSON** validates version-1, version-2, or version-3 family
backups before replacing an open family, with confirmation. From the access screen it
restores into a new family with a new parent code. Exported history is version 3;
older tracker code cannot open it. Back up regularly, especially before replacing
a family or moving to another browser or device.
