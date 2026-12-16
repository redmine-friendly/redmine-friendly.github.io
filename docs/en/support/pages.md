# My page, projects and calendar

## My page

The plugin adds five blocks to My page:

| Block | What it shows |
|---|---|
| Stats (Friendly) | four tiles with counts: My open, Overdue, This week, Next week |
| Overdue (Friendly) | your open issues past the due date |
| This week (Friendly) | your issues due this week |
| Next week (Friendly) | your issues due next week |
| Pinned issues (Friendly) | issues you have [pinned](issues.md#pinned-issues) |

![My page with count tiles and lists of overdue issues and issues due this week and next week](../images/support-my-page.png)

Click a tile to open the same issues in the issue list.

### Set up your page

New users get the tiles, the three lists and the activity automatically. If you already have your own layout, add the blocks yourself:

1. Open **My page** and choose a block in the **Add** field at the top right. The block appears at the top of the page.
2. Drag it by its handle to the place where you want it. The top area is as wide as the page, under it are two columns.
3. Click the gear in the header of a list to choose its columns.

The layout is saved immediately and it is only yours.

## Project overview

![Project overview with tiles by status, members by group and subprojects](../images/support-project-overview.png)

- **Tasks by status** shows the number of overdue issues and of issues in each open status. Click a tile to see them. An overdue issue is also counted in its status, so the numbers do not add up.
- **Team members** can be switched between **All** and **Groups**. *Groups* shows each group once and you click it to see its people. Redmine remembers your choice.
- A **+N** next to a subproject says how many subprojects it has.

## Calendar

![Calendar with the Due dates only switch on](../images/support-calendar.png)

**Drag an issue** to another day to change its dates:

| You drag | What changes |
|---|---|
| the chip on the start day | start date |
| the chip on the due day | due date |
| an issue that starts and ends on the same day | both dates |

The change is saved like any other edit, and **Undo** in the message takes it back. You can drag only issues whose dates you are allowed to change. Dragging works in windows at least 900 px wide.

**Due dates only** hides the start day of issues that also have a due date, because Redmine shows every longer issue twice. Your choice is remembered.
