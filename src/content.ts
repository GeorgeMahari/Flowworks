/**
 * Everything a rebrand needs: brand, colours, texts, prices, scenarios and contact.
 * Text in {braces} is filled in at run time: {first}, {name}, {company}, {day}, {time}.
 */
import type { IconName } from './components/icons'

export const brand = {
  name: 'Flowworks',
  descriptor: 'Workflow automation for small teams',
  /** Used for canonical links when the deploy workflow does not supply an address. */
  siteUrl: 'https://georgemahari.github.io',
  colors: {
    paper: '#F3F5F2',
    sheet: '#FFFFFF',
    recess: '#E7EBE8',
    ink: '#11161C',
    graphite: '#4F5A64',
    rule: '#7E8A93',
    current: '#1238FF',
    wash: '#E3E8FF',
    fault: '#B3261E',
  },
}

export const contact = {
  /** PLACEHOLDER: replace with your own Upwork profile link before going live. */
  href: 'https://www.upwork.com/',
  label: 'Message me on Upwork',
  title: 'Which task should disappear first?',
  text: 'Describe one job your team repeats every week. You get back a plain answer: whether it can be automated, roughly how, and what it would save.',
  copyLabel: 'Copy a starter message',
  copied: 'Starter message copied',
  starter: 'Hi, I saw the Flowworks demo. The task we repeat most is: [describe it]. It happens about [number] times a week and takes around [number] minutes. We use these tools: [list]. Can it be automated?',
}

export const seo = {
  title: 'Flowworks: watch a workflow do the repetitive work',
  description: 'Send a message and watch one automated workflow read it, save it, draft the reply, alert the team and book the follow-up. A live workflow automation demo.',
}

export const nav = [
  { id: 'demo', label: 'Demo' },
  { id: 'use-cases', label: 'Use cases' },
  { id: 'savings', label: 'Savings' },
  { id: 'process', label: 'Process' },
  { id: 'questions', label: 'Questions' },
]

export const hero = {
  title: 'Your team shouldn’t be doing this by hand.',
  text: 'Copying, sorting, reminding, reporting. A workflow connects the tools you already use and does it for you, day and night.',
  cta: 'Run the demo',
  secondary: 'Work out your savings',
  note: 'Takes a minute. No sign-up.',
}

export const pain = {
  title: 'Sound familiar?',
  text: 'Four jobs that eat the week. Switch each one to see it run by itself.',
  before: 'By hand',
  after: 'Automated',
  next: 'See how it works',
  scenes: [
    { id: 'copy', title: 'Copying data between apps', before: 'Someone retypes every order into the spreadsheet, and typos slip in.', after: 'Each order lands in the sheet by itself, exactly as it was entered.' },
    { id: 'remind', title: 'Remembering to remind people', before: 'Reminders live on sticky notes. One always gets missed.', after: 'Every reminder goes out on schedule, even on your day off.' },
    { id: 'sort', title: 'Sorting the inbox', before: 'Orders, invoices and complaints arrive in one long pile.', after: 'Each message is labelled and handed to the right person.' },
    { id: 'report', title: 'Building the weekly report', before: 'Six open files at 17:40 on a Friday.', after: 'One finished report, waiting on Monday at 08:00.' },
  ],
} as const

export type StepId = 'form' | 'classify' | 'crm' | 'email' | 'chat' | 'followup'
export type IntentId = 'pricing' | 'support' | 'booking' | 'partnership' | 'unclear'

export interface Step {
  id: StepId
  icon: IconName
  title: string
  /** What the log says when the step ends. */
  log: string
  empty: string
  /** Time the real system would need. */
  systemSeconds: number
  /** Estimated time for a person doing the same thing. */
  manualMinutes: number
  /** How long the step plays on screen. */
  playMs: number
}

export const steps: Step[] = [
  { id: 'form', icon: 'form', title: 'Form received', log: 'form.received', empty: 'The message you send will appear here.', systemSeconds: 0.1, manualMinutes: 0, playMs: 1300 },
  { id: 'classify', icon: 'scan', title: 'AI reads the message', log: 'message.classified', empty: 'The key words and their meaning will appear here.', systemSeconds: 0.9, manualMinutes: 2, playMs: 2400 },
  { id: 'crm', icon: 'table', title: 'Saved to CRM', log: 'crm.row_created', empty: 'The new customer row will appear here.', systemSeconds: 0.4, manualMinutes: 3, playMs: 1700 },
  { id: 'email', icon: 'mail', title: 'Reply drafted', log: 'email.drafted', empty: 'The written reply will appear here.', systemSeconds: 1.8, manualMinutes: 4, playMs: 3400 },
  { id: 'chat', icon: 'chat', title: 'Team notified', log: 'team.notified', empty: 'The alert to your team will appear here.', systemSeconds: 0.3, manualMinutes: 1, playMs: 1400 },
  { id: 'followup', icon: 'calendar', title: 'Follow-up booked', log: 'calendar.booked', empty: 'The follow-up will appear in this calendar.', systemSeconds: 0.7, manualMinutes: 2, playMs: 1800 },
]

export interface Intent {
  label: string
  /** Matched as whole words or phrases, in any letter case. */
  keywords: string[]
  status: string
  owner: string
  subject: string
  body: string
  chat: string
  followUp: string
  /** Working days until the follow-up. */
  inDays: number
}

export const intents: Record<IntentId, Intent> = {
  pricing: {
    label: 'Hot lead: pricing question',
    keywords: ['price', 'prices', 'pricing', 'cost', 'costs', 'quote', 'quotation', 'how much', 'budget', 'estimate', 'rate', 'rates', 'fee', 'fees', 'buy', 'order'],
    status: 'Hot lead', owner: 'Maya, Sales',
    subject: 'Your quote request',
    body: 'Hi {first},\n\nThanks for getting in touch. Yes, we can prepare a quote for you.\n\nTo keep it accurate, could you confirm the quantity and the date you need it by? You will have a price from us within one working day.\n\nBest regards,\nMaya',
    chat: 'New hot lead: {name} ({company}) is asking about price. A reply is drafted and waiting for your OK.',
    followUp: 'Call {first} about the quote', inDays: 1,
  },
  support: {
    label: 'Support: something is wrong',
    keywords: ['broken', 'not working', 'doesn\'t work', 'stopped working', 'problem', 'issue', 'error', 'damaged', 'refund', 'complaint', 'late', 'missing', 'wrong', 'fix', 'help'],
    status: 'Support', owner: 'Tom, Support',
    subject: 'We are looking into it',
    body: 'Hi {first},\n\nSorry about the trouble. Your message is with Tom on our support team, who is looking into it now.\n\nIf you have a photo or an order number, reply to this email with it and we can move faster.\n\nBest regards,\nTom',
    chat: 'Support request from {name} ({company}). Marked as a priority, and an apology with next steps is drafted.',
    followUp: 'Check {first}’s issue is solved', inDays: 1,
  },
  booking: {
    label: 'Booking request',
    keywords: ['book', 'booking', 'appointment', 'reserve', 'reservation', 'available', 'availability', 'schedule', 'reschedule', 'slot', 'visit', 'meeting'],
    status: 'Booking', owner: 'Iris, Front desk',
    subject: 'Your booking request',
    body: 'Hi {first},\n\nThanks for your request. We have set aside {day} at {time} for you.\n\nReply “yes” to confirm, or tell us a time that suits you better. You will get a reminder the day before.\n\nBest regards,\nIris',
    chat: '{name} ({company}) wants to book. {day} at {time} is on hold until they confirm.',
    followUp: 'Held for {first}', inDays: 2,
  },
  partnership: {
    label: 'Partnership proposal',
    keywords: ['partner', 'partners', 'partnership', 'collaborate', 'collaboration', 'reseller', 'wholesale', 'supplier', 'distributor', 'affiliate', 'sponsor', 'work together'],
    status: 'Partnership', owner: 'Daniel, Owner',
    subject: 'Working together',
    body: 'Hi {first},\n\nThanks for thinking of us. Daniel handles partnerships and will read your proposal personally.\n\nCould you send a short summary of what you have in mind? Two or three lines are enough to start.\n\nBest regards,\nDaniel',
    chat: 'Partnership idea from {name} ({company}). Not urgent, passed to Daniel.',
    followUp: 'Reply to {first}’s proposal', inDays: 3,
  },
  unclear: {
    label: 'Not sure: needs a person',
    keywords: [],
    status: 'Needs review', owner: 'Unassigned',
    subject: 'We have your message',
    body: 'Hi {first},\n\nThanks for your message. One of us will read it and get back to you.\n\nBest regards,\nThe team',
    chat: 'Please check: the message from {name} ({company}) is unclear. Nothing was sent. The draft is on hold for you.',
    followUp: 'Review {first}’s message', inDays: 1,
  },
}

export const simulator = {
  title: 'Send a message. Watch the work happen.',
  text: 'This is a customer writing to a small business. One form starts six jobs.',
  demo: 'Demo. Runs in your browser, nothing is sent.',
  slowed: 'Slowed down so you can follow',
  simulated: 'Simulated AI',
  fields: { name: 'Name', company: 'Company (optional)', message: 'Message' },
  noCompany: 'no company given',
  limits: { name: 60, company: 60, message: 400 },
  errors: { name: 'Add a name so the reply can use it.', message: 'Write a message, or pick an example above.' },
  submit: 'Run the workflow',
  running: 'Working: step {n} of {total}',
  again: 'Run again',
  skip: 'Skip to result',
  examplesLabel: 'Try an example',
  examples: [
    { label: 'Price question', name: 'Laura Bennett', company: 'Bennett Catering', message: 'Hi, how much would 120 lunch boxes cost for a company event on the 14th? We have a budget of about $1,500.' },
    { label: 'Complaint', name: 'Marcus Hale', company: 'Hale & Sons', message: 'The coffee machine we bought last month stopped working. We need a fix or a refund, please.' },
    { label: 'Unclear message', name: 'Sam Porter', company: '', message: 'Hello, it is about the thing we discussed with your colleague on Tuesday. Let me know.' },
  ],
  crmRows: [
    { name: 'Elena Fischer', company: 'Fischer Interiors', status: 'Booking', owner: 'Iris, Front desk' },
    { name: 'Owen Blake', company: 'Northside Gym', status: 'Hot lead', owner: 'Maya, Sales' },
    { name: 'Priya Nair', company: 'Nair Dental', status: 'Support', owner: 'Tom, Support' },
  ],
  /** Existing meetings per weekday, Monday first. Row is the hour slot: 0 = 09:00, 1 = 10:00 ... 3 = 12:00. */
  meetings: [
    [{ row: 0, title: 'Stock check' }], [{ row: 2, title: 'Supplier call' }], [{ row: 0, title: 'Team meeting' }, { row: 3, title: 'Delivery' }], [{ row: 2, title: 'Payroll' }], [{ row: 0, title: 'Invoices' }],
  ],
  followUpTime: '10:00',
  channel: '#customers',
  bot: 'Flowworks',
  review: 'Low confidence, sent to a person for review',
  reviewNote: 'When the system is not sure, it asks. No reply goes out until someone approves it.',
  approveNote: 'Waiting for one click from you. Nothing is sent without approval.',
  summary: { system: 'The workflow', manual: 'By hand (estimate)', saved: 'That is one message. Multiply it by a week.', next: 'Work out your savings', empty: 'When the run ends, the time comparison appears here.' },
}

export interface FlowNode { icon: IconName; title: string; tool: string }
/** A step is one node, or two nodes when the flow splits. */
export type FlowStep = FlowNode | [FlowNode, FlowNode]
export interface UseCase { id: string; label: string; outcome: string; flow: FlowStep[] }

export const useCases: { title: string; text: string; cta: string; items: UseCase[] } = {
  title: 'The same idea fits most repeated work',
  text: 'Pick the one closest to your business.',
  cta: 'Work out your savings',
  items: [
    { id: 'reminders', label: 'Booking reminders', outcome: 'Fewer empty slots, and nobody spends the morning phoning clients.', flow: [
      { icon: 'calendar', title: 'Appointment is tomorrow', tool: 'Calendar' }, { icon: 'phone', title: 'Text the client', tool: 'SMS' },
      [{ icon: 'check', title: 'Confirmed: mark it', tool: 'Calendar' }, { icon: 'chat', title: 'Cancelled: offer the slot', tool: 'SMS' }],
      { icon: 'table', title: 'Day plan is up to date', tool: 'Spreadsheet' } ] },
    { id: 'leads', label: 'Lead routing', outcome: 'New enquiries reach the right person while the customer is still interested.', flow: [
      { icon: 'form', title: 'Enquiry arrives', tool: 'Website form' }, { icon: 'scan', title: 'Read size and need', tool: 'AI' },
      [{ icon: 'person', title: 'Large job: to sales', tool: 'CRM' }, { icon: 'mail', title: 'Small job: send prices', tool: 'Email' }],
      { icon: 'chat', title: 'Owner sees both', tool: 'Team chat' } ] },
    { id: 'invoices', label: 'Invoice processing', outcome: 'Invoices are read, checked and filed. You only look at the odd ones.', flow: [
      { icon: 'mail', title: 'Invoice arrives', tool: 'Email' }, { icon: 'scan', title: 'Read amount and supplier', tool: 'AI' },
      [{ icon: 'check', title: 'Matches the order', tool: 'Accounting' }, { icon: 'person', title: 'Differs: ask a person', tool: 'Team chat' }],
      { icon: 'file', title: 'Filed and scheduled', tool: 'Accounting' } ] },
    { id: 'reports', label: 'Weekly reports', outcome: 'The numbers are in your inbox before Monday’s first coffee.', flow: [
      { icon: 'clock', title: 'Monday, 07:00', tool: 'Schedule' },
      [{ icon: 'table', title: 'Collect sales', tool: 'Online shop' }, { icon: 'card', title: 'Collect costs', tool: 'Accounting' }],
      { icon: 'chart', title: 'Build the report', tool: 'Spreadsheet' }, { icon: 'mail', title: 'Send to the team', tool: 'Email' } ] },
    { id: 'support', label: 'Support triage', outcome: 'Simple questions get an answer in minutes. Hard ones reach a person faster.', flow: [
      { icon: 'chat', title: 'Customer asks', tool: 'Help desk' }, { icon: 'scan', title: 'Find the topic', tool: 'AI' },
      [{ icon: 'pen', title: 'Known: draft the answer', tool: 'Help desk' }, { icon: 'person', title: 'New: to the expert', tool: 'Team chat' }],
      { icon: 'check', title: 'Answer approved', tool: 'Help desk' } ] },
    { id: 'social', label: 'Social content', outcome: 'One finished article becomes a week of posts, each approved by you.', flow: [
      { icon: 'file', title: 'Article is published', tool: 'Website' }, { icon: 'pen', title: 'Draft the posts', tool: 'AI' }, { icon: 'person', title: 'You approve', tool: 'Team chat' },
      [{ icon: 'clock', title: 'Schedule the week', tool: 'Social media' }, { icon: 'table', title: 'Log the results', tool: 'Spreadsheet' }] ] },
  ],
}

export const roi = {
  title: 'What is it costing you now?',
  text: 'Pick one repeated task and enter your own numbers.',
  /** Assumptions, shown on the page. */
  workingWeeks: 48,
  automatedShare: 0.8,
  currency: 'USD',
  inputs: {
    tasks: { label: 'Times per week', unit: '', min: 5, max: 500, step: 5, value: 60 },
    minutes: { label: 'Minutes each time', unit: 'min', min: 1, max: 60, step: 1, value: 6 },
    rate: { label: 'Cost of one hour', unit: '$', min: 10, max: 150, step: 5, value: 30 },
  },
  chartTitle: 'Saved over 12 months',
  assumptions: 'Estimate. Assumes {weeks} working weeks a year and that {share}% of the task is automated. The cost of building the workflow is not included.',
  copy: 'Copy the estimate',
  copied: 'Estimate copied',
  copyText: 'We do this task {tasks} times a week, {minutes} minutes each, at ${rate} an hour. Automating {share}% of it would save about {hours} hours and {money} a year (estimate).',
}

export const process = {
  title: 'From first call to handover',
  text: 'Every stage ends with something you can hold on to.',
  steps: [
    { title: 'Audit', text: 'We go through the task as it is done today, step by step.', deliverable: 'A one-page map with the time each step takes' },
    { title: 'Design', text: 'You see the whole workflow drawn out before anything is built.', deliverable: 'A diagram and a fixed scope to approve' },
    { title: 'Build', text: 'The workflow is built in your own accounts, with your tools.', deliverable: 'A working version running on sample data' },
    { title: 'Test', text: 'It runs next to the manual process until the results match.', deliverable: 'A test log with every mismatch explained' },
    { title: 'Handover', text: 'Your team learns to run it, pause it and change it.', deliverable: 'Written guide, recorded walkthrough and access list' },
  ],
}

export const faq = {
  title: 'Fair questions',
  items: [
    { q: 'Is my customers’ data safe?', a: 'The workflow runs in accounts you own, with only the access each step needs. The design stage lists what data is used and where it goes, so you can approve it before anything is connected.' },
    { q: 'What happens when something breaks?', a: 'A failed step stops, keeps the data and alerts a person. It does not guess and carry on. You can then retry it from the step that failed.' },
    { q: 'Which tools does it work with?', a: 'Most tools that offer an integration: email, calendars, spreadsheets, CRMs, accounting, online shops and team chat. The audit checks yours before you commit to a build.' },
    { q: 'What does it cost to run?', a: 'Usually a monthly fee for the automation platform, plus a small amount per AI request if a step uses AI. The design stage gives you a figure based on your volume.' },
    { q: 'Who owns the workflow?', a: 'You do. It lives in your accounts, and the handover includes the guide and full access. Another specialist could take it over.' },
    { q: 'Can a person approve steps first?', a: 'Yes. Any step can wait for a click, such as sending a reply or paying an invoice. Many teams start that way and relax it once they trust the results.' },
  ],
}

export const footer = { note: 'A demonstration project. The company, names and messages shown here are invented.', top: 'Back to top' }
