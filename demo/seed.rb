# Demo data for the screenshots. Every name in this file is invented.
# Run only against the disposable instance from compose.yaml.
abort 'Refusing to seed: the database already has issues' if Issue.any?

ActionMailer::Base.perform_deliveries = false
Redmine::DefaultData::Loader.load('en') if Redmine::DefaultData::Loader.no_data?

{ default_language: 'en', ui_theme: 'redmine_friendly', app_title: 'Redmine', text_formatting: 'common_mark',
  login_required: '1', gravatar_enabled: '0', date_format: '%Y-%m-%d', rest_api_enabled: '1',
  issue_list_default_columns: %w[tracker status priority subject assigned_to due_date done_ratio] }.each { |k, v| Setting[k] = v }

admin = User.find_by_login('admin')
admin.update_columns(must_change_passwd: false, language: 'en')
admin.password = admin.password_confirmation = 'demo-demo-1'
admin.save!

def person(login, first, last)
  u = User.new(firstname: first, lastname: last, mail: "#{login}@example.com", language: 'en')
  u.login = login
  u.password = u.password_confirmation = 'demo-demo-1'
  u.save!
  u.pref.update!(time_zone: 'Prague')
  u
end

EMMA = person('emma', 'Emma', 'Clark')
LIAM = person('liam', 'Liam', 'Novak')
SOFIA = person('sofia', 'Sofia', 'Rossi')
NOAH = person('noah', 'Noah', 'Berg')
MANAGER, DEVELOPER = Role.givable.sorted.to_a.first(2)
[MANAGER, DEVELOPER].each { |r| r.add_permission!(:view_friendly_checklists, :done_friendly_checklists, :edit_friendly_checklists) }
STATUS = IssueStatus.all.index_by(&:name)
PRIORITY = IssuePriority.all.index_by(&:name)
TODAY = EMMA.today

def project(identifier, name, description, modules: %w[issue_tracking time_tracking wiki calendar gantt news documents], parent: nil)
  p = Project.new(name: name, identifier: identifier, description: description, is_public: false)
  p.trackers = Tracker.all
  p.enabled_module_names = modules
  p.save!
  p.set_parent!(parent) if parent
  [EMMA, LIAM, SOFIA, NOAH].each { |u| Member.create!(project: p, principal: u, roles: [u == EMMA ? MANAGER : DEVELOPER]) }
  p
end

WEB = project('website-relaunch', 'Website relaunch', 'New public website with online booking.')
FEST = project('summer-festival', 'Summer festival', 'Planning of the two-day open air festival.')
OFFICE = project('office', 'Office', 'Everyday running of the office.')
BOOKING = project('website-booking', 'Booking', 'Online booking of guided tours.', parent: WEB)
project('website-content', 'Content', 'Texts and photos for the new site.', parent: WEB)
project('website-calendar', 'Booking calendar', 'Free time slots.', parent: BOOKING)

{ 'Office team' => [EMMA, NOAH], 'Web team' => [LIAM, SOFIA] }.each do |name, users|
  g = Group.create!(lastname: name)
  users.each { |u| g.users << u }
  [WEB, FEST].each { |p| Member.create!(project: p, principal: g, roles: [DEVELOPER]) }
end

def issue(project, tracker, subject, status, priority, author, assignee, due, done = 0, description = '', start: TODAY - 6, start_off: nil)
  User.current = author
  i = Issue.new(project: project, tracker: Tracker.find_by_name(tracker), subject: subject, author: author, priority: PRIORITY[priority],
                assigned_to: assignee, description: description, start_date: start, due_date: due, status: STATUS['New'])
  i.notify = false
  i.save!
  Issue.where(id: i.id).update_all(status_id: STATUS[status].id, done_ratio: done, due_date: due, created_on: Time.now - 3.days, updated_on: Time.now - 1.day)
  Issue.find(i.id)
end

d = TODAY
main = issue(WEB, 'Feature', 'Online booking form', 'In Progress', 'High', EMMA, LIAM, d + 5, 0,
             "Visitors should be able to book a guided tour without calling us.\n\n**What we need**\n\n- choose a date and a group size\n- show only free time slots\n- send a confirmation e-mail\n\nThe form must be easy to use on a phone.")
hours = issue(WEB, 'Support', 'Rewrite the Opening hours page', 'In Progress', 'Normal', LIAM, EMMA, d + 1, 40, "The page still shows last year's holiday hours.")
issue(WEB, 'Bug', 'Gallery photos load slowly on phones', 'New', 'High', SOFIA, LIAM, d - 2)
issue(WEB, 'Feature', 'Newsletter sign-up in the footer', 'New', 'Normal', EMMA, SOFIA, d + 9, start: d + 2)
issue(WEB, 'Support', 'Collect photos for the team page', 'Feedback', 'Normal', EMMA, NOAH, d + 3, 60)
issue(WEB, 'Bug', 'Contact form accepts an empty message', 'Resolved', 'Urgent', NOAH, LIAM, d, 100)
issue(WEB, 'Feature', 'Redirects from the old addresses', 'New', 'Low', LIAM, LIAM, d + 12, start: d + 4)
issue(WEB, 'Support', 'Check texts for screen readers', 'In Progress', 'Normal', EMMA, SOFIA, d + 7, 30)
stage = issue(FEST, 'Support', 'Book the main stage', 'In Progress', 'High', EMMA, NOAH, d + 2, 50)
stalls = issue(FEST, 'Support', 'Confirm the food stalls', 'New', 'Normal', NOAH, EMMA, d + 2)
issue(FEST, 'Feature', 'Design the festival poster', 'Feedback', 'Normal', EMMA, SOFIA, d + 4, 80)
issue(FEST, 'Support', 'Ask the city for a noise permit', 'New', 'Urgent', EMMA, EMMA, d - 1)
shifts = issue(FEST, 'Support', 'Plan the volunteer shifts', 'New', 'Normal', NOAH, EMMA, d + 6)
issue(FEST, 'Support', 'Compare insurance offers', 'New', 'Low', EMMA, NOAH, d + 12)
plants = issue(OFFICE, 'Support', 'Water the plants and check the kitchen', 'In Progress', 'Normal', EMMA, EMMA, d + 2, 0,
               "A quick round through the office:\n\n- water all plants\n- check coffee, tea and milk\n- empty the dishwasher")
invoices = issue(OFFICE, 'Support', 'Send the monthly invoices', 'New', 'High', LIAM, EMMA, d + 4)
issue(OFFICE, 'Support', 'Order new chairs', 'Feedback', 'Low', EMMA, LIAM, d + 10, 20)
aid = issue(OFFICE, 'Support', 'Renew the first aid kit', 'New', 'Normal', EMMA, EMMA, d + 8)
mail = issue(WEB, 'Support', 'Write the confirmation e-mail', 'New', 'Normal', EMMA, SOFIA, d + 4)
issue(BOOKING, 'Feature', 'Connect the booking calendar', 'In Progress', 'Normal', EMMA, LIAM, d + 6, 20)
issue(BOOKING, 'Bug', 'Wrong time zone in the booking confirmation', 'New', 'High', LIAM, EMMA, d + 3)

# Finished work, so that the progress bars and the Completed view have something to show.
['Choose a new hosting plan', 'Agree on the main menu', 'Collect texts from the team', 'Draw the first page layout', 'Move the old news', 'Set up the test site'].each_with_index do |s, i|
  issue(WEB, 'Support', s, 'Closed', 'Normal', EMMA, [LIAM, SOFIA, NOAH][i % 3], d - 8 - i, 100, start: d - 25)
end

User.current = EMMA
IssueRelation.create!(issue_from: main, issue_to: hours, relation_type: 'relates')
[[SOFIA, 'The design of the calendar step is ready. I kept only three fields on the first screen.'],
 [LIAM, 'Thanks, that looks good. Free time slots already load from the booking system.'],
 [EMMA, 'Great. Please test it on a small phone before Friday.']].each do |u, text|
  User.current = u
  i = Issue.find(main.id)
  i.init_journal(u, text)
  i.notify = false
  i.save!
end

User.current = EMMA
FriendlyChecklists.add_items!(issue: Issue.find(main.id), user: EMMA, items: [
  { subject: 'Form', is_section: true }, { subject: 'Choose a date and a group size' }, { subject: 'Show only free time slots' },
  { subject: 'Check the form on a small phone', assigned_to_id: LIAM.id, due_date: d + 2 }, { subject: 'Launch', is_section: true },
  { subject: 'Send a confirmation e-mail', assigned_to_id: SOFIA.id, due_date: d + 4 }, { subject: 'Add a link to the home page' }
])
FriendlyChecklistItem.where(issue_id: main.id).order(:position).to_a[1, 2].each { |i| FriendlyChecklists.toggle!(i, LIAM, done: true) }
FriendlyChecklists.add_items!(issue: Issue.find(stage.id), user: EMMA, items: [{ subject: 'Get three offers' }, { subject: 'Check the power supply' }, { subject: 'Sign the contract' }])
FriendlyChecklistItem.where(issue_id: stage.id).order(:position).limit(2).each { |i| FriendlyChecklists.toggle!(i, NOAH, done: true) }
Issue.where(id: main.id).update_all(done_ratio: 40, status_id: STATUS['In Progress'].id)

FriendlyRecurringTasks::RuleWriter.apply(Issue.find(plants.id), { 'mode' => 'weekly' }, EMMA)

def task(subject, planned, due: nil, priority: 0, completed: nil)
  MyWork::PersonalTask.create!(user: EMMA, subject: subject, planned_date: planned, due_date: due, priority: priority,
                               completed: !completed.nil?, completed_at: completed)
end
notes = task('Prepare notes for the team meeting', d, priority: 1)
['Festival budget', 'Booking form demo', 'Holiday cover'].each_with_index do |s, i|
  MyWork::TaskChecklistItem.create!(personal_task_id: notes.id, subject: s, position: i + 1, is_done: i.zero?)
end
printer = task('Call the printer about the poster', d)
task('Reply to the volunteers', d + 1)
task('Draft the summer newsletter', d + 2)
task('Read the accessibility guidelines', d + 3)
task('Buy a birthday card for Noah', nil)
task('Idea: quiet corner for families', nil)
task('Book a room for the workshop', nil, due: d + 5)
task('Thank the photographer', d - 1, completed: Time.now - 26.hours)
task('Update the phone list', d - 1, completed: Time.now - 28.hours)
task('Sort the festival receipts', d, completed: Time.now - 2.hours)
{ hours => d, stalls => d + 1, invoices => d + 2, shifts => d + 3, aid => d + 5 }.each { |i, day| MyWork::IssuePlan.create!(issue_id: i.id, user_id: EMMA.id, planned_date: day) }

base = Time.now.beginning_of_hour
MyWork::TimeSegment.create!(user: EMMA, issue: hours, started_at: base - 5.hours, stopped_at: base - 5.hours + 52.minutes)
MyWork::TimeSegment.create!(user: EMMA, issue: hours, started_at: base - 3.hours, stopped_at: base - 3.hours + 35.minutes)
MyWork::TimeSegment.create!(user: EMMA, personal_task: printer, started_at: base - 2.hours, stopped_at: base - 2.hours + 18.minutes)

EMMA.pref.others[RedmineFriendlySupport::PinnedIssues::PREF_KEY] = [main.id, stage.id]
EMMA.pref[:bookmarked_project_ids] = [WEB.id, FEST.id].join(',')
EMMA.pref.save!

[['My open issues', { 'assigned_to_id' => { operator: '=', values: ['me'] }, 'status_id' => { operator: 'o', values: [''] } }],
 ['Urgent and high', { 'priority_id' => { operator: '=', values: [PRIORITY['High'].id.to_s, PRIORITY['Urgent'].id.to_s] }, 'status_id' => { operator: 'o', values: [''] } }]].each do |name, filters|
  q = IssueQuery.new(name: name, visibility: Query::VISIBILITY_PUBLIC)
  q.user = admin
  q.filters = filters
  q.save!
end

puts Issue.order(:id).map { |i| "#{i.id} #{i.subject} [#{i.status}]" }
