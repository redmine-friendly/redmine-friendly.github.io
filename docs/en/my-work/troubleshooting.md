# My Work troubleshooting

## An issue is missing in My work

It must be open, visible to you and assigned to you or to your group. An issue without a plan and a due date is in **All** and in **Week** under *No date*.

## A task disappeared after I added it

It belongs to another day. The message after adding says which one. Look into **Week** or **All**.

## I cannot mark an issue as done

The circle is hidden when the workflow does not allow you any closed status, when the issue has open subtasks or when another issue blocks it. Open the issue to see the reason.

## The issue got a different closed status than I expected

Set the [done status](settings.md#done-status) for its tracker.

## I cannot start the timer

The issue is closed, or you do not have the permission to log time in its project. If the triangles are missing everywhere, *Time tracking* is off in the settings.

## My old plans jump to today

That is the default behaviour. The administrator can change it in [unfinished plans](settings.md#unfinished-plans).

## Upgrade from redmine_my_work

The plugin used to have another name. If you have the old one, remove its directory, install the new one and run:

```sh
bundle exec rake redmine_friendly_my_work:migrate_from_redmine_my_work RAILS_ENV=production
bundle exec rake redmine:plugins:migrate NAME=redmine_friendly_my_work RAILS_ENV=production
```

Tasks and plans stay.
