# Using recurring tasks

## Make an issue repeat

1. Create an issue, or open one and click **Edit**.
2. Set the **due date**. The rhythm is counted from it.
3. Choose a value in the **Repeat** field. With the theme the field is under **More options**.
4. Save the issue.

![Issue form with the Repeat field set to Custom, every 2 weeks](../images/recurring-field.png){ .narrow }

| Repeat | Next due date |
|---|---|
| Daily | the next day |
| Weekdays | the next day from Monday to Friday, holidays are not considered |
| Weekly | the same day of the week |
| Monthly | the same day of the month |
| Yearly | the same date |
| Custom | every N days, weeks, months or years |

The issue now has a badge with the rule next to its name.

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

Use any of these:

- Click **Stop repeating** in the properties of the issue, or the cross at the badge.
- Set **Repeat** to *Does not repeat* in the form.
- Tick **Stop repeating** in the notice when you close the issue.
- Close the issue with a status that ends the recurrence, by default *Rejected*.

## Good to know

- Nothing is created ahead of time. The next issue appears only after you close the current one.
- Bulk edit and the REST API cannot set a rule, but closing an issue through them creates the next occurrence.
- A copy of an issue or a project does not repeat.
