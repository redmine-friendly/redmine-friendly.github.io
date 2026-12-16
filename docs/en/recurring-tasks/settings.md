# Recurring Tasks settings

**Administration > Plugins > Redmine Friendly Recurring Tasks > Configure**

![Settings page of Redmine Friendly Recurring Tasks with the closed statuses to choose from](../images/recurring-settings.png)

| Setting | Key | Default | Meaning |
|---|---|---|---|
| Enabled | `enabled` | on | Main switch. When off, the *Repeat* field is hidden and nothing is created. The rules are kept. |
| Statuses that end the recurrence | `terminating_status_ids` | closed statuses named *Rejected* | Closing with one of them creates no next issue and removes the rule. |

## Permissions

The plugin has no permissions of its own. To set or stop a rule you need the right to edit the issue, or to add issues for a new one.

The next occurrence is created by the system. The person who closes the issue does not need the right to add issues, and the author stays the same.

## What the next occurrence needs

- an active project with the module *Issue tracking*
- a tracker that is turned on in the project and whose default status is open
- values in all required fields
