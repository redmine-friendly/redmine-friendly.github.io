# Choose what to install

Every product is installed on its own. Start with what you need and add the rest later.

| You want | Install |
|---|---|
| A new look for the whole Redmine | [Theme](../theme/index.md) and [Support](../support/index.md) together |
| Checklists in issues | [Checklists](../checklists/index.md) |
| A personal to-do list and week plan | [My Work](../my-work/index.md) |
| Issues that repeat | [Recurring Tasks](../recurring-tasks/index.md) |

## Requirements

- Redmine 6.0 or newer. The products are developed and tested on Redmine 6.1.5.
- PostgreSQL. Other databases supported by Redmine are not tested yet.
- Access to the server: you need to copy files, run `rake` and restart Redmine.

No product needs additional gems.

## How the products work together

| Product | Needs | Optional connections |
|---|---|---|
| Theme | nothing else | Support |
| Support | Theme, for the popup, the inline add row and the issue panel | Checklists, My Work, Recurring Tasks |
| Checklists | nothing else | Support, My Work |
| My Work | nothing else | Checklists, Support |
| Recurring Tasks | nothing else | Support, Checklists |

The connections switch on by themselves when both products are installed:

- **Support + Checklists:** the checklist is in the issue panel and in the quick issue popup, and live search matches checklist items.
- **Support + My Work:** the quick issue popup can create a personal task.
- **Support + Recurring Tasks:** the quick issue popup offers the repeat rule.
- **My Work + Checklists:** a personal task can have a checklist, which is copied to the issue when the task is moved to a project.
- **Recurring Tasks + Checklists:** the next occurrence gets the checklist with all items unticked.

A missing or disabled plugin only turns its own connection off.

## Next steps

1. [Install the products](installation.md), or [run them in Docker](docker.md).
2. Go through the [first setup](first-setup.md).
