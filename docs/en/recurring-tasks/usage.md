# Using recurring tasks

## Make an issue repeat

1. Create an issue, or open one and click **Edit**.
2. Set the **due date**. The rhythm is counted from it.
3. Choose a value in the **Repeat** field. With the theme the field is under **More options**.
4. Save the issue. A badge with the interval appears under its name.

![Issue form with the Repeat field under More options](../images/recurring-field.png){ .narrow }

### Intervals

![Open list of the Repeat field with all intervals](../images/recurring-intervals.png){ .narrow }

| Repeat | Next due date |
|---|---|
| Does not repeat | none |
| Daily | the next day |
| Weekdays | the next day from Monday to Friday, holidays are not considered |
| Weekly | the same day of the week |
| Monthly | the same day of the month |
| Yearly | the same date |
| Custom | every N days, weeks, months or years |

### Custom interval

Choose **Custom**, enter a number from 1 to 999 and select the unit.

![Custom interval set to every 2 weeks, with an open list of units](../images/recurring-custom.png){ .narrow }

For example, every quarter is *every 3 months* and every other week is *every 2 weeks*.

For the last day of every month, choose **Monthly** and set the due date to the 31st. In shorter months the last day is used. There is no rule for a position in the month, such as the first Monday.

### In the quick issue popup

With [Support](../support/issues.md#quick-issue-popup) installed, the same field is in the popup under **More options**. The chosen interval is shown next to the link.

![New issue popup with Repeat set to Custom, every 3 months](../images/recurring-quick-issue.png)

## Close it

When you choose a closed status, the form tells you what will happen:

![Issue form with a notice that closing the issue creates the next occurrence, and the Stop repeating box](../images/recurring-close-notice.png)

After you save it:

- A new issue is created with the same name, description, assignee, priority and other fields. Attachments and subtasks are not copied.
- The start date moves too, so the issue takes the same number of days.
- The rule moves to the new issue.
- Both issues link to each other.

![Closed issue with a link to its next occurrence](../images/recurring-closed.png)

![New occurrence with the same content, a later due date and a link to the previous one](../images/recurring-next.png)

With [Checklists](../checklists/index.md) installed, the new issue gets the checklist with all items unticked.

## How the date is counted

The rhythm starts from the due date at the moment you set the rule. The next issue gets the first date of the rhythm that is still in the future.

| Rule | Due date | Closed on | Next due date |
|---|---|---|---|
| Weekly | Monday 5 Oct | Wednesday 7 Oct | Monday 12 Oct |
| Weekly | Monday 5 Oct | Wednesday 28 Oct | Monday 2 Nov |
| Monthly | 31 Jan | 2 Feb | 28 Feb, then 31 Mar |

Moving the due date of one occurrence by hand does not change the rhythm. To start a new rhythm, set the new due date, switch **Repeat** to another value and back, and save.

## Stop repeating

On the issue page, click **Stop repeating** in the properties, or the cross at the badge under the name:

![Issue with the Weekly badge and its cross under the name, and the Stop repeating link in the properties](../images/recurring-stop.png)

You can also:

- set **Repeat** to *Does not repeat* in the form
- tick **Stop repeating** in the notice when you close the issue
- close the issue with a status that ends the recurrence, by default *Rejected*

The form tells you that such a status ends the recurrence:

![Issue form with the status Rejected and the notice that no next occurrence will be created](../images/recurring-end-notice.png)

The administrator chooses these statuses in the [settings](settings.md).

## Good to know

- Nothing is created ahead of time. The next issue appears only after you close the current one.
- Bulk edit and the REST API cannot set a rule, but closing an issue through them creates the next occurrence.
- A copy of an issue or a project does not repeat.
