# Customizing the theme

The theme has no settings page. Its colours, radii and font are CSS variables with the prefix `--rf-`, defined at the top of `stylesheets/application.css`.

Put your changes into a stylesheet that loads after the theme, for example with a plugin for custom CSS. Changes made directly in `application.css` work too, but the next update of the theme overwrites them.

## Company colours

```css
:root {
  --rf-accent: #0d9488;        /* buttons, active items, focus */
  --rf-accent-hover: #0f766e;
  --rf-accent-soft: #ccfbf1;   /* background of active items */
  --rf-accent-border: #99e2d8;
  --rf-link: #0f766e;          /* links and hovered text */
  --rf-link-hover: #115e59;
}
```

Change `--rf-link` together with `--rf-accent`. Otherwise the links stay blue.

## The most useful variables

| Variable | What it changes |
|---|---|
| `--rf-accent`, `--rf-accent-hover`, `--rf-accent-soft`, `--rf-accent-border` | main colour and its variants |
| `--rf-accent-2` | decorative accent, such as the line under the active tab |
| `--rf-link`, `--rf-link-hover` | links |
| `--rf-on-accent` | text on the main colour |
| `--rf-bg`, `--rf-surface`, `--rf-surface-2` | background of the page, cards and soft areas |
| `--rf-text`, `--rf-text-2`, `--rf-text-3` | main text, secondary text, labels |
| `--rf-border`, `--rf-border-soft`, `--rf-border-inner` | borders and dividers |
| `--rf-st1-*` to `--rf-st5-*` | status colours, see below |
| `--rf-due-over-*`, `--rf-due-soon-*`, `--rf-hi-*` | overdue, due soon, high priority |
| `--rf-ok-*`, `--rf-warn-*`, `--rf-err-*` | messages of Redmine |
| `--rf-radius`, `--rf-radius-sm` | rounding of cards and controls |
| `--rf-font` | font |
| `--rf-content-max` | reading width of the content, 1180 px by default |
| `--rf-sidebar-full`, `--rf-sidebar-slim` | width of the sidebar |

A variable ending with `*` exists as `-fg` for the text and `-bg` for the background.

## Status colours

In the issue list and the calendar the colour follows the **ID** of the status. The defaults match the statuses of a new Redmine:

| Status ID | Default status | Variables | Colour |
|---|---|---|---|
| 1 | New | `--rf-st1-fg`, `--rf-st1-bg` | blue |
| 2 | In Progress | `--rf-st2-fg`, `--rf-st2-bg` | dark blue |
| 3 | Resolved | `--rf-st4-fg`, `--rf-st4-bg` | green |
| 4 | Feedback | `--rf-st3-fg`, `--rf-st3-bg` | amber |
| 5 and others | Closed | `--rf-st5-fg`, `--rf-st5-bg` | grey |
| 6 | Rejected | `--rf-err-fg`, `--rf-err-bg` | red |

You see the ID in the address when you edit a status in **Administration > Issue statuses**.

In the search results Redmine does not tell the ID, so the colour follows the **beginning of the status name**, in English or Czech.

Add a rule for each of your own statuses:

```css
/* issue list and calendar: status with ID 7 in amber */
html.rf tr.issue.status-7 td.status[data-rf-st]::before,
.cal div.issue.status-7 { background: var(--rf-st3-bg); color: var(--rf-st3-fg); }

/* search results: status whose name starts with "Testing" in amber */
#search-results .rf-st[data-rf-st^="Testing" i] { background: var(--rf-st3-bg); color: var(--rf-st3-fg); }
```

## Full width for everyone

```css
:root { --rf-content-max: none; }
```

## Show the # column again

```css
html.rf body.controller-issues.action-index table.issues th.id,
html.rf body.controller-issues.action-index table.issues td.id { display: table-cell; }
```

## Highlight my issues in the calendar

```css
.cal div.rf-cal-ev.assigned-to-me { outline: 2px solid var(--rf-accent); }
```

## For theme developers

- Since Redmine 6 the `application.css` of a theme replaces the core file. The theme therefore starts with `@import url(/application.css);`. Do not remove that line, or the pages lose the core styles.
- The script adds the class `rf` to `<html>`, and every change of the layout depends on it. When the script does not run, nothing is hidden or moved.
- There is no build step. The files in the repository are the files the browser gets.
