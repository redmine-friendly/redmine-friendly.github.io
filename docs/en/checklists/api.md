# Checklists API

## REST API

The API uses JSON only. Turn on **Administration > Settings > API > Enable REST web service** and send the API key of a user in the `X-Redmine-API-Key` header.

| Method | Path | Body | Success |
|---|---|---|---|
| GET | `/issues/:issue_id/checklists.json` | | 200, list ordered by position |
| POST | `/issues/:issue_id/checklists.json` | `{"checklist": {"subject": "A"}}` | 201, the new item |
| PUT, PATCH | `/checklists/:id.json` | `{"checklist": {"is_done": true}}` | 204 |
| DELETE | `/checklists/:id.json` | | 204 |

You can send `subject`, `is_done` and `position`. When you create an item, also `is_section`. `position` starts at 1. Unknown keys are ignored, and the assignee and the due date cannot be set through the API.

### Examples

```sh
# list
curl -H "X-Redmine-API-Key: $KEY" https://redmine.example/issues/123/checklists.json

# add
curl -X POST -H "X-Redmine-API-Key: $KEY" -H 'Content-Type: application/json' \
     -d '{"checklist":{"subject":"Order hardware","position":1}}' \
     https://redmine.example/issues/123/checklists.json

# tick
curl -X PUT -H "X-Redmine-API-Key: $KEY" -H 'Content-Type: application/json' \
     -d '{"checklist":{"is_done":true}}' \
     https://redmine.example/checklists/456.json
```

### Errors

| Status | Meaning |
|---|---|
| 400 | malformed JSON |
| 401 | missing or wrong API key |
| 403 | no permission for the change |
| 404 | the plugin is off, or the issue or item does not exist or is not visible |
| 422 | invalid value, for example an empty text, ticking a section or more than 500 items |

Decide by the status. The text of the error is in the language of the user.

The same permissions apply as on the page, and every change is written to the history.

## Ruby API for plugin developers

Use the `FriendlyChecklists` module. Its methods check the permissions and write the history.

```ruby
FriendlyChecklists.enabled?
FriendlyChecklists.assigned_items(user)
FriendlyChecklists.add_items!(issue: issue, user: user,
                              items: [{ subject: 'A', is_section: false, assigned_to_id: nil, due_date: nil }])
FriendlyChecklists.toggle!(item, user, done: true)
FriendlyChecklists.update_item!(item, user, subject: 'B', due_date: '2027-01-15')
FriendlyChecklists.reorder!(issue, user, [3, 1, 2])
FriendlyChecklists.destroy_item!(item, user)
```

Pass a freshly loaded issue, for example `Issue.find(id)`. The methods lock it, and Rails refuses to lock a record with unsaved changes.

The exceptions are `FriendlyChecklists::NotAuthorized`, `FriendlyChecklists::Invalid` and `FriendlyChecklists::LimitExceeded`.
