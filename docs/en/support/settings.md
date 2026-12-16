# Support settings

**Administration > Plugins > Redmine Friendly Support > Configure**

![Settings page of Redmine Friendly Support with a switch and a short explanation for each function](../images/support-settings.png){ loading=lazy }

Settings are saved for all users. In the tables below, *default* means a new installation. When you upgrade, the values you have saved stay.

## General

| Setting | Key | Default | Meaning |
|---|---|---|---|
| Enabled | `enabled` | on | Main switch. When off, the plugin does nothing. |
| Home page | `home_page` | My page | Where a signed-in user lands on the home page: My page, My work, projects, issues, or the standard page of Redmine. |
| Live topbar search | `live_search` | on | Results while you type in the header. |

## New issues

| Setting | Key | Default | Meaning |
|---|---|---|---|
| Quick issue popup | `quick_issue_popup` | on | When off, **New issue** opens the full form. |
| Quick issue inline row | `quick_issue_inline_row` | on | The *Add task...* row above the issue list of a project. |
| After create | `after_create` | stay | Stay on the page with a message, or open the new issue. |
| Default due date | `default_due_date` | on | Fills in an empty due date: start date (or today) plus the number of days below. |
| Default due date offset (days) | `default_due_date_days` | 7 | Calendar days, 1 to 3650. |

The default due date applies to the full form, the popup, the inline row and the REST API. A date that somebody entered and existing issues do not change. Issues created from e-mails or by an import are not covered.

## Issue page and list

| Setting | Key | Default | Meaning |
|---|---|---|---|
| Issue detail drawer | `drawer_panel` | on | The issue panel. When off, rows lead to the issue page. |
| Inline edit | `inline_edit` | on | Editing in the list, in the panel and on the issue page. |
| Issue page layout | `issue_layout` | on | Properties next to the description. |
| Quick comment | `quick_comment` | on | Comment box on the issue page. |
| Pinned issues | `pinned_issues` | on | When off, pins are hidden but kept. |
| Default comment order | `default_comments_sorting` | newest first | For users who have not chosen an order in My account. |
| Default history tab | `default_history_tab` | Notes | For users who have not chosen a tab in My account. |

Users who have ever saved My account have their own comment order and history tab. To write the defaults to all active users, run:

```sh
# only counts the users
bundle exec rake redmine_friendly_support:apply_preference_defaults RAILS_ENV=production

# writes the values, users can change them later
bundle exec rake redmine_friendly_support:apply_preference_defaults CONFIRM=1 RAILS_ENV=production
```

## My page

| Setting | Key | Default | Meaning |
|---|---|---|---|
| My Page stats tiles | `mypage_stats` | on | The block with counts. |
| My Page due lists | `mypage_due_lists` | on | The blocks Overdue, This week and Next week. |
| My Page due lists: rows | `mypage_list_count` | 10 | Rows in each list, 1 to 50. |
| My Page default layout | `mypage_default_layout` | on | Layout for users who have none saved. |

## Project overview

| Setting | Key | Default | Meaning |
|---|---|---|---|
| Project overview tiles | `project_overview_tiles` | on | *Tasks by status*. |
| Subproject badges | `project_overview_subproject_counts` | on | The **+N** next to subprojects. |
| Project members card | `project_overview_member_mode` | groups by default | Off, or the switch All / Groups with either default. |

## Calendar

| Setting | Key | Default | Meaning |
|---|---|---|---|
| Calendar drag and drop | `calendar_drag` | on | Changing dates by dragging. |
| Calendar start chips | `calendar_start_chips` | due dates only | Always show the start day, or give users the switch with either default. |
