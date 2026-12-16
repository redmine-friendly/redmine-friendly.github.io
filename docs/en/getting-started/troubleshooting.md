# Troubleshooting

Problems with one product are described on its own troubleshooting page. This page covers the installation.

## Pages have no styles, or the browser reports 404 for CSS and JavaScript

The assets are not precompiled. Run the command and restart Redmine:

```sh
bundle exec rake assets:precompile RAILS_ENV=production
```

Redmine compiles the assets by itself only when a file is newer than the last compilation. Files from a zip keep their original date, so an update can be missed.

## Redmine friendly is not offered in the Theme field

- The directory must be `REDMINE_ROOT/themes/redmine_friendly`, not `public/themes/` and not `redmine_friendly_theme`.
- The file `themes/redmine_friendly/stylesheets/application.css` must exist. If it does not, the zip was unpacked one level too deep.
- Restart Redmine.

## A plugin is missing in Administration > Plugins

- Check the directory name. A download of the source code from GitHub creates names like `redmine_friendly_support-main`; rename it to `redmine_friendly_support`.
- Restart Redmine.

## Error 500 after the installation

Look into `log/production.log`. A message about a missing table (`PG::UndefinedTable`) means that the migration did not run:

```sh
bundle exec rake redmine:plugins:migrate RAILS_ENV=production
```

## Docker: the plugins directory in the container is empty

Docker could not share the directory from the host. On a Mac or Windows check that the directory is in a location that Docker is allowed to share.

## Report an issue

Open an issue in the repository of the product. Include the version of the product, Redmine and the database, the list of other plugins and the relevant part of `log/production.log`. Remove names, addresses and tokens first.

- [Theme](https://github.com/redmine-friendly/redmine_friendly_theme/issues)
- [Support](https://github.com/redmine-friendly/redmine_friendly_support/issues)
- [Checklists](https://github.com/redmine-friendly/redmine_friendly_checklists/issues)
- [My Work](https://github.com/redmine-friendly/redmine_friendly_my_work/issues)
- [Recurring Tasks](https://github.com/redmine-friendly/redmine_friendly_recurring_tasks/issues)
