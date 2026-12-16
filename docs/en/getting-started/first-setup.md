# First setup

You need about ten minutes and an administrator account.

## 1. Select the theme

Open **Administration > Settings > Display**, choose **Redmine friendly** in the *Theme* field and save. The theme applies to all users at once.

![The Display tab of the settings with Redmine friendly selected in the Theme field](../images/admin-theme-select.png)

## 2. Allow checklists

Checklists are the only product with its own permissions. Until a role has them, nobody sees a checklist.

Open **Administration > Roles and permissions**, choose a role and tick the permissions in the *Issue tracking* section: *View checklists*, *Tick checklist items* and *Manage checklists*.

![Issue tracking permissions of a role with View checklists, Tick checklist items and Manage checklists ticked](../images/checklists-permissions.png)

Repeat it for every role that should work with checklists.

## 3. Review the plugin settings

Open **Administration > Plugins** and click **Configure**. The defaults suit most installations, so check only these:

| Plugin | What to decide |
|---|---|
| [Support](../support/settings.md) | Where people land after they open the home page, and whether new issues get a due date automatically (by default 7 days after the start date). |
| [Checklists](../checklists/settings.md) | Whether an issue with unticked items can be closed (by default it cannot) and whether % Done follows the checklist (by default it does). |
| [My Work](../my-work/settings.md) | Which status the done tick sets for each tracker, and whether you want the timer. |
| [Recurring Tasks](../recurring-tasks/settings.md) | Which closed statuses end the recurrence. |

## 4. Simplify the issue list

Open **Administration > Settings > Issue tracking** and reduce the default columns of the issue list. A good start is *Status*, *Priority*, *Subject*, *Assignee* and *Due date*.

Keep *Priority* selected: the theme hides the column, but it takes the priority mark next to the subject from it.

!!! note "I still see the old columns"
    Redmine remembers the last used list until you sign out. Click **Clear** above the list to use the new defaults. Saved queries keep their own columns.

## 5. Tell people what is new

Send your users these three links:

- [Working with issues](../support/issues.md)
- [Checklists](../checklists/usage.md)
- [My work](../my-work/usage.md)
