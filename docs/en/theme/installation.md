# Theme installation

Requirements: Redmine 6.0, 6.1 or 7.0. There are no gems and no migrations.

1. Unpack the [release zip](https://github.com/redmine-friendly/redmine_friendly_theme/releases/latest) into `REDMINE_ROOT/themes/`, or clone the repository under the right name:

    ```sh
    cd REDMINE_ROOT/themes
    git clone https://github.com/redmine-friendly/redmine_friendly_theme.git redmine_friendly
    ```

    The directory must be named exactly `redmine_friendly`.

2. Precompile the assets:

    ```sh
    cd REDMINE_ROOT
    bundle exec rake assets:precompile RAILS_ENV=production
    ```

3. Restart Redmine.

4. Open **Administration > Settings > Display**, choose **Redmine friendly** in the *Theme* field and save.

    ![The Display tab of the settings with Redmine friendly selected in the Theme field](../images/admin-theme-select.png)

The theme applies to all users at once.

## Works well with

None of these is required. The theme styles them when they are installed.

- [redmine_ckeditor5](https://github.com/redmine-friendly/redmine_ckeditor5): the recommended visual editor, needs Redmine 6.1 or newer.
- [additional_tags](https://github.com/alphanodes/additional_tags) with [additionals](https://github.com/alphanodes/additionals): tags are shown as pills.
- [redmine_searchable_selectbox](https://github.com/farend/redmine_searchable_selectbox): searchable select boxes.

See also [upgrade](../getting-started/upgrade.md) and [uninstallation](../getting-started/uninstallation.md).
