# Checklists installation

Requirements: Redmine 6.0, 6.1 or 7.0 and PostgreSQL. Other databases are not tested yet.

1. Unpack the [release zip](https://github.com/redmine-friendly/redmine_friendly_checklists/releases/latest) into `REDMINE_ROOT/plugins/`, or clone the repository:

    ```sh
    cd REDMINE_ROOT/plugins
    git clone https://github.com/redmine-friendly/redmine_friendly_checklists.git
    ```

2. Create the table and precompile the assets:

    ```sh
    cd REDMINE_ROOT
    bundle exec rake redmine:plugins:migrate NAME=redmine_friendly_checklists RAILS_ENV=production
    bundle exec rake assets:precompile RAILS_ENV=production
    ```

3. Restart Redmine.

4. Open **Administration > Roles and permissions** and give the roles the [permissions](settings.md#permissions). Until you do it, nobody sees a checklist.

    ![Issue tracking permissions of a role with View checklists, Tick checklist items and Manage checklists ticked](../images/checklists-permissions.png)

5. Open an issue. The checklist is under the description.

See also [upgrade](../getting-started/upgrade.md) and [uninstallation](../getting-started/uninstallation.md).
