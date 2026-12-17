# My Work installation

Requirements: Redmine 6.0, 6.1 or 7.0 and PostgreSQL. Other databases are not tested yet.

1. Unpack the [release zip](https://github.com/redmine-friendly/redmine_friendly_my_work/releases/latest) into `REDMINE_ROOT/plugins/`, or clone the repository:

    ```sh
    cd REDMINE_ROOT/plugins
    git clone https://github.com/redmine-friendly/redmine_friendly_my_work.git
    ```

2. Create the tables and precompile the assets:

    ```sh
    cd REDMINE_ROOT
    bundle exec rake redmine:plugins:migrate NAME=redmine_friendly_my_work RAILS_ENV=production
    bundle exec rake assets:precompile RAILS_ENV=production
    ```

3. Restart Redmine.

    Every signed-in user now has **My work** in the menu. There are no permissions to grant.

4. Open the [settings](settings.md) and choose the status for done issues and whether you want the timer.

See also [upgrade](../getting-started/upgrade.md) and [uninstallation](../getting-started/uninstallation.md).
