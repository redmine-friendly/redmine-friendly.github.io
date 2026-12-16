# Using the theme

## Navigation

The **sidebar** has the main pages at the top, your bookmarked projects under them, and your account with the sign-out link at the bottom. The name at the top left leads to the home page.

Inside a project, the sections of the project (*Overview*, *Issues*, *Activity*, *Calendar*, *Gantt*) are in a bar under the project name. Other sections are under **More**, and the gear opens the project settings.

In the header you find the search field, the **New issue** button and the **+** button with other things you can create in the project, such as a version or a wiki page. The **+** is shown only inside a project.

### Narrow sidebar

The **«** button at the bottom of the sidebar folds it to a strip with icons. It unfolds for a moment when you move the mouse over it or enter it with the Tab key. On windows from 901 to 1200 px wide the sidebar starts folded until you choose otherwise.

![Issue list with the sidebar folded to a strip of icons](../images/theme-sidebar-slim.png)

### Width of the content

The button with two arrows in the header switches between a comfortable reading width and the full width of the window. The browser remembers both choices.

## Issue list

- The **status** is a coloured pill, the **assignee** an avatar with initials. Hover over the avatar to see the name.
- A **due date** in the past is red, one within the next 7 days is orange.
- Click the **subject** to open the issue. Click anywhere else in the row to select it, and right-click for the context menu with bulk changes.
- **Saved queries** are above the list, one click away.

### Filters and options

The filter form is hidden behind the **Filters and options** button. The number on the button says how many filters are active.

![Issue list with the opened form of filters and options above the table](../images/theme-filters.png)

### Columns

The theme hides two columns that you cannot or do not need to see:

- **#**, because Redmine does not let you remove it in the settings.
- **Priority**. The highest priority is shown as a red mark next to the subject instead.

All other columns are yours to choose. Open **Filters and options > Options**, pick the columns, click **Apply**, and **Save** the query to keep them.

## Issue detail

The description is on the left and the properties are in a panel on the right. Comments are shown as bubbles under the issue.

![Issue detail with the description and checklist on the left and the properties in a side panel](../images/theme-issue-detail.png)

The side panel, the hidden empty fields and the collapsed history come from [Support](../support/issues.md#issue-page). Without it the properties are in a grey card above the description.

## Issue form

The content (subject, description, files) is on the left and the properties are on the right. Fields that people rarely fill in are under **More options**. Required fields always stay visible.

![New issue form with subject and description on the left and due date, project, assignee and other properties on the right](../images/theme-issue-form.png)

**Edit** on the issue page opens the form in place of the issue. **Cancel** brings the issue back.

## My page

My page greets you by name and shows its blocks as cards.

![My page with a greeting, four count tiles and lists of issues by due date](../images/theme-my-page.png)

The tiles and the lists by due date come from [Support](../support/pages.md#my-page).

## Projects

The project list shows the main projects as cards with the number of subprojects. Click the **star** to add a project to your bookmarks or to remove it. Bookmarked projects appear in the sidebar.

![Three project cards with initials, descriptions and bookmark stars](../images/theme-projects.png)

To see the tree of subprojects, open **Filters and options > Options** and switch *Display results as* to the list. Branches of the tree can be folded.

## Project overview

The overview starts with a card that shows the description and how many issues are still open. Under it are the members and the subprojects.

![Project overview with progress, issue tiles by status, team members and subprojects](../images/theme-project-overview.png)

The *Tasks by status* tiles come from [Support](../support/pages.md#project-overview).

## Calendar and Gantt

In the **calendar** an issue has the colour of its status. A red stripe means that it is overdue. A chip that is straight on one side continues on other days.

![Month calendar with issues as coloured chips](../images/theme-calendar.png)

In the **Gantt** chart the dark part of a bar is done, the light part remains and the red part is late. The **−** and **+** buttons zoom, the arrows move by a month.

![Gantt chart with bars coloured by progress](../images/theme-gantt.png)

## Search results

Results show the project and the status of each issue. Closed issues are struck through.

![Search results with project labels and status pills](../images/theme-search.png)

## Phones

Up to a width of 900 px the sidebar is replaced by a bar at the bottom, and the issue list becomes a list of cards. The calendar shows only the days that have something in them.

<div class="phones" markdown>
![Issue list on a phone as cards](../images/theme-phone-list.png){ .phone }
![Issue detail on a phone](../images/theme-phone-detail.png){ .phone }
![Calendar on a phone as a list of days](../images/theme-phone-calendar.png){ .phone }
</div>

Your account and the sign-out link are in the menu behind the button in the header.

## Administration and sign-in

The administration page is a grid of tiles. The other administration pages keep their standard layout.

![Administration page as a grid of tiles](../images/theme-administration.png)

![Sign-in page with a centred card](../images/theme-login.png)
