# Upgrade

1. Read the changelog of the new version. The links are on the [Releases](../releases.md) page. A new version may turn on a setting by default.
2. Back up the database and the `plugins` and `themes` directories.
3. **Replace** the directory of the product: delete the old one, then unpack the new one. Do not unpack over the old files, because removed files would stay there.

    ```sh
    cd REDMINE_ROOT
    rm -r plugins/redmine_friendly_checklists
    unzip /path/to/redmine_friendly_checklists-X.Y.Z.zip -d plugins
    ```

    If you use Git, run `git pull` or check out the new tag.

4. Migrate the database, precompile the assets and restart Redmine:

    ```sh
    bundle exec rake redmine:plugins:migrate RAILS_ENV=production
    bundle exec rake assets:precompile RAILS_ENV=production
    ```

5. Check the version in **Administration > Plugins**.

Upgrade the theme and Support together and keep them on releases of the same date. They share parts of the page.

Your settings and data stay. A setting that is new in the version and missing in your saved settings gets the value described in the changelog.

## Docker

Replace the directories on the host, then run:

```sh
docker compose up -d --force-recreate redmine
docker compose exec -u redmine redmine bundle exec rake assets:precompile
docker compose restart redmine
```

## Upgrade of Redmine

Products for Redmine 6 need Redmine 6.0 or newer. After an upgrade of Redmine run the same commands as in step 4.
