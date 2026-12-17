# Recurring Tasks installation

Requirements: Redmine 6.0, 6.1 or 7.0 and PostgreSQL. Other databases are not tested yet.

1. Unpack the [release zip](https://github.com/redmine-friendly/redmine_friendly_recurring_tasks/releases/latest) into `REDMINE_ROOT/plugins/`, or clone the repository:

    ```sh
    cd REDMINE_ROOT/plugins
    git clone https://github.com/redmine-friendly/redmine_friendly_recurring_tasks.git
    ```

2. Create the tables:

    ```sh
    cd REDMINE_ROOT
    bundle exec rake redmine:plugins:migrate NAME=redmine_friendly_recurring_tasks RAILS_ENV=production
    ```

3. Restart Redmine.

The plugin is enabled and there are no permissions to grant. Everyone who can edit an issue can make it repeat.

See also [upgrade](../getting-started/upgrade.md) and [uninstallation](../getting-started/uninstallation.md).
