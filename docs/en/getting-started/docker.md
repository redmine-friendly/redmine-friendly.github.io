# Docker

This page runs Redmine with all products in the [official Redmine image](https://hub.docker.com/_/redmine) and PostgreSQL. The setup was tested with `redmine:6.1.5`, `redmine:7.0.4` and `postgres:16-alpine`.

## New instance

1. Create a directory with the subdirectories `plugins` and `themes`, and unpack the [release zips](installation.md#1-get-the-files) into them:

    ```text
    redmine/
    ├── compose.yaml
    ├── plugins/
    │   ├── redmine_friendly_checklists/
    │   ├── redmine_friendly_my_work/
    │   ├── redmine_friendly_recurring_tasks/
    │   └── redmine_friendly_support/
    └── themes/
        └── redmine_friendly/
    ```

2. Save this as `compose.yaml`. Replace both `change-me` values:

    ```yaml
    services:
      db:
        image: postgres:16-alpine
        restart: unless-stopped
        environment:
          POSTGRES_USER: redmine
          POSTGRES_PASSWORD: change-me
          POSTGRES_DB: redmine
        volumes:
          - db:/var/lib/postgresql/data

      redmine:
        image: redmine:6.1.5
        restart: unless-stopped
        depends_on:
          - db
        ports:
          - "3000:3000"
        environment:
          REDMINE_DB_POSTGRES: db
          REDMINE_DB_USERNAME: redmine
          REDMINE_DB_PASSWORD: change-me
          REDMINE_DB_DATABASE: redmine
          REDMINE_PLUGINS_MIGRATE: "true"
          SECRET_KEY_BASE: change-me-to-a-long-random-string
        volumes:
          - files:/usr/src/redmine/files
          - ./plugins:/usr/src/redmine/plugins
          - ./themes:/usr/src/redmine/themes

    volumes:
      db:
      files:
    ```

    `openssl rand -hex 64` prints a suitable value for `SECRET_KEY_BASE`.

3. Start it:

    ```sh
    docker compose up -d
    docker compose logs -f redmine
    ```

    `REDMINE_PLUGINS_MIGRATE` creates the plugin tables during the start. Wait for the line `Listening on http://0.0.0.0:3000`.

4. Precompile the assets and restart:

    ```sh
    docker compose exec -u redmine redmine bundle exec rake assets:precompile
    docker compose restart redmine
    ```

5. Open <http://localhost:3000>. A new Redmine has the user `admin` with the password `admin` and asks you to change it.

6. If the database is empty, open **Administration** and load the default configuration. It creates the roles, trackers and statuses.

Continue with the [first setup](first-setup.md).

## Existing container

Add the two mounts for `plugins` and `themes` and the variable `REDMINE_PLUGINS_MIGRATE` to your configuration, recreate the container and follow step 4.

!!! warning "Keep the directories outside the container"
    Files copied into a running container with `docker cp` disappear when the container is recreated. Use a mount, or build your own image.

!!! tip "A mount hides what the image has in the same place"
    If your image already contains plugins, copy them into the mounted `plugins` directory too.
