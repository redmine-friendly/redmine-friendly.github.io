# Uninstallation

To switch a plugin off and keep its data, untick **Enabled** in its settings. You do not have to uninstall it.

!!! danger "Uninstallation deletes data"
    `VERSION=0` drops the tables of the plugin. All checklists, personal tasks or repeat rules are gone. Back up the database first.

=== "Checklists"

    ```sh
    bundle exec rake redmine:plugins:migrate NAME=redmine_friendly_checklists VERSION=0 RAILS_ENV=production
    rm -r plugins/redmine_friendly_checklists
    ```

    Deletes all checklist items.

=== "My Work"

    ```sh
    bundle exec rake redmine:plugins:migrate NAME=redmine_friendly_my_work VERSION=0 RAILS_ENV=production
    rm -r plugins/redmine_friendly_my_work
    ```

    Deletes the personal tasks, plans and timer records of all users. Time already logged to Redmine stays.

=== "Recurring Tasks"

    ```sh
    bundle exec rake redmine:plugins:migrate NAME=redmine_friendly_recurring_tasks VERSION=0 RAILS_ENV=production
    rm -r plugins/redmine_friendly_recurring_tasks
    ```

    Deletes the rules and the history of occurrences. The issues stay.

=== "Support"

    Remove the *Pinned* filter from saved issue queries first. Without the plugin such a query fails.

    ```sh
    rm -r plugins/redmine_friendly_support
    ```

=== "Theme"

    Choose another theme in **Administration > Settings > Display** first.

    ```sh
    rm -r themes/redmine_friendly
    ```

Then precompile the assets and restart Redmine.
