# Using My work

Open **My work** in the menu.

![Today view with one overdue issue and three items for today](../images/my-work-today.png)

## Plan and due date

Every item can have two dates:

- The **due date** says when it must be done. For issues it is the standard field of Redmine.
- The **plan** says when *you* want to work on it. Only you see it, and it never changes the issue.

An item is shown on the day of its plan. Without a plan it is shown on its due date.

## Views

| View | What it contains |
|---|---|
| **Today** | Overdue items and everything for today |
| **Inbox** | Your private tasks without a plan |
| **Week** | Seven days, as a list or as a board |
| **Waiting for** | Issues you created that somebody else is working on |
| **All** | All your open tasks and issues, grouped by project |
| **Completed** | What you have finished, by day |
| **Time** | Measured time that is not logged yet, see [timer](time.md) |

An issue is yours when it is open and assigned to you or to a group you are in.

### Inbox

Write down whatever comes to mind and plan it later.

![Inbox view with three private tasks without a plan](../images/my-work-inbox.png)

### Week

**List** shows the days one under another:

![Week view as a list of days](../images/my-work-week-list.png)

**Board** shows them as columns. The column *To plan* on the left collects overdue items, items without a date and your inbox:

![Week view as a board](../images/my-work-week-board.png)

Drag an item to another day to plan it. Drag it up or down to change the order. **Sort automatically** next to the name of the day removes your order.

**Month** opens the issue calendar with your items in it.

### Waiting for

![Waiting for view with issues grouped by assignee](../images/my-work-waiting.png)

### All

![All view with private tasks first and issues grouped by project](../images/my-work-all.png)

### Completed

![Completed view with finished tasks by day and links for export](../images/my-work-done.png)

Choose the last 30 days, a month or your own period of up to one year. **CSV** and **PDF** export the whole period, for example for a report. Click the full circle of a private task to return it.

## Add a task

Type a name into **Add a task...** and press Enter. In *Today* the task is planned for today, in *Week* for the day where you add it, and in *Inbox* it has no date.

![Field for a new task with the buttons Plan, Due, Priority and Note](../images/my-work-quick-add.png)

**Plan**, **Due**, **Priority** and **Note** are optional.

## Work with items

Hover over an item to see its buttons, or use the **...** menu on the board.

- **The circle** marks the item as done. A private task can be brought back with **Undo**. An issue is moved to the closed status that the administrator has chosen.
- **Plan** offers today, tomorrow, next week or a date.
- **The triangle** starts the [timer](time.md).
- **Click the name** to open a task or an issue in a panel.

![Panel of a private task with a note, a checklist, dates and priority](../images/my-work-task-panel.png)

A private task can have a checklist when the [Checklists](../checklists/index.md) plugin is installed.

!!! note "An issue without the circle"
    You cannot close such an issue: the workflow does not allow it, or it has open subtasks or is blocked by another issue.

## Move a task to a project

When a task should become a regular issue, click **Move to project**, choose the project and the assignee and click **Move**.

![Move to project dialog with project, tracker, assignee and due date](../images/my-work-convert.png)

The name, note, priority, plan, checklist and measured time move with it. From then on, the members of the project can see it.

If the project requires more fields, **Open full form** continues in the standard form. The note is not copied there, so your private task stays in My work.

## Plans you did not finish

By default, a plan from a past day moves to today. Over the weekend it waits on Friday and moves to Monday. The administrator can choose [another behaviour](settings.md#unfinished-plans).

Items past their due date are always in **Overdue**.

## Plan an issue from its page

The issue page has the line **My plan** among the properties. Click it and choose a day. The new issue form has the same field, and you can plan more issues at once from the context menu of the issue list.

![Issue page with the open menu of My plan offering today, tomorrow, next week or a date](../images/my-work-issue-plan.png)

## Search

Press `/` or click **Search tasks...** to search your issues and private tasks. Type `#123` to find an issue by its number.

![Search in My work with matching issues and a private task](../images/my-work-search.png)

## Calendar

Turn on **My work** in the header of the issue calendar. Your tasks and plans appear with a dashed border. Only you see them.

![Issue calendar with private tasks and plans between the issues](../images/my-work-calendar.png)

The word *planned* marks a plan, the others are due dates. Drag an item to change the date that you see.

## Touch screens

Dragging works only with a mouse. On a phone or a tablet use the **Plan** button.
