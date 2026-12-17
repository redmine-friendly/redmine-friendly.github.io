# Redmine Friendly Recurring Tasks

Issues that repeat. When you close a repeating issue, Redmine creates its next occurrence with a new due date.

![Issue with the Weekly badge under its name and the recurrence among the properties](../images/recurring-issue.png)

## Choose how often

Set the interval in the **Repeat** field of the issue. Pick a ready-made one, or choose **Custom** and enter any number of days, weeks, months or years.

<div class="phones" markdown>
![Open list of the Repeat field: Does not repeat, Daily, Weekdays, Weekly, Monthly, Yearly and Custom](../images/recurring-intervals.png){ .phone }
![Custom interval set to every 2 weeks, with an open list of the units days, weeks, months and years](../images/recurring-custom.png){ .phone }
</div>

| You want | Set |
|---|---|
| Every working day | Weekdays |
| Every other week | Custom, every 2 weeks |
| Every quarter | Custom, every 3 months |
| Twice a year | Custom, every 6 months |
| Every ten days | Custom, every 10 days |

## Close it and the next one is ready

When you close the issue, the form says when the next one is due:

![Issue form with the status Closed and a notice with the due date of the next occurrence](../images/recurring-close-notice.png)

The new issue has the same content and a later date:

![New occurrence with the same content, a later due date and a link to the previous one](../images/recurring-next.png)

[How to use it step by step](usage.md)

## What you get

- A **Repeat** field in the issue form: daily, on weekdays, weekly, monthly, yearly or your own interval.
- The next issue is created when you close the current one, so unfinished copies do not pile up.
- The rhythm stays the same even when you close an issue late.
- No cron job and nothing running in the background.

The plugin works on its own and with any theme.

## Continue

- [Installation](installation.md)
- [Usage](usage.md)
- [Settings](settings.md)
- [Source code on GitHub](https://github.com/redmine-friendly/redmine_friendly_recurring_tasks)
