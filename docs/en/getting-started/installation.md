# Installation

This page installs the theme and all four plugins. Skip the products you do not want.

In the commands, `REDMINE_ROOT` is the directory of your Redmine, for example `/opt/redmine`. Run the commands as the system user that runs Redmine.

!!! warning "Back up first"
    Back up the database and the `plugins` and `themes` directories before you install or upgrade anything. Try the installation on a test instance first.

## 1. Get the files

=== "Release zips"

    Download the latest zip of each product:

    | Product | Download | Unpack into |
    |---|---|---|
    | Theme | [releases](https://github.com/redmine-friendly/redmine_friendly_theme/releases/latest) | `REDMINE_ROOT/themes/` |
    | Support | [releases](https://github.com/redmine-friendly/redmine_friendly_support/releases/latest) | `REDMINE_ROOT/plugins/` |
    | Checklists | [releases](https://github.com/redmine-friendly/redmine_friendly_checklists/releases/latest) | `REDMINE_ROOT/plugins/` |
    | My Work | [releases](https://github.com/redmine-friendly/redmine_friendly_my_work/releases/latest) | `REDMINE_ROOT/plugins/` |
    | Recurring Tasks | [releases](https://github.com/redmine-friendly/redmine_friendly_recurring_tasks/releases/latest) | `REDMINE_ROOT/plugins/` |

    Each zip contains a directory that already has the right name:

    ```sh
    cd REDMINE_ROOT
    unzip /path/to/redmine_friendly_theme-X.Y.Z.zip -d themes
    unzip /path/to/redmine_friendly_support-X.Y.Z.zip -d plugins
    unzip /path/to/redmine_friendly_checklists-X.Y.Z.zip -d plugins
    unzip /path/to/redmine_friendly_my_work-X.Y.Z.zip -d plugins
    unzip /path/to/redmine_friendly_recurring_tasks-X.Y.Z.zip -d plugins
    ```

=== "Git"

    ```sh
    cd REDMINE_ROOT/themes
    git clone https://github.com/redmine-friendly/redmine_friendly_theme.git redmine_friendly

    cd REDMINE_ROOT/plugins
    git clone https://github.com/redmine-friendly/redmine_friendly_support.git
    git clone https://github.com/redmine-friendly/redmine_friendly_checklists.git
    git clone https://github.com/redmine-friendly/redmine_friendly_my_work.git
    git clone https://github.com/redmine-friendly/redmine_friendly_recurring_tasks.git
    ```

    A release is a tag `vX.Y.Z`. Check it out if you want an exact version.

The result must look like this. Redmine finds plugins and themes by the directory name, so do not change the names.

```text
REDMINE_ROOT/
├── plugins/
│   ├── redmine_friendly_checklists/
│   ├── redmine_friendly_my_work/
│   ├── redmine_friendly_recurring_tasks/
│   └── redmine_friendly_support/
└── themes/
    └── redmine_friendly/
```

!!! note "Themes have moved since Redmine 6"
    Redmine 6 and 7 read themes from `REDMINE_ROOT/themes/`. The directory `public/themes/` from older versions is no longer used.

## 2. Create the database tables

```sh
cd REDMINE_ROOT
bundle exec rake redmine:plugins:migrate RAILS_ENV=production
```

The command migrates all installed plugins. Checklists, My Work and Recurring Tasks create their own tables. The theme and Support have none.

## 3. Precompile the assets

```sh
bundle exec rake assets:precompile RAILS_ENV=production
```

Do not skip this step. Without it the pages can come out without styles.

## 4. Restart Redmine

Restart the application server the way you usually do, for example `touch tmp/restart.txt` with Passenger or `systemctl restart` with your Puma service.

## 5. Check the result

Sign in as an administrator and open **Administration > Plugins**. All installed plugins are listed with their versions:

![The Plugins page in administration lists Checklists, My Work, Recurring Tasks and Support with versions and Configure links](../images/admin-plugins.png)

The theme is not in this list. You select it in the [first setup](first-setup.md).
