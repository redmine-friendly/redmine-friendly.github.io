# Checklists troubleshooting

## Nobody sees the checklist

- Give the role the permission *View checklists*. See [permissions](settings.md#permissions).
- The project must have the module *Issue tracking* turned on.
- *Enabled* must be ticked in the plugin settings.

## The issue cannot be closed

The checklist has unticked items. Tick or delete them, or turn off *Do not close issues with unticked items* in the [settings](settings.md#plugin-settings).

## % Done changes by itself

It follows the checklist. A value entered by hand stays only until the next change of the checklist. Turn the rule off in the settings if you do not want it.

## The assignee did not get an e-mail

- People do not get e-mails about their own changes.
- The assignee must be able to see the checklist and must not have notifications turned off.
- *Issue updated* or *Assignee updated* must be ticked in **Administration > Settings > Email notifications**.

## A heading cannot be ticked

Sections are only headings. An item cannot be turned into a section later. Delete it and add it again as a heading.
