# Theme troubleshooting

## The page has no styles at all

The assets are not precompiled. See [installation troubleshooting](../getting-started/troubleshooting.md).

## Clicking New issue opens the full form, not a popup

The popup comes from the [Support](../support/index.md) plugin. Check that it is installed and that *Quick issue popup* is on. The same applies to the issue panel and live search.

## The colours of my statuses are wrong

The colours follow the IDs of the statuses in a new Redmine. Add rules for your own statuses, see [status colours](customization.md#status-colours).

## The priority mark is missing

- Keep *Priority* among the columns of the list. The theme hides the column but reads the priority from it.
- Version 0.11.1 marks only the priority that Redmine treats as the highest. With the default priorities that is *Immediate*. *High* and *Urgent* have no mark.

## A menu item of another plugin is missing on some pages

Redmine shows the items of the application menu only outside projects. The theme remembers them after you have seen them once, so open the issue list outside a project and the item stays in the sidebar.

## The sidebar or the width is different on another computer

The browser stores these two choices. They do not belong to your account.
