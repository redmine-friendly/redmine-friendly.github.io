# My Work settings

**Administration > Plugins > Redmine Friendly My Work > Configure**

![Settings page of Redmine Friendly My Work](../images/my-work-settings.png){ loading=lazy }

| Setting | Key | Default | Meaning |
|---|---|---|---|
| Enabled | `enabled` | on | Main switch. When off, My work disappears. Data is kept. |
| Menu placement | `menu_placement` | main menu | Next to My page, or among the plugins. |
| Include group issues | `include_group_issues` | on | Issues assigned to your groups are yours too. |
| Waiting for: include watched | `waiting_include_watched` | off | *Waiting for* also lists issues you only watch. |
| Unfinished plans | `unfinished_plans` | roll over | See [below](#unfinished-plans). |
| Default tracker for conversion | `default_tracker_id` | first allowed | Tracker of an issue made from a private task. |
| Priority mapping | `priority_map` | default priority | Issue priority for normal, high and urgent tasks. |
| Done status per tracker | `completed_status_map` | first allowed closed | Status that the circle sets. |
| Time tracking | `time_tracking_enabled` | on | The timer and the *Time* view. |
| Status when a timer starts | `start_status_map` | do not change | For example from *New* to *In Progress*. |

## Done status

Choose one closed status for each tracker. If the workflow does not allow it for the user, the first allowed closed status is used. If none is allowed, the issue has no circle.

## Status when a timer starts

The status changes only when the issue is in the default status of its tracker and the workflow allows the change. The timer starts in any case.

## Unfinished plans

| Choice | What happens to a plan from a past day |
|---|---|
| Roll over to the next working day | The item is shown today. On Saturday and Sunday it waits on Friday. |
| Keep in the planned day | The item stays on its day in *Week* and is not in *Today*. |
| Move to the "Unfinished plan" section | The item is in a separate section at the top of *Today* and *Week*. |

The planned date itself never changes, so you can switch the behaviour at any time.

## Permissions

The plugin has no permissions of its own. It follows the rules of Redmine:

| Action | Who can do it |
|---|---|
| Private tasks | every signed-in user |
| Plan an issue | who can see the issue |
| Mark an issue as done | who can edit the issue and the workflow allows a closed status |
| Move a task to a project | who can add issues to the project |
| Log time | who can log time in the project |

## Colours

With the Redmine Friendly Theme the plugin uses its colours. Elsewhere you can set your own:

```css
.mw, .mw-menu, .mw-dialog, .mw-toast {
  --mw-accent: #0f766e;
  --mw-control-height: 40px;
}
```
