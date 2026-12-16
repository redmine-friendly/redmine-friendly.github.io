# Checklists settings

## Permissions

**Administration > Roles and permissions**, section *Issue tracking*:

| Permission | Allows |
|---|---|
| View checklists (`view_friendly_checklists`) | see checklists, the column, the filters, the history and search results |
| Tick checklist items (`done_friendly_checklists`) | tick and untick items |
| Manage checklists (`edit_friendly_checklists`) | add, edit, move, assign and delete items |

## Plugin settings

**Administration > Plugins > Redmine Friendly Checklists > Configure**

![Settings page of Redmine Friendly Checklists](../images/checklists-settings.png)

| Setting | Key | Default | Meaning |
|---|---|---|---|
| Enabled | `enabled` | on | Main switch. When off, checklists are hidden. No data is lost. |
| % Done from checklist | `auto_done_ratio` | on | % Done of the issue follows the ticked items. |
| Do not close issues with unticked items | `block_closing` | on | An issue with an unfinished checklist cannot be closed. |
| Mail the item assignee | `notify_assignee` | on | An e-mail to the new assignee of an item. |

### % Done from checklist

The value is rounded down to the step set in **Administration > Settings > Issue tracking**, 10 % by default. With one of three items done the issue has 30 %.

The rule does not apply when % Done comes from the status or from subtasks, or when the tracker does not use the field. Turning the rule on does not recalculate existing issues. That happens with the next change of their checklist.

### Do not close issues with unticked items

The rule applies to the form, to bulk edit and to the REST API, which returns 422. Administrators can always close an issue.

!!! warning "Scripts and e-mails"
    Check the tools that close issues through the API. A reply by e-mail with `Status: Closed` is rejected as a whole, including its text, when the checklist is not finished.

### Mail the item assignee

The e-mail contains the text of the item, the due date and a link. Several items assigned at once come in one e-mail. A group is notified member by member.

Nobody gets an e-mail about their own change. *Issue updated* or *Assignee updated* must be ticked in **Administration > Settings > Email notifications**.
