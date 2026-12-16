# Recurring Tasks troubleshooting

## The next issue was not created

Open the closed issue. The reason is in its history and among the properties: *Recurrence failed: ...*. Usually a required field is empty, or the default status of the tracker is a closed one.

Fix the cause, reopen the issue and close it again. The issue keeps its rule until then. More details are in `log/production.log` under `[friendly_recurring_tasks]`.

## The issue was closed while the plugin was off

Nothing was created, but the rule stays. Turn the plugin on, reopen the issue and close it again.

## I cannot find the Repeat field

- With the Redmine Friendly Theme it is under **More options**.
- You need the right to edit the issue.
- *Enabled* must be ticked in the settings.

## The next due date skips some dates

The issue was closed late. Dates in the past are skipped, so that you do not get several overdue issues.

## The e-mail about the new issue comes from somebody else

It is sent in the name of the author of the original issue.
