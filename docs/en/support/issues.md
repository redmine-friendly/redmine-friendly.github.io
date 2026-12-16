# Working with issues

## Quick issue popup

Click **New issue** in the header on any page. Fill in the subject, choose the project and click **Create**.

![New issue popup with subject, project, tracker, description and checklist](../images/support-quick-issue-popup.png)

- **More options** shows the assignee, the priority and other fields.
- **Full form** continues in the standard form and keeps what you have typed.
- If the project requires a field that the popup does not have, you continue in the full form. Nothing is lost.
- With [My Work](../my-work/index.md) installed, switch to **Personal task** to write down something just for yourself.
- With [Checklists](../checklists/index.md) installed, you can add checklist items right away.

## Inline add row

In the issue list of a project, type a name into **Add task...** and press Enter. The issue is created with the default tracker.

![Issue list with a new issue name typed into the Add task row](../images/support-inline-add-row.png)

## Issue panel

Click the subject of an issue in a list. The issue opens in a panel on the right and the list stays where it was.

![Issue panel over the issue list](../images/support-issue-panel.png)

In the panel you can:

- click the subject, status, assignee, due date or description to change it
- tick checklist items and add new ones
- write a comment
- pin the issue

Close the panel with the cross, with Esc or by clicking next to it. **Open full detail** opens the whole issue page. Ctrl or Cmd with a click opens the issue in a new browser tab.

The panel also opens from My page, the calendar, live search and My work.

## Inline editing

Double-click a value in the issue list or on the issue page to change it. In the issue panel one click is enough.

![Issue list with the status of one issue opened for editing](../images/support-inline-editing.png)

- Text and dates are saved with **Enter** or when you leave the field, choices when you pick a value. **Esc** cancels.
- You can change only what you could change in the standard form.
- Every change is written to the history and sends the usual e-mails.
- If somebody else changed the issue in the meantime, you are told and you can decide whether to save your value anyway.

| Field | List | Panel | Issue page |
|---|:---:|:---:|:---:|
| Subject, status, assignee, due date | yes | yes | yes |
| Priority, % done, start date, target version, category | yes | | yes |
| Custom fields | yes, except long formatted text | | yes |
| Description | | yes | yes |
| Estimated time, parent task, private | | | in the form only |

Inline editing needs a mouse or a keyboard. On touch screens use the form.

## Issue page

The properties are in a panel next to the description, empty fields are hidden and comments are right under the issue. On narrow windows the properties are above the description.

![Issue page with the properties in a panel on the right](../images/support-issue-layout.png)

- Subtasks and related issues show at most five open ones. **Show all** shows the rest.
- **Show change history** opens the tabs with all changes.

## Quick comment

Click **Write a comment...** under the issue, type and click **Send** or press Ctrl+Enter. The comment appears without reloading the page.

![Opened comment box with a typed comment above the older comments](../images/support-quick-comment.png)

## Live search

Type into the search field in the header. After two characters you see matching issues and projects.

![Search field with a list of matching issues and projects](../images/support-live-search.png)

- `#123` or `123` finds an issue by its number.
- Inside a project, its own issues come first.
- Enter runs the standard full-text search of Redmine, which also looks into descriptions and comments.

## Pinned issues

Pin the issues you return to often. Only you see your pins, and you can have up to 50.

Click **Pin** on the issue page or in the issue panel, or right-click issues in the list and choose **Pin**.

![Context menu of an issue with the Pin item at the bottom](../images/support-pin-context-menu.png)

You find pinned issues:

- in the sidebar under your bookmarks
- in the My page block *Pinned issues (Friendly)*
- with the filter *Pinned* in the issue list
