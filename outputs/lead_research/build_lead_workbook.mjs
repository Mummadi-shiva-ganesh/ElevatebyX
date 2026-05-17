import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputDir = path.resolve("outputs/lead_research");
const outputPath = path.join(outputDir, "business_automation_website_leads.xlsx");

const leads = [
  ["Reliant Global Corp", "Placement / HR / Training consultants", "Bengaluru, Karnataka", "https://www.vcsdata.com/company/reliant-global-corp/25296.html", "VCSData directory", "Website not mentioned", "Mobile and landline listed; HR/placement work is usually lead, candidate, and follow-up heavy.", "Lead capture website, candidate intake form, WhatsApp auto-replies, CRM follow-up board", "8971893893; 080-41245876", "Cold call + WhatsApp", "High", "Strong", "Open with website gap plus candidate/client enquiry automation", "Verify business is still active before pitching", "Yes"],
  ["Firefly Creative Studio Pvt Ltd", "Advertising / Event management / PR", "Hyderabad, Telangana", "https://www.vcsdata.com/company/firefly-creative-studio-pvt-ltd/43214.html", "VCSData directory", "Website not mentioned", "Creative/event businesses need portfolios, enquiry routing, quotation workflows, and campaign intake.", "Portfolio website, event enquiry form, quote automation, lead tracker", "040-23113654", "Cold call", "High", "Strong", "Ask whether event/creative enquiries are coming from calls only and offer a portfolio-led enquiry flow", "Check current brand presence before outreach", "Yes"],
  ["Apollo Management Consultants Pvt. Ltd", "Management / Engineering / Environmental consultants", "Bengaluru, Karnataka", "https://www.vcsdata.com/company/apollo-management-consultants-pvt-ltd/16868.html", "VCSData directory", "Website not mentioned", "Directory says the business aims to expand services and client base; consultants need credibility and inbound forms.", "Credibility website, service pages, consultation booking, lead qualification form", "(80) 41252779", "Cold call", "High", "Strong", "Position the site as trust-building plus automatic enquiry qualification", "Verify exact decision-maker", "Yes"],
  ["5M Consultants", "Placement / HR / Training consultants", "Bengaluru, Karnataka", "https://www.vcsdata.com/company/5m-consultants/19728.html", "VCSData directory", "Website not mentioned", "Directory shows multiple phone numbers and expansion signal; recruitment workflows can be automated.", "Jobs/candidate intake site, WhatsApp routing, Google Sheet/CRM automation, follow-up reminders", "(80) 41210339 / 41210480; 9844138762", "Call + WhatsApp", "High", "Strong", "Offer a candidate form that sends details directly to WhatsApp/Sheets", "Confirm whether they already use job portals heavily", "Yes"],
  ["Sypher Solutions Pvt Ltd", "Management / Engineering / Environmental consultants", "Bengaluru, Karnataka", "https://www.vcsdata.com/company/sypher-solutions-pvt-ltd/17027.html", "VCSData directory", "Website not mentioned", "Consulting services with listed office numbers; directory includes customer base and expansion language.", "Corporate website, service enquiry forms, proposal request workflow, lead follow-up automation", "(80) 42437100 / 41739022", "Cold call", "Medium", "Strong", "Lead with professional credibility and request-a-proposal automation", "Verify service focus from current public profiles", "Yes"],
  ["Data Group Inc", "Placement / HR / Training consultants", "Hyderabad, Telangana", "https://www.vcsdata.com/company/data-group-inc/19687.html", "VCSData directory", "Website not mentioned", "Recruitment/training category with phone contact; manual candidate/client handling likely.", "Landing page, candidate registration form, WhatsApp alerts, CRM pipeline", "(40) 66131748", "Cold call", "Medium", "Strong", "Ask how they collect candidate resumes today; offer form-to-CRM setup", "Check active status", "Yes"],
  ["Assure Consulting Services Pvt Ltd", "Placement / HR / Training consultants", "Bengaluru, Karnataka", "https://www.vcsdata.com/company/assure-consulting-services-pvt-ltd/19800.html", "VCSData directory", "Website not mentioned", "HR/placement workflows create repeatable automation opportunities for candidate and employer enquiries.", "Recruitment website, employer lead form, candidate database intake, WhatsApp follow-up", "(80) 41104078 / 25529204", "Cold call", "Medium", "Strong", "Offer a simple recruitment intake funnel that reduces repeated calls", "Verify contact numbers", "Yes"],
  ["9 to 6 HR Consultants", "Placement / HR / Training consultants", "Bengaluru, Karnataka", "https://www.vcsdata.com/company/9-to-6-hr-consultants/25316.html", "VCSData directory", "Website not mentioned", "HR consulting lead type; directory listing appears phone-first.", "One-page site, candidate intake, employer enquiry form, automated acknowledgements", "080-41289000", "Cold call", "Medium", "Strong", "Ask if they want candidate details organized automatically instead of WhatsApp/calls only", "Verify active status", "Yes"],
  ["Hyper Cube Solutions", "Management / Engineering / Environmental consultants", "Bengaluru, Karnataka", "https://www.vcsdata.com/company/hyper-cube-solutions/16941.html", "VCSData directory", "Website not mentioned", "Consulting firm with public phone and no website listed; credibility site can help inbound discovery.", "Service website, contact form, appointment scheduler, inquiry categorization", "(80) 65307888", "Cold call", "Medium", "Strong", "Offer a low-cost professional site with automated enquiry capture", "Validate current address and services", "Yes"],
  ["I Vintage Solutions Pvt Ltd", "Management / Engineering / Environmental consultants", "Hyderabad, Telangana", "https://www.vcsdata.com/company/i-vintage-solutions-pvt-ltd/16943.html", "VCSData directory", "Website not mentioned", "Consulting category; no site listed in directory, phone-first presence.", "Business website, consultation lead form, service pages, WhatsApp notification automation", "(40) 64585833", "Cold call", "Medium", "Strong", "Position around trust and faster response to consultation enquiries", "Verify business activity", "Yes"],
  ["Apus Software Technologies Pvt Ltd", "Placement / HR / Training consultants", "Hyderabad, Telangana", "https://www.vcsdata.com/company/apus-software-technologies-pvt-ltd/19787.html", "VCSData directory", "Website not mentioned", "Training/placement category is suited to course/candidate forms and automatic follow-up.", "Course/candidate lead page, form automation, WhatsApp templates, CRM tracking", "(40) 23400157", "Cold call", "Medium", "Strong", "Ask whether enquiries are tracked manually; offer automatic lead sheet and WhatsApp response", "Confirm they are still operating", "Yes"],
  ["E V V Cinema", "Advertising / Event management / PR", "Hyderabad, Telangana", "https://www.vcsdata.com/company/e-v-v-cinema/41526.html", "VCSData directory", "Website not mentioned", "Entertainment/media category with expansion language; portfolio and enquiry capture can help.", "Portfolio website, project enquiry form, WhatsApp/email automation, quote request workflow", "040-23548039", "Cold call", "Medium", "Strong", "Offer a portfolio and booking enquiry flow for production/event requests", "Check current operational status", "Yes"],
  ["Engineering & Design Concepts", "Engineering design consultants / industrial services", "Karnataka", "https://www.vcsdata.com/company/engineering-design-concepts/27472.html", "VCSData directory", "Website not mentioned", "Industrial design/services description suggests technical buyers need proof, specs, and enquiry forms.", "Technical services website, product/spec pages, RFQ form, lead notifications", "9845216599; 08041492732", "Call + WhatsApp", "High", "Strong", "Lead with RFQ automation and credibility for industrial buyers", "Verify city/address because directory city is incomplete", "Yes"],
  ["TALETNTS CONSULTANTS", "Industrial / corporate manpower consultants", "Gurgaon / Rewari, Haryana", "https://www.vcsdata.com/company/taletnts-consultants/76304.html", "VCSData directory", "Website not mentioned", "Directory states manpower on placement/contract across fields; strong need for structured employer and candidate intake.", "Recruitment website, candidate application forms, employer requirement forms, WhatsApp automation", "9910167179; 9136318003", "Call + WhatsApp", "High", "Strong", "Offer two funnels: candidate applications and employer manpower requirements", "Confirm spelling and active city before outreach", "Yes"],
  ["MediaGuru Consultants", "Media / entertainment consultants", "Noida, Uttar Pradesh", "https://www.vcsdata.com/company/mediaguru-consultants/17365.html", "VCSData directory", "Website not mentioned", "Media consulting firm with no site listed; likely benefits from portfolio, case studies, and lead capture.", "Portfolio website, service pages, enquiry form, lead follow-up automation", "(120) 2421355 / 2421356", "Cold call", "Medium", "Strong", "Ask if they want a public portfolio and automated project enquiries", "Check for similarly named companies with websites", "Yes"],
  ["Power Engineers & Consultants", "Industrial equipment / power engineering consultants", "Punjab / Chandigarh listing", "https://www.vcsdata.com/company/power-engineers-consultants/31339.html", "VCSData directory", "Website not mentioned", "Industrial products and custom requirements are good fit for RFQ and catalogue automation.", "Product catalogue website, RFQ form, WhatsApp quote alerts, enquiry tracker", "9876362989", "Call + WhatsApp", "High", "Strong", "Offer an RFQ website that captures specs before sales calls", "Verify brand name and location", "Yes"],
  ["SKM Placement & Management Consultants", "Placement / HR / Training consultants", "Ghaziabad, Uttar Pradesh", "https://www.vcsdata.com/company/skm-placement-management-consultants/20184.html", "VCSData directory", "Website not mentioned", "Placement firm with mobile number; candidate and employer enquiry automation is relevant.", "Recruitment website, candidate form, employer enquiry form, WhatsApp lead alerts", "9899068330; (120) 2790820", "Call + WhatsApp", "High", "Strong", "Offer a candidate database intake flow and employer enquiry page", "Verify phone before outreach", "Yes"],
  ["V Derma Clinic", "Skin care / aesthetic clinic", "Hyderabad, Telangana", "https://www.justdial.com/Hyderabad/V-Derma-Clinic-Near-Diamond-Hill-ColonyAbove-Skoda-Showroom-Bagath-Singh-Nagar-Phase-2/040PXX40-XX40-230315122746-E5X6_BZDET", "Justdial", "No official website visible in search result; listing has Book Appointment and WhatsApp", "51 ratings, appointment flow, WhatsApp, and specialized skin/hair services indicate active lead volume.", "Clinic website, online appointment booking, treatment enquiry form, WhatsApp auto-replies", "Show Number on Justdial", "Justdial enquiry + WhatsApp if available", "High", "Medium", "Lead with missed appointment/leads due to directory-only presence", "Confirm whether an official website exists before pitching", "Maybe"],
  ["Aadhya Ayurvedic Wellness Center", "Ayurvedic clinic / wellness center", "Bengaluru, Karnataka", "https://www.justdial.com/Bangalore/Aadhya-Ayurvedic-Wellness-Center-Opposite-To-Sundeep-Jewellers-Rajajinagar/080PXX80-XX80-220922211622-T9R2_BZDET", "Justdial", "No official website visible in search result; listing has Book Appointment and WhatsApp", "4.9 rating, 5 years in healthcare, appointment flow and WhatsApp suggest active enquiries.", "Wellness website, booking calendar, treatment packages page, WhatsApp reminders", "Show Number on Justdial", "Justdial enquiry + WhatsApp if available", "High", "Medium", "Offer appointment automation and reminder flow", "Verify website status through Google before outreach", "Maybe"],
  ["Bright Clinic For Skin Hair And Lasers", "Skin / hair / laser clinic", "Hyderabad, Telangana", "https://www.justdial.com/Hyderabad/Bright-Clinic-For-Skin-Hair-And-Lasers-Near-Narsingi-Beside-Santhosh-Dhaba-Puppalaguda/040PXX40-XX40-221230194417-G5Z2_BZDET", "Justdial", "No official website visible in search result", "Aesthetic clinic with specialized laser services; appointments and treatment enquiries are automation-friendly.", "Clinic website, appointment funnel, treatment FAQ, WhatsApp reminders, lead source tracking", "Show Number on Justdial", "Justdial enquiry", "Medium", "Medium", "Pitch a treatment-led landing page plus automated booking follow-ups", "Confirm if they already have a clinic website", "Maybe"]
];

const headers = [
  "Business",
  "Category",
  "Location",
  "Source URL",
  "Source",
  "Website signal",
  "Growth / automation signal",
  "Recommended offer",
  "Public contact",
  "Best outreach channel",
  "Priority",
  "No-website confidence",
  "Pitch angle",
  "Verification note",
  "Good fit?"
];

const approachRows = [
  ["Step", "Action", "Goal", "Practical detail"],
  [1, "Verify first", "Avoid wasting time and avoid wrong claims", "Google the business name + city. If a live official website exists, move them to a lower-priority nurture list."],
  [2, "Start with the pain, not the website", "Make the outreach relevant", "Mention a concrete workflow: enquiries, appointments, candidate intake, RFQ, quotes, reminders, or follow-up."],
  [3, "Use WhatsApp/call first for India leads", "Get a fast response", "Keep the message short. Ask for permission to send a 1-page idea, then send a mockup/offer."],
  [4, "Offer a small first package", "Lower buying friction", "Pitch a 5-7 day website + one automation, not a full transformation project."],
  [5, "Show ROI in simple terms", "Make value obvious", "Examples: fewer missed calls, faster quote response, more trust on Google, automatic lead list."],
  [6, "Follow up twice", "Recover non-replies", "Follow up after 2 business days and 7 business days. Stop if they decline."],
  [7, "Track status", "Improve conversion", "Use columns: contacted date, response, decision maker, next follow-up, objection, quoted amount."]
];

const scriptsRows = [
  ["Use case", "Message / script"],
  ["WhatsApp - website gap", "Hi, I found your business listing while researching local businesses that rely on calls/WhatsApp. I noticed there may not be an official website listed. I build simple websites that capture enquiries directly into WhatsApp/Sheets. Would it be useful if I shared a quick 1-page idea for your business?"],
  ["WhatsApp - clinic", "Hi, I saw your clinic listing and appointment option. I help clinics set up a simple website with treatment pages, booking requests, WhatsApp auto-replies, and reminder messages. This can reduce missed enquiries. Can I send a short example?"],
  ["WhatsApp - HR/placement", "Hi, I saw your HR/placement consulting listing. I help placement firms collect candidate details and employer requirements through forms that automatically update a lead sheet and notify WhatsApp. Are you currently managing enquiries manually?"],
  ["Call opener", "I help small businesses that depend on Justdial/phone calls get a professional website plus basic automation, so every enquiry is captured and followed up. I noticed your listing may not show an official website. Who handles new enquiries or marketing?"],
  ["Follow-up 1", "Just checking if a simple website + WhatsApp lead automation would be useful. I can keep it small: homepage, services, contact form, WhatsApp button, and enquiry tracker."],
  ["Follow-up 2", "I will close the loop here. If you ever want a low-cost website and automatic enquiry capture for your business, I can share examples and pricing."]
];

const scoringRows = [
  ["Field", "Meaning"],
  ["Priority: High", "Best prospects: no website signal plus obvious automation use case and public contact/channel."],
  ["Priority: Medium", "Useful prospects, but business activity or current website status needs more checking."],
  ["No-website confidence: Strong", "Source explicitly says website not mentioned."],
  ["No-website confidence: Medium", "Search result/listing did not show an official website, but this must be verified before outreach."],
  ["Good fit: Yes", "Likely fit for website + automation based on category and public signals."],
  ["Good fit: Maybe", "Worth testing after website verification and contact confirmation."]
];

const summaryRows = [
  ["Metric", "Value"],
  ["Total leads", "=COUNTA(Leads!A2:A100)"],
  ["High priority", '=COUNTIF(Leads!K2:K100,"High")'],
  ["Medium priority", '=COUNTIF(Leads!K2:K100,"Medium")'],
  ["Strong no-website signal", '=COUNTIF(Leads!L2:L100,"Strong")'],
  ["Medium no-website signal", '=COUNTIF(Leads!L2:L100,"Medium")'],
  ["Recommended first niche", "HR/placement consultants and clinics: clear enquiry workflows and fast automation ROI"],
  ["Research date", "2026-05-07"],
  ["Important note", "Verify current website/activity before outreach; directory data can be stale."]
];

function colLetter(n) {
  let s = "";
  while (n > 0) {
    const m = (n - 1) % 26;
    s = String.fromCharCode(65 + m) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function writeSheet(workbook, name, rows, widths = []) {
  const sheet = workbook.worksheets.add(name);
  sheet.showGridLines = false;
  const range = sheet.getRange(`A1:${colLetter(rows[0].length)}${rows.length}`);
  range.values = rows;
  sheet.getRange(`A1:${colLetter(rows[0].length)}1`).format = {
    fill: "#1F4E78",
    font: { bold: true, color: "#FFFFFF" },
    wrapText: true
  };
  range.format = { wrapText: true, verticalAlignment: "top" };
  sheet.freezePanes.freezeRows(1);
  widths.forEach((width, idx) => {
    sheet.getRange(`${colLetter(idx + 1)}:${colLetter(idx + 1)}`).format.columnWidthPx = width;
  });
  return sheet;
}

await fs.mkdir(outputDir, { recursive: true });

const workbook = Workbook.create();

const summary = writeSheet(workbook, "Summary", summaryRows, [230, 720]);
summary.getRange("A1:B1").format.fill = "#0B3D2E";
summary.getRange("B2:B6").format.numberFormat = "0";
summary.getRange("B9").format = { fill: "#FFF2CC", wrapText: true };

const leadsSheet = writeSheet(workbook, "Leads", [headers, ...leads], [220, 210, 170, 350, 110, 190, 360, 360, 180, 160, 95, 145, 330, 260, 90]);
leadsSheet.freezePanes.freezeRows(1);
leadsSheet.freezePanes.freezeColumns(1);
leadsSheet.getRange("K2:K21").format = { fill: "#E2F0D9", font: { bold: true }, wrapText: true };
leadsSheet.getRange("L2:L21").format = { fill: "#E2F0D9", font: { bold: true }, wrapText: true };

const approach = writeSheet(workbook, "Approach Plan", approachRows, [70, 210, 240, 560]);

const scripts = writeSheet(workbook, "Scripts", scriptsRows, [210, 820]);

const scoring = writeSheet(workbook, "Scoring Legend", scoringRows, [260, 720]);

const errors = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 100 },
  summary: "formula error scan"
});
console.log(errors.ndjson);

for (const sheetName of ["Summary", "Leads", "Approach Plan", "Scripts", "Scoring Legend"]) {
  const preview = await workbook.render({ sheetName, autoCrop: "all", scale: 1, format: "png" });
  await fs.writeFile(path.join(outputDir, `${sheetName.replaceAll(" ", "_").toLowerCase()}_preview.png`), new Uint8Array(await preview.arrayBuffer()));
}

const xlsx = await SpreadsheetFile.exportXlsx(workbook);
await xlsx.save(outputPath);
console.log(outputPath);
