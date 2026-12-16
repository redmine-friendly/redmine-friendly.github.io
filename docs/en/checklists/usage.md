# Using checklists

## Add items

Type into **+ Add item...** under the description and press Enter.

To add **many items at once**, paste a list. Every line becomes an item. Bullets and Markdown task marks such as `- [ ]` are removed.

![Field with a pasted list of several lines, two of them starting with a hash](../images/checklists-paste.png)

To add a **section**, type its name and click **+ Heading**, or write a line that starts with a hash and a space:

```text
# Before the festival
Call the food stalls
Check the power sockets
# On the day
Show them the places
```

A line like `#1234 Call back` without the space stays a normal item.

An issue can have up to 500 items, and you can add up to 100 at once.

## Tick items

Click the box. Hover over a ticked item to see who ticked it and when. **Hide done** hides the finished items.

## Change items

- Click the **text** to edit it.
- Drag an item by the **handle** on the left to move it.
- Hover over an item to see the buttons for the **assignee**, the **due date** and **deleting**.

![Checklist item with an open list for choosing the assignee](../images/checklists-assign.png)

The assignee of an item becomes a watcher of the issue and gets an e-mail. They can tick the item even without the permission to tick others. A due date in the past is red.

## Checklist in a new issue

The new issue form has the same field. When you copy an issue, the copy gets the texts of the items. They are not ticked and have no assignee or due date.

## Find checklists

Add the column **Checklist** to the issue list to see the progress.

![Issue list with a Checklist column that shows how many items are done](../images/checklists-column.png)

Two filters are available: **Checklist** (has items, has open items, all done) and **Checklist item assignee**. The search of Redmine also finds issues by the text of their checklist items.

## History

Changes of the checklist are in the history of the issue. Changes that one person makes within 5 minutes are one entry. Moving items is not recorded.

![Issue history with entries about added and ticked checklist items](../images/checklists-history.png)
