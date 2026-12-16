#!/usr/bin/env bash
# Builds the disposable demo instance from the public release zips.
# Usage: ./run.sh up | down
set -euo pipefail
cd "$(dirname "$0")"
PROJECT=rfdocs
URL=http://127.0.0.1:3056
case "${1:-}" in
  up)
    rm -rf runtime && mkdir -p runtime/plugins runtime/themes runtime/zip
    for repo in theme support checklists my_work recurring_tasks; do
      gh release download -R "redmine-friendly/redmine_friendly_$repo" -p '*.zip' -D runtime/zip
    done
    for zip in runtime/zip/*.zip; do
      case "$zip" in
        *_theme-*) unzip -q "$zip" -d runtime/themes ;;
        *) unzip -q "$zip" -d runtime/plugins ;;
      esac
    done
    docker compose -p "$PROJECT" up -d
    for _ in $(seq 60); do curl -sf -o /dev/null "$URL/login" && break; sleep 3; done
    docker compose -p "$PROJECT" exec -T -u redmine redmine bundle exec rake assets:precompile
    docker compose -p "$PROJECT" exec -T -u redmine -e RAILS_LOG_TO_STDOUT= redmine bundle exec rails runner - < seed.rb
    docker compose -p "$PROJECT" restart redmine
    for _ in $(seq 60); do curl -sf -o /dev/null "$URL/login" && break; sleep 3; done
    echo "Ready: $URL (emma or admin, password demo-demo-1)"
    ;;
  down)
    docker compose -p "$PROJECT" down -v
    ;;
  *)
    echo "Usage: $0 up | down" >&2
    exit 1
    ;;
esac
