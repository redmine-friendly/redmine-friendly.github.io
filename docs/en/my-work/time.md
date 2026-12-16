# Timer and time logging

The timer measures how long you work and logs the time to Redmine as regular spent time.

## Measure

Click the triangle at a task or an issue, or **Start timer** at the top of My work for work without a task.

While the timer runs, a badge in the bottom right corner shows it on every page of Redmine:

![Issue list with the timer badge in the bottom right corner](../images/my-work-timer-badge.png)

Only one timer runs at a time. When you start another, the first one stops and its time waits in the **Time** view. You can close the browser, the timer keeps running. After 10 hours the badge changes colour in case you forgot about it.

## Log

Stop the timer with the square. Check the hours, choose the activity and click **Log**. **Later** puts the time into the **Time** view.

![Dialog for logging the measured time with hours, activity, date and comment](../images/my-work-log-time.png)

The **Time** view collects everything that is not logged yet:

![Time view with two rows of unlogged time and the Log selected button](../images/my-work-time.png)

- Time spent on the same issue on one day is one row. **Split** shows its parts.
- You can write hours as `1.5` or `1:30`.
- A private task does not belong to any project. Click **change** and choose an issue or a project for its time.
- **Log selected** logs the ticked rows. A row that cannot be logged stays with an explanation.

You are offered only issues and projects where you have the permission to log time.

## Good to know

- When you delete a time entry in Redmine, its time returns to the **Time** view.
- When you move a private task to a project, its unlogged time moves to the new issue.
- The plugin has no reports. Use **Spent time** of Redmine.
