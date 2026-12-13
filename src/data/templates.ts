export type TemplateField = { label: string; hint: string; required?: boolean };

export type Template = {
  slug: string;
  name: string;
  /** Without the " | FeedSolve" suffix. */
  title: string;
  description: string;
  h1: string;
  question: string;
  answer: string;
  /** One illustrative value per field, in field order. */
  example: string[];
  intro: string;
  fields: TemplateField[];
  tips: string[];
  faqs: { q: string; a: string }[];
  product: { href: string; label: string };
  guide?: { href: string; label: string };
};

const f = (label: string, hint: string, required = false): TemplateField => ({ label, hint, required });

export const templates: Template[] = [
  {
    slug: "suggestion-box",
    name: "Suggestion box form",
    title: "Suggestion Box Template: Online Form Fields",
    description: "A suggestion box form template with the fields to ask, an anonymous option and a CSV download for tracking every idea through to a decision.",
    h1: "Online suggestion box template",
    question: "What is a suggestion box template?",
    answer: "A suggestion box template is a ready-made form for collecting ideas from employees or customers. It asks for a category, the suggestion and the expected benefit, keeps name and contact details optional, and gives your team a consistent way to review and answer each idea.",
    example: ["Workplace", "Add a second kettle to the break room", "Shorter queue at tea time", "(blank)", "(blank)"],
    intro: "Use this template as an online suggestion box or an employee suggestion form. It keeps the form short and adds the columns most suggestion boxes miss: who owns each idea and what was decided.",
    fields: [
      f("Category", "Product, service, workplace, safety or other", true),
      f("Your suggestion", "One idea per submission", true),
      f("What would it improve?", "Time, cost, comfort, quality or safety"),
      f("Name", "Leave blank to stay anonymous"),
      f("Contact details", "Only if you want a reply by email"),
    ],
    tips: [
      "Make name and contact optional, or people hold back.",
      "Say when suggestions are reviewed, such as every second Friday.",
      "Reply to every idea, including the ones you decline, and give the reason.",
    ],
    faqs: [
      { q: "What should a suggestion box form include?", a: "A category, the suggestion itself and the benefit the person expects. Name and contact details should be optional." },
      { q: "Should a suggestion box be anonymous?", a: "Offer the choice. Anonymity helps people raise awkward points, while a name lets you ask a follow-up question." },
      { q: "Can I use this as an employee suggestion form?", a: "Yes. Keep the name field optional and add categories that match your workplace, such as safety, process and facilities." },
      { q: "How do you set up an online suggestion box?", a: "Create a form with these fields, share it as a link or QR code, and name the person who reviews new ideas and on which day." },
    ],
    product: { href: "/digital-suggestion-box-software/", label: "Digital suggestion box software" },
  },
  {
    slug: "customer-complaint-form",
    name: "Customer complaint form",
    title: "Customer Complaint Form Template (Free CSV)",
    description: "A customer complaint form template covering what happened, when, and the outcome the customer wants, with a CSV download for your records.",
    h1: "Customer complaint form template",
    question: "What is a customer complaint form?",
    answer: "A customer complaint form is a short document or online form that records a customer's problem in a consistent way. It captures the date, what happened, the outcome the customer wants and how to reply, so staff can act without asking the same questions again.",
    example: ["12 March", "High Street branch", "INV-1042", "Item arrived with a cracked lid", "Replacement", "A. Perera", "name@example.com"],
    intro: "A complaint form should capture enough to act on without making an unhappy customer work hard. These fields cover the facts, the fix they expect and how to reach them.",
    fields: [
      f("Date of the problem", "When it happened", true),
      f("Branch or location", "Where it happened"),
      f("Order or invoice number", "Helps your team find the record"),
      f("What happened", "A short description in the customer's own words", true),
      f("What outcome do you want?", "Refund, replacement, repair, apology or other"),
      f("Name", "Who to reply to"),
      f("Email or phone", "How to reply"),
    ],
    tips: [
      "Ask for the outcome the customer wants. It shortens the back and forth.",
      "Confirm receipt at once and give a reference number.",
      "Name one person as owner of each complaint.",
    ],
    faqs: [
      { q: "What should a customer complaint form contain?", a: "The date, location, a description of the problem, the outcome wanted and contact details for the reply." },
      { q: "How quickly should you answer a complaint?", a: "Acknowledge it the same working day if you can, and tell the customer when to expect the next update." },
      { q: "Should a complaint form be online or on paper?", a: "Online forms arrive at once, stay legible and can give the customer a reference number. Keep a paper copy for people without a phone." },
      { q: "Do customers need an account to complain?", a: "They should not. A login step stops many people from reporting a problem." },
    ],
    product: { href: "/customer-complaint-software/", label: "Customer complaint software" },
  },
  {
    slug: "complaint-log",
    name: "Complaint log",
    title: "Complaint Log Template for Excel (CSV)",
    description: "A complaint log template with reference, owner, status and resolution date columns. Download the CSV and open it in Excel or Google Sheets.",
    h1: "Complaint log and register template",
    question: "What goes in a complaint register?",
    answer: "A complaint register needs one row per complaint with a reference number, date received, who raised it, the channel, a description, an owner, a status, the action taken and the date resolved. Those columns show what is still open and how long fixes take.",
    example: ["C-001", "12 March", "Customer", "Phone", "Late delivery", "Dispatch lead", "Resolved", "Route changed", "14 March"],
    intro: "A complaint log, also called a complaint register, is the single list of every complaint and where it stands. Download the CSV, open it in your spreadsheet and add one row per complaint.",
    fields: [
      f("Reference number", "A unique ID for each complaint", true),
      f("Date received", "When it reached you", true),
      f("Received from", "Customer, supplier, tenant or staff member"),
      f("Channel", "Phone, email, WhatsApp, in person or form"),
      f("Description", "What went wrong", true),
      f("Owner", "The person responsible for fixing it", true),
      f("Status", "Received, In Review, In Progress, Resolved or Closed", true),
      f("Action taken", "What was done"),
      f("Date resolved", "Used to work out resolution time"),
    ],
    tips: [
      "Log complaints from every channel, including verbal ones.",
      "Review open rows weekly, oldest first.",
      "Track resolution rate: resolved complaints divided by all complaints.",
    ],
    faqs: [
      { q: "What is a complaint log?", a: "A record of every complaint with its date, owner, status and outcome, so nothing is forgotten and patterns are visible." },
      { q: "When is a spreadsheet no longer enough?", a: "When several people edit it, complainants ask for updates, or rows sit open without anyone noticing." },
      { q: "How do I use this complaint log in Excel or Google Sheets?", a: "Download the CSV and open it in Excel, or import it into Google Sheets. The first row holds the column headings." },
      { q: "How is resolution rate calculated?", a: "Divide resolved complaints by total complaints and multiply by 100. For example, 45 resolved out of 50 is 90%." },
    ],
    guide: { href: "/blog/complaint-management-software-smb/", label: "Compare complaint software for small businesses" },
    product: { href: "/complaint-management-software/", label: "Complaint management software" },
  },
  {
    slug: "anonymous-complaint-form",
    name: "Anonymous complaint form",
    title: "Anonymous Complaint Form Template",
    description: "An anonymous complaint form template that gathers useful detail without asking for identity, with advice on replying to anonymous reports.",
    h1: "Anonymous complaint form template",
    question: "What is an anonymous complaint form?",
    answer: "An anonymous complaint form lets someone report a problem without giving a name, email or staff number. It asks only for the facts: what happened, where, when and what would fix it. A tracking code lets the sender read your reply while staying unnamed.",
    example: ["Facilities", "The fire exit is blocked by stock", "Warehouse B", "This week", "Often", "Mark a clear zone"],
    intro: "This form asks for the facts and leaves identity out. Use it for everyday service or workplace problems where people may not want to give a name.",
    fields: [
      f("Category", "Service, facilities, product, conduct or other", true),
      f("What happened", "Facts, without details that identify you", true),
      f("Where", "Site, team or area"),
      f("When", "A date or rough time"),
      f("Has it happened before?", "Once, sometimes or often"),
      f("What would fix it?", "Your suggested remedy"),
    ],
    tips: [
      "Do not collect names, email addresses or staff numbers.",
      "Give a tracking code so the person can read your reply without identifying themselves.",
      "Tell people not to include personal details about themselves.",
    ],
    faqs: [
      { q: "How can you reply to an anonymous complaint?", a: "Give each submission a code. The sender checks the code to see the status and your public reply." },
      { q: "Is a paper form anonymous enough?", a: "Not always. Handwriting can identify people, and a paper form gives them no way to see what happened next." },
      { q: "Is anonymous the same as confidential?", a: "No. Anonymous means nobody is asked who sent it. Confidential means the sender is known to a few people who do not share the name." },
      { q: "Can an anonymous complaint be investigated?", a: "Often, yes, if the form collects a place, a time and clear facts. You can ask follow-up questions in the public reply." },
    ],
    product: { href: "/feedback-tracking-code/", label: "How tracking codes work" },
  },
  {
    slug: "supplier-complaint-form",
    name: "Supplier complaint form",
    title: "Supplier and Vendor Complaint Form Template",
    description: "A supplier complaint form template for quality, delivery and billing problems, with batch, quantity and requested action fields. CSV included.",
    h1: "Supplier complaint form template",
    question: "What is a supplier complaint form?",
    answer: "A supplier complaint form, also called a vendor complaint form, records a problem with goods or services from a supplier. It names the order, item, batch and quantity affected, describes the fault and states the action you want, with a date for the reply.",
    example: ["Acme Packaging", "PO-2291", "Cartons, batch 18", "400 units", "Damage", "Corners crushed on arrival", "Credit", "20 March"],
    intro: "Also called a vendor complaint form, it records a supplier problem once, with the details they need to act: what arrived, what was wrong and what you expect them to do.",
    fields: [
      f("Supplier name", "Company you are raising it with", true),
      f("Purchase order or delivery note", "Ties the problem to a shipment", true),
      f("Item and batch number", "What is affected"),
      f("Quantity affected", "Units, weight or percentage"),
      f("Problem type", "Quality, late delivery, short shipment, damage or billing", true),
      f("Description and photos", "What your team found", true),
      f("Requested action", "Replace, credit, rework or explain"),
      f("Reply needed by", "A clear date"),
    ],
    tips: [
      "Raise it the day the problem is found, while the evidence is fresh.",
      "Send one record per shipment so nothing gets mixed up.",
      "Review repeat problems by supplier every month.",
    ],
    faqs: [
      { q: "What is a supplier complaint form used for?", a: "To tell a supplier exactly what went wrong with goods or services and to track their response." },
      { q: "Who should fill it in?", a: "Whoever finds the problem, usually receiving, production or quality staff. Purchasing can then follow up." },
      { q: "What is the difference between a supplier complaint form and a log?", a: "The form records one problem in detail. The log lists all problems on one sheet so you can see repeats and open items." },
      { q: "What evidence should you attach?", a: "Photos, the delivery note, the batch number and any inspection results." },
    ],
    guide: { href: "/blog/supplier-feedback-tool-manufacturers/", label: "Guide: supplier feedback tools for manufacturers" },
    product: { href: "/manufacturing/supplier-feedback/", label: "Supplier feedback for manufacturers" },
  },
  {
    slug: "restaurant-feedback-form",
    name: "Restaurant feedback form",
    title: "Restaurant Feedback Form Template",
    description: "A short restaurant feedback form template for table QR codes, covering food, service and cleanliness, so problems are fixed before guests leave.",
    h1: "Restaurant feedback form template",
    question: "What should a restaurant feedback form ask?",
    answer: "A restaurant feedback form should ask what the comment is about, what happened, and optionally the table number and contact details. Three to five fields are enough for a guest to finish on a phone, and the table number lets staff respond before the guest leaves.",
    example: ["7", "Wait time", "Main course took 40 minutes", "Yes", "(blank)"],
    intro: "Guests will not fill in a long form at the table. This one takes under a minute and tells your floor manager what to fix.",
    fields: [
      f("Table number", "So staff can respond while the guest is there"),
      f("What is this about?", "Food, service, cleanliness, wait time or bill", true),
      f("Tell us what happened", "A sentence or two", true),
      f("Would you like someone to come over?", "Yes or no"),
      f("Name and phone", "Optional, for a follow-up"),
    ],
    tips: [
      "Print the QR code on table tents and receipts.",
      "Choose who checks new submissions during each shift.",
      "Look for repeats by dish, shift and day.",
    ],
    faqs: [
      { q: "How long should a restaurant feedback form be?", a: "Three to five fields. Only the topic and the description need to be required." },
      { q: "Where should guests find the form?", a: "On the table, on the receipt and near the exit, through one QR code each." },
      { q: "How do restaurants collect feedback by QR code?", a: "Print a code that opens the form and place it on tables and receipts. Guests scan it with their phone camera." },
      { q: "Should the form be anonymous?", a: "Let guests choose. Ask for contact details only as an option." },
    ],
    product: { href: "/restaurants/qr-feedback/", label: "QR feedback for restaurants" },
  },
  {
    slug: "tenant-maintenance-request-form",
    name: "Tenant maintenance request form",
    title: "Maintenance Request Form Template",
    description: "A tenant maintenance request form template with unit, urgency and access permission fields, plus a CSV download for tracking repairs.",
    h1: "Tenant maintenance request form template",
    question: "What is a tenant maintenance request form?",
    answer: "A tenant maintenance request form is the record a tenant sends to report a repair. It states the unit, the fault, how urgent it is, how to reach the tenant and whether staff may enter, so a landlord or property manager can schedule the work.",
    example: ["Block A, unit 12", "R. Silva", "name@example.com", "Plumbing", "Kitchen tap leaking since Monday", "Urgent", "Yes", "Weekday mornings"],
    intro: "Give tenants one place to report repairs. These fields tell you what is broken, how urgent it is and when you can get in.",
    fields: [
      f("Property and unit", "Where the repair is needed", true),
      f("Tenant name", "Who is reporting", true),
      f("Phone or email", "For arranging access", true),
      f("Type of problem", "Plumbing, electrical, appliance, structure, pests or other", true),
      f("Description and photos", "What is wrong and since when", true),
      f("Urgency", "Emergency, urgent or routine", true),
      f("Permission to enter", "Yes, no, or only when I am home"),
      f("Preferred times", "Days and hours that suit"),
    ],
    tips: [
      "Give a phone number for gas leaks, flooding and other emergencies. A form is too slow.",
      "Confirm each request and say when someone will attend.",
      "Keep the history for every unit to spot recurring faults.",
    ],
    faqs: [
      { q: "What should a maintenance request form include?", a: "Unit, contact details, type and description of the problem, urgency and permission to enter." },
      { q: "Should tenants be able to check progress?", a: "Yes. A visible status cuts follow-up calls and shows the request was not lost." },
      { q: "What counts as an emergency repair?", a: "Gas leaks, major water leaks, exposed wiring and loss of security are common examples. Check your lease and local rules." },
      { q: "How long should landlords keep maintenance records?", a: "Rules differ by country, so check yours. Keeping the full history per unit helps with disputes and recurring faults." },
    ],
    product: { href: "/real-estate/tenant-feedback/", label: "Tenant feedback for property managers" },
  },
  {
    slug: "delivery-feedback-form",
    name: "Delivery feedback form",
    title: "Delivery Feedback Form Template",
    description: "A delivery feedback form template for late, damaged or missing orders, ready to share by QR code on parcels and delivery notes.",
    h1: "Delivery feedback form template",
    question: "What is a delivery feedback form?",
    answer: "A delivery feedback form collects a recipient's report about a late, damaged, incomplete or misdirected order. It asks for the order number, the type of problem and a short description, so the report can be matched to the shipment and passed to the right team.",
    example: ["TRK-55810", "Damaged", "Box was wet and torn", "photo.jpg", "(blank)"],
    intro: "Ask at the moment of delivery, while details are fresh. This form sorts problems by type so they reach the right team.",
    fields: [
      f("Order or tracking number", "Finds the shipment", true),
      f("What is this about?", "Late, damaged, missing items, wrong address or driver conduct", true),
      f("Description", "What you received and what you expected", true),
      f("Photo", "Useful for damage"),
      f("Contact details", "Optional, for a reply"),
    ],
    tips: [
      "Put the QR code on the parcel label or delivery note.",
      "Send damage reports to the warehouse and lateness to dispatch.",
      "Compare problem types by route each week.",
    ],
    faqs: [
      { q: "What should a delivery feedback form ask?", a: "The order number, the type of problem, a short description and optional contact details." },
      { q: "When should you ask for delivery feedback?", a: "At handover. A QR code on the parcel lets the recipient respond straight away." },
      { q: "How do you collect delivery feedback without an app?", a: "Put a QR code on the parcel or delivery note that opens a web form in the recipient's browser." },
      { q: "What should you do with repeated complaints about one route?", a: "Compare the dates, drivers and problem types, then fix the shared cause." },
    ],
    product: { href: "/logistics/delivery-feedback/", label: "Delivery feedback software" },
  },
  {
    slug: "restroom-feedback-form",
    name: "Restroom feedback form",
    title: "Restroom and Washroom Feedback Form Template",
    description: "A washroom and restroom feedback form template for QR code posters, so supplies, cleaning and faults reach your facilities team quickly.",
    h1: "Restroom feedback form template",
    question: "What is a restroom feedback form?",
    answer: "A restroom or washroom feedback form is a very short form, usually opened from a QR poster, for reporting cleanliness, missing supplies or broken fittings. It records the location and the problem so cleaning or facilities staff know where to go.",
    example: ["Level 2, east", "Soap", "Dispenser by the door is empty"],
    intro: "A poster with a QR code turns a complaint at the exit into a task for your cleaning team. Keep it to a few taps.",
    fields: [
      f("Location", "Floor and room, one QR code per restroom", true),
      f("What needs attention?", "Cleanliness, soap, paper, water, smell or broken fitting", true),
      f("Details", "Anything else the cleaner should know"),
    ],
    tips: [
      "Use a separate QR code for each restroom so the location is known.",
      "Do not ask for names.",
      "Put the poster where people wash their hands.",
    ],
    faqs: [
      { q: "What should a washroom feedback form include?", a: "The location and the type of problem. An optional comment is enough beyond that." },
      { q: "How often should reports be checked?", a: "Choose a response time per site and make one person responsible during each shift." },
      { q: "Where should a washroom QR poster go?", a: "Near the sinks or beside the exit, at eye level, with one code per room." },
      { q: "Do users need to give their name?", a: "No. The location and problem are enough to act on." },
    ],
    product: { href: "/qr-code-feedback/", label: "QR code feedback system" },
  },
];

/** Bump only when the template text actually changes. */
export const TEMPLATES_UPDATED = "2026-12-13";

export const templatePath = (slug: string) => `/templates/${slug}/`;

export const templateCsv = (t: Template) =>
  "data:text/csv;charset=utf-8," +
  encodeURIComponent("﻿" + t.fields.map((x) => `"${x.label.replace(/"/g, '""')}"`).join(",") + "\r\n");
