# Support troubleshooting

## The popup, the add row or the issue panel do not work

They are drawn by the theme. Check that **Redmine friendly** is selected in **Administration > Settings > Display** and that both products are up to date.

## The add row is missing

It is shown only in the issue list of one project, not in the list of all issues, and only to people who can add issues there.

## Double click does nothing

- You do not have the right to change the field, or the workflow does not allow it.
- The plugin `redmine_issue_dynamic_edit` is installed. Remove it.
- You are on a touch screen. Use the form.

## The quick comment is missing

The plugin `redmine_quick_comment` is active. Uninstall it.

## My page looks the same as before

You have a saved layout. Redmine stores it with your first saved preference, even if you have never changed the page. [Add the blocks yourself](pages.md#set-up-your-page).

## New issues have a due date nobody entered

That is the *Default due date*. Change the number of days or turn it off in the [settings](settings.md#new-issues).

## A saved query fails after the plugin was removed

The query uses the *Pinned* filter. Edit the query and remove the filter, or delete the query.

## Scripts cannot call /friendly/... addresses

They are internal and need a signed-in browser session. Use the [REST API of Redmine](https://www.redmine.org/projects/redmine/wiki/Rest_api) instead.
