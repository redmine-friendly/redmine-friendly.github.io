# Support installation

Requirements: Redmine 6.0, 6.1 or 7.0, and the [Theme](../theme/installation.md) for the popup, the inline add row and the issue panel. Keep both on releases of the same date.

1. Unpack the [release zip](https://github.com/redmine-friendly/redmine_friendly_support/releases/latest) into `REDMINE_ROOT/plugins/`, or clone the repository:

    ```sh
    cd REDMINE_ROOT/plugins
    git clone https://github.com/redmine-friendly/redmine_friendly_support.git
    ```

2. Precompile the assets:

    ```sh
    cd REDMINE_ROOT
    bundle exec rake assets:precompile RAILS_ENV=production
    ```

3. Restart Redmine.

There is no migration. The plugin keeps its data in the plugin settings and in the preferences of users.

It is enabled right after the installation with the recommended settings, and there are no permissions to grant. [Review the settings](settings.md) when you have a moment.

## Plugins to remove

Support replaces these plugins. Do not keep them installed next to it:

- `redmine_default_due_date`: two plugins would fill in the due date.
- `redmine_quick_comment`: the quick comment stays hidden while it is active.
- `redmine_issue_dynamic_edit`: inline editing on the issue page does not start while it is installed.

See also [upgrade](../getting-started/upgrade.md) and [uninstallation](../getting-started/uninstallation.md).
