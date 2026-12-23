// CSA procedures. Each step is: who | what to do | when (optional).
// review: 1 puts a procedure in the "In review" section. Replace it with main: 1 to add the procedure to its department's main list.
// approved: 1 marks it Approved.
const ROLES = {
 "PO": "Program Office",
 "BO": "Business Office",
 "PR": "Principals",
 "CA": "CAILs",
 "CU": "Curriculum Department",
 "AE": "Assessment & Evaluation",
 "IL": "School ILTs",
 "TS": "Title I schools",
 "PS": "Private schools",
 "MV": "McKinney-Vento Liaison",
 "SF": "State & Federal Funds staff",
 "FA": "Facilities staff",
 "HR": "Human Resources",
 "FE": "FACE",
 "SD": "Student Data Services",
 "LD": "Process lead",
 "ME": "MDE",
 "ST": "Families & staff",
 "XX": "Owner not named",
 "SP": "Summer Project Specialist",
 "CT": "Summer Core Team",
 "OE": "Extended Learning",
 "SL": "SEL Department",
 "DT": "District Implementation Team",
 "BH": "Behavioral Health",
 "CS": "Community & Student Services",
 "AU": "Enrollment audit team",
 "EP": "English Learner program",
 "MI": "MIS",
 "CO": "Counselors",
 "SEC": "School secretaries",
 "TE": "Teachers",
 "DN": "Dean Transportation",
 "TL": "PBIS+/SEL Team Lead",
 "TT": "PBIS+/SEL Team",
 "AT": "Advanced Tiers Lead",
 "IN": "Intervention Coordinator",
 "FC": "Intervention Facilitator",
 "SG": "School leadership team",
 "ANY": "Any staff member",
 "BT": "BTAM team",
 "AD": "School administrator",
 "MH": "Mental health professional",
 "HO": "Hearing officer",
 "FAM": "Family",
 "TH": "Theme Selection Team",
 "RQ": "Person making the request",
 "LDR": "District leadership",
 "DSI": "Deputy Superintendent",
 "MHT": "Mental Health Support Team",
 "MS": "School scheduling team",
 "BS": "Base school",
 "SCP": "Southeast Career Pathways",
 "SS2": "School staff",
 "VN": "Vendor",
 "LG": "Legal",
 "XD": "Executive Director of CSA",
 "SU": "Superintendent",
 "SC": "Site coordinators",
 "DP": "Responsible department",
 "WB": "Work-based learning coordinator",
 "RG": "Registrar",
 "CV": "School to College Advisor",
 "GL": "Grand Rapids Learning Center",
 "TC": "Test coordinators",
 "TA": "Test administrators",
 "CM": "Communications",
 "PAL": "PALs",
 "EVL": "Event lead",
 "EMP": "Employee",
 "SUP": "Supervisor",
 "FT": "Facilities & Transition Team (FATT)"
};

// The three priority procedures for each department: [name shown, procedure id]
const GOAL = [
 [
  "Assessment & Evaluation",
  [
   "Data Analysis Request",
   "AE-1"
  ],
  [
   "Program Evaluation Request",
   "AE-2"
  ],
  [
   "Assessment/Data Reporting",
   "AE-4"
  ]
 ],
 [
  "Behavioral Health",
  [
   "Referral & Triage",
   "BH-5"
  ],
  [
   "Urgent Behavioral Health Concern",
   "BH-6"
  ],
  [
   "Suicide Risk / Prevention Response",
   "BH-1"
  ]
 ],
 [
  "Community & Student Services",
  [
   "Enrollment Process",
   "CSS-1"
  ],
  [
   "Section 6 Releases",
   "CSS-2"
  ],
  [
   "Hearing Process",
   "CSS-5"
  ]
 ],
 [
  "Counseling",
  [
   "Counseling Support Referral",
   "CO-3"
  ],
  [
   "Master Scheduling Process",
   "CO-1"
  ],
  [
   "Counseling Support Coordination",
   "CO-5"
  ]
 ],
 [
  "Extended Learning",
  [
   "Program Proposal",
   "OE-1"
  ],
  [
   "Program Launch Readiness",
   "OE-2"
  ],
  [
   "Program Monitoring",
   "OE-3"
  ]
 ],
 [
  "Family & Community Engagement",
  [
   "Power Parent Monthly Updates",
   "FC-1"
  ],
  [
   "Family Event Planning",
   "FC-5"
  ],
  [
   "Family Feedback to Action",
   "FC-3"
  ]
 ],
 [
  "Social Emotional Learning",
  [
   "SEL Support Request",
   "SEL-5"
  ],
  [
   "SEL / MTSS Alignment",
   "SEL-6"
  ],
  [
   "School SEL Support Planning",
   "SEL-7"
  ]
 ],
 [
  "State & Federal Programs",
  [
   "Grant Expenditure Allowability Review",
   "SF-2"
  ],
  [
   "Title I Annual Meeting",
   "SF-1"
  ],
  [
   "Grant-Funded Time & Activity Documentation",
   "SF-3"
  ]
 ],
 [
  "Summer School",
  [
   "Annual Planning Cycle",
   "SS-1"
  ],
  [
   "Site Launch Readiness",
   "SS-11"
  ],
  [
   "Summer Program Monitoring",
   "SS-12"
  ]
 ]
];

const P = [
{
  id: "D.2.1.1",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Plan, fund and monitor Title I in schools",
  why: "A consistent, documented way to monitor Title I, Part A so activities match approved plans and budgets and are reviewed through the year.",
  s: `XX|Initiate application…
BO+PO|Meet to determine district set-asides, in collaboration with MDE.
BO|Calculate estimated school allocations (90% hold harmless of last year) and complete the preliminary TISS.
SD|Send the Business Office the free and reduced lunch population from the fall student count.|fa
BO|Serve the schools with the highest poverty rate first, following Rank and Serve.
PR|Receive the preliminary budget packet, including the projected Title I allocation.
PR+CA|Identify school needs from data through Semester 1 and set a preliminary Title I spending plan.|wi
BO+PR|Hold school budget meetings in late winter. Principals bring their preliminary spending plan for approval.|wi
ME|Release Title I allocations and open the consolidated application in Nexsys.|sp
BO+PO|Enter information in Nexsys and submit the consolidated application by June 30.|sp
PO|Support schools through the continuous improvement process.
PO|Monitor Title I expenditures on an ongoing basis.
PO+CA|Review data each quarter to check progress and confirm spending lines up.|qu
IL|Meet monthly to review progress on continuous improvement.|mo
IL|Adjust programming priorities and resources as needed.
BO|Complete the Final Expenditure Report in Nexsys.`,
  review: 1
},
{
  id: "D.2.1.2",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Help schools build an allowable Title I budget",
  why: "How schools get support understanding which expenses are allowable under Title I, Part A.",
  s: `PR|Receive the preliminary budget packet, including the projected Title I allocation.
PR|Use the Comprehensive Needs Assessment (CNA) to decide the best use of Title I funds.
CA+PR|Meet to check that staff, spending and activities line up with the CNA and the law. Work with Human Resources on staffing changes.
PR|Send the preliminary spending plan to the Program Office and Business Office.
BO|Build the school budget packet for the school budget meeting.
PR+BO+PO+HR|Meet, with Fine Arts & PE and Special Education, to finalize next year’s school budget.
BO|Compile all proposed Title I staff and expenses, confirm compliance, and send them to Human Resources and the Program Office.
PO|Seek MDE pre-approval and Human Resources approval for new positions and other requests.
PO|Enter proposed Title I expenses in Nexsys and make sure the application balances.
PO|Submit the consolidated application by the MDE deadline, typically June 30.|sp
PO|Wait for MDE approval or requests for changes.
PO+BO|Work through changes with principals and resubmit to MDE.
PO|Tell principals which staff and expenses were approved.
PO|Repeat the process for any carryover.
PO|Route every Title I expense through the Program Office for compliance.
PO+PR|Monitor Title I expenses daily.
PO+PR|Review Title I expenses and program progress each quarter.|qu
PO|Evaluate Title I programs each year: continue, change or end them.|yr`,
  review: 1
},
{
  id: "D.2.1.3",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Give schools and families a voice in Title I decisions",
  why: "How each Title I building gathers input, including from parents, and uses it to design its Title I program.",
  s: `TS|Hold the annual Title I meeting for families by October 15. Explain the program and ask for input.|fa
TS|Gather feedback on the school-parent compact at Title nights.
TS|Use that feedback to update the compact and family engagement plan.
TS|Save agendas, sign-in sheets and notes in the shared written processes folder.`,
  review: 1
},
{
  id: "D.2.1.5",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Write the family engagement policy with parents",
  why: "How GRPS writes its district Parent and Family Engagement policy with parents, and how Title I buildings carry it out.",
  s: `XX|Invite parents from each Title I building to help write the district policy.
XX|Draft the policy together with those parents, using the Section 1116 requirements.
XX|Take the policy to the Board of Education for approval.
XX|Share the approved policy with families in Power Parent Magazine.
XX|Review the policy with parents each year and update it as needed.|yr
TS|Hold the annual Title I meeting: explain the program, review the plan and compact, gather input.|fa
TS|Review the school-parent compact with families at Title nights.
XX|Share Title I information with families every month in Power Parent Magazine.|mo
PO|Hold Parent University every month on topics families ask about.|mo
TS|Ask about interpreters and accommodations at registration and arrange them before the event.
TS|Use a sign-in sheet at every family event. Save agendas, notes and sign-in sheets.`,
  review: 1
},
{
  id: "D.2.1.6",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Include families in district-level decisions",
  why: "How parents and other stakeholders are included in district-level Title I decisions.",
  s: `PO|When the district asks for input on district-wide decisions, save records of parent and family participation.
PO|Save agendas, notes and sign-in sheets in the shared written processes folder.`,
  review: 1
},
{
  id: "D.2.1.7",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Decide with parents how to use the 1% family set-aside",
  why: "How GRPS involves parents in deciding how the parent and family engagement reservation is used.",
  s: `BO|Reserve 1% of the district’s Title I allocation for parent and family engagement.|yr
BO|Save agendas, notes and sign-in sheets from meetings where parents discuss the reservation.`,
  review: 1
},
{
  id: "D.2.8.6",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Reach families of English learners",
  why: "How GRPS reaches families of English learners and includes them as stakeholders.",
  s: `FE|Lead outreach to families of English learners.
ST|Request interpretation or translated materials in any language.
TS|Ask about interpreters at registration for Title I events and arrange them before the event.
TS|Offer interpretation at Parent University and building Title I meetings when families request it.
FE|Save agendas, notes and sign-in sheets in the shared written processes folder.`,
  review: 1
},
{
  id: "D.2.2.1",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Include private schools in planning and evaluation",
  why: "Private schools have a real voice in planning, carrying out and evaluating their federally funded programs.",
  s: `AE|Send the first letter asking eligible private schools whether they will participate.
AE|Record which private schools choose to participate and which do not.
PS|Submit student data, including pre-program assessment data, to determine eligibility.
PO|Begin and oversee programming based on the allocations.
PO|Schedule the Private Schools Technical Assistance Meeting for next year’s programs and timelines.|sp
PS|Join work sessions to complete the CNA, professional development plan and budget plan.|sp
PS|Submit post-program assessment data by June, with the program evaluation inside the CNA.|sp`,
  review: 1
},
{
  id: "D.2.2.2",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Keep two-way communication with private schools",
  why: "GRPS and the private schools it serves stay in contact so federally funded programs run well.",
  s: `PO|Oversee ongoing communication with eligible private schools by email, phone and visits.
PS|Submit evidence of programming, including time and effort logs, as needed.
AE|Send the first letter asking eligible private schools whether they will participate.
AE|Record which private schools choose to participate and which do not.
PS|Submit student data, including pre-program assessment data, to determine eligibility.
PO|Begin and oversee programming based on the allocations.
PO|Schedule the Private Schools Technical Assistance Meeting.|sp
PS|Join work sessions to complete the CNA, professional development plan and budget plan.|sp`,
  review: 1
},
{
  id: "D.2.2.3",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Complete the private school needs assessment",
  why: "Each private school served completes a yearly needs assessment that evaluates last year and drives next year’s funding.",
  s: `PO|Update the Technical Assistance Packet, including the private school CNA.|yr
PO|Schedule the Private Schools Technical Assistance Meeting.|sp
PS|Join work sessions to complete the CNA, professional development plan and budget plan.|sp`,
  review: 1
},
{
  id: "I.1.1.1",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Order and receive goods for private schools",
  why: "How goods bought with federal grant dollars for private schools are ordered, received and tracked.",
  s: `SF+PS|Consult with each private school on needs and services. Keep the agenda, sign-in sheet and written affirmation.
SF|Include the agreed services, supplies and budget in the consolidated application.
SF|Begin purchasing once the application is substantially approved and has an obligation date.
SF|If it is unclear whether a purchase is allowable, ask the MDE regional field consultant before ordering.
SF|Order only what the application approved, shipped to the GRPS service building.
SF|Tell the private school the expected delivery dates.
FA|Receive the items. Check the packing slip against the purchase order and photograph any damage.
FA|Log the receipt, label each item, move it to secure Title I storage, and notify State & Federal Funds staff.
SF|Compare the log with the application and enter each item on the Federal inventory document.
SF|Set aside anything damaged, wrong or missing and have the vendor correct it.
SF|When the order is complete and verified, arrange a pickup date with the private school.
PS|Pick up the items: program staff, or a designee named in advance.
SF+PS|Check the items together at pickup and sign the Federal inventory document.
PS|If a designee picked up, program staff confirm in writing within five business days that items are on site.
PS|Keep materials in the program’s space, only for the federal program and its students. They remain GRPS property.
SF|Visit each program site to confirm materials and retrieve them when no longer needed.`,
  review: 1
},
{
  id: "D.2.10.1",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Support enrollment, attendance and success",
  why: "Scholars experiencing homelessness are supported through Title I, Part A and McKinney-Vento.",
  s: `MV|Provide immediate enrollment, transportation and help with clothing and hygiene needs. Act as liaison between school and parent.
MV|Train staff on McKinney-Vento (Vector training for KSSN and secretaries).
MV|Use homeless data to decide needs and check whether supports are working.
PO|At the annual MICIP review, build McKinney-Vento services into activities and align them with MTSS.|yr`,
  review: 1
},
{
  id: "D.2.10.2",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Make every scholar without stable housing eligible",
  why: "Scholars experiencing homelessness receive Title I, Part A services regardless of academic achievement.",
  s: `ST|If a family cannot show proof of residency or signals a housing need at enrollment, route it to the McKinney-Vento Liaison.
ST|Family or staff complete a McKinney-Vento intake form.
MV|Contact the family to confirm their housing status.
MV|Record housing status in Synergy for the right school staff.
TS|Use selection criteria to decide which scholars are eligible for Title I services.
TS|When reviewing criteria, add scholars experiencing homelessness to the eligible list.
TS|Begin Title I, Part A services at the school.
MV|Ensure immediate enrollment, transportation, hygiene needs and a link between school and family.`,
  review: 1
},
{
  id: "D.2.10.3",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Review the homeless set-aside each quarter",
  why: "The Title I, Part A homeless reservation is set aside, allocated and reviewed regularly for need.",
  s: `BO+PO|Meet to determine district set-asides, in collaboration with MDE.
MV+PO+BO|Meet quarterly to assess needs and review how the reservation is used.|qu
BO+PO|Handle additional allocations through amendments or carryover.
MV|Submit a budget proposal for the homeless services part of the consolidated application.
PO|Make sure McKinney-Vento supports are in the district MICIP plan.
PO|Submit the consolidated application by the MDE deadline.|sp`,
  review: 1
},
{
  id: "D.2.9.1",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Plan Title IV with stakeholders",
  why: "How GRPS consults stakeholders, including parents and families, when planning Title IV, Part A and through the year.",
  s: `PO|Gather input from buildings on student support and enrichment before the application is written.
PO+BO|Use that input to build the Title IV application and budget.
PO|Save agendas, notes and sign-in sheets in the shared written processes folder.`,
  review: 1
},
{
  id: "I.1.1.2",
  d: "State & Federal Programs",
  k: "Written process",
  t: "Write and review a process",
  why: "How GRPS decides a written process is needed and writes it with the right people.",
  s: `PO|Each summer, review the MDE study guides, list what needs a written process, and survey Leadership & Learning.|su
PO|Check the inventory. If the process exists, update it instead of writing a new one.
PO|Add each need to the inventory with its indicator, ID, priority and target date.
PO|Assign a lead for each process, usually whoever is responsible for the work.
LD|Identify stakeholders: who does the work, who is affected, and who approves.
LD|Schedule working meetings by calendar invite.
LD|Send an agenda ahead, use a sign-in sheet, and keep notes on decisions.
LD|Add a row to the update table each time, linked to the agenda and sign-in sheet.
LD|Write down what happens now, step by step, with the people who do the work.
LD|Compare practice with the study guide indicator and decide how to close gaps.
LD|Write the draft in the template: ID, purpose, and steps that name who and when.
LD|Give stakeholders two weeks to review and send feedback.
PO|Check the draft against the study guide indicator.
PO|The program’s director approves the final version, and the lead records the date.
LD|Save the approved PDF in the shared folder and mark it current.
LD|Share it with everyone who has a role in it.
LD|Train staff with a role before it takes effect. Save agendas and sign-in sheets.
LD|Send changes back through review or log “reviewed, no changes.”`,
  review: 1
},
{
  id: "SS-1",
  d: "Summer School",
  k: "Written process",
  t: "Plan the summer program",
  why: "One yearly cycle that moves summer school from last year’s lessons to opening day, with a named owner for each part.",
  s: `AE|Present findings from last summer’s evaluation and recommend changes.|fa
CT|Review feedback from families, staff and partners. Set goals for the coming summer.|fa
SP|Schedule Core Team meetings every two weeks. Prepare agendas and track each department’s timeline.
CT|Set eligibility, program dates and hours. Record them on the fact sheet.|wi
CT|Choose summer sites with facilities leaders. Check that each has enough classrooms, including rooms licensed for certain programs.|wi
PO|Set the summer budget and approve all spending against it.
SP|Build the communications plan for families and staff.
CU|Develop instructional plans, order curriculum materials and schedule summer professional learning.|sp
CT|Approve the final summer plan.
FE+SP|Plan Open House at each site. Invite Dean Transportation and facilities.|sp
SP|Hold staff training, classroom setup and Open House the week before the program starts.|sp
AE|Carry out the evaluation plan and report results.|su`,
  dr: 1
},
{
  id: "SS-2",
  d: "Summer School",
  k: "Written process",
  t: "Hire summer administrators",
  why: "Summer administrator roles give aspiring leaders real experience, with coaching from CAILs.",
  s: `CT|Confirm summer sites in December. Each site needs one administrator.|wi
SP|Create the RFP for summer administrators in January and submit it without posting.|wi
CA+DSI|In February, review applicants: certificate or enrollment in a certification program, current role, experience, language skills and past summer leadership.|wi
CA+DSI|Select administrators. Give preference to those who know the school or grade band. Limit: two summers in a row.|wi
HR|Contact selected administrators and send contracts.|wi
SP|Invite summer administrators to Core Team planning in April. They begin planning Open House.|sp
CA+SP|Hold training for summer administrators and schedule site walk-throughs in May.|sp
CA|Coach administrators during the summer and hold regular check-ins.|su
CA|Hold a closing check-in in July.|su`,
  dr: 1,
  review: 1
},
{
  id: "SS-3",
  d: "Summer School",
  k: "Written process",
  t: "Hire summer teachers and secretaries",
  why: "Summer positions are filled fairly, on time, and with the right people at each site.",
  s: `PO|Determine how many staff each site needs.
SP|Submit personnel requests (RFPs) for summer positions.
HR|Review job descriptions, post positions, and screen applicants against the hiring criteria.
HR|Send CAILs the list of qualified applicants by Wednesday of each week.
CA|Review teacher applicants, decide, and assign teachers to buildings.
PR|For secretaries: ask every secretary now working in the host building whether they are interested.
PR|If more than one is interested, the head secretary is entitled to the position. Otherwise, award it by GRPS experience, then seniority.
PR|If all decline, get it in writing and send it to Human Resources.
HR|Post any secretary position the building did not fill.
HR|Prepare contracts and onboard staff. Include training requirements in the contract.
HR|Send Student Data Services the list of teachers by building so classes can be set up.`,
  dr: 1,
  review: 1
},
{
  id: "SS-4",
  d: "Summer School",
  k: "Written process",
  t: "Identify and invite eligible scholars",
  why: "Summer seats go first to the scholars with the greatest academic need.",
  s: `CT|Confirm eligibility criteria before registration opens.|wi
PO|Check the criteria against Title I rules for each program type before they are used.|wi
SD|Apply the academic criteria and produce the eligibility roster, with special education, English learner and homeless indicators.|wi
EP|Identify scholars who qualify for English learner programs.|wi
OE|Identify scholars who qualify for LOOP or Extended Day.|wi
SD|Send the eligibility lists to MIS so each family sees the right questions.|wi
CA|Review special requests using academic evidence and record the reason for any exception.
SP|Invite eligible families and follow up with those who do not respond.`,
  dr: 1,
  review: 1
},
{
  id: "SS-5",
  d: "Summer School",
  k: "Standard operating procedure",
  t: "Register K-8 scholars for summer",
  why: "Every family can register easily, in their language, and staff can see who still needs help.",
  s: `SP|Send MIS the eligibility rules and the wording for invitations, reminders and confirmations, in time for translation.|wi
OE|Send MIS the LOOP and Extended Day questions and the LOOP handbook.|wi
MI|Set up the portal and send each caregiver a unique link and QR code for each scholar, by email and postcard.|wi
FAM|Open the link, review the information already filled in, make changes and submit. Repeat for each scholar.
SEC|Help families who need it at summer.grps.org/admin. Use Find a Student if the link is lost.
MI|Send invitations again every Monday while registration is open. Remind families with unfinished applications.|wk
CA|Watch enrollment by building and support principals whose numbers are low.
SP|Close registration and send confirmations. State clearly whether LOOP or Extended Day is confirmed or waitlisted.|sp
MI|Send the LOOP handbook to families selected for LOOP and track signatures until the program starts.|sp
SP+SD|Correct addresses changed during registration. The portal does not update Synergy.|sp`,
  dr: 1,
  review: 1
},
{
  id: "SS-6",
  d: "Summer School",
  k: "Written process",
  t: "Build summer class rosters",
  why: "Every scholar has a class and every teacher has a roster before training begins.",
  s: `HR|Send Student Data Services the list of teachers assigned to each building.|sp
SD|Create course codes and sections in Synergy.|sp
SD|Place K-5 scholars in classes.|sp
CO|Place grades 6-8 and 9-12 scholars in classes. Adjust sections as needed.|sp
EP|Send the teacher and class assignments for English learner and dual language scholars.|sp
OE|Roster Extended Day and LOOP classes, including last-minute changes.|sp
SP|Answer questions from the registration lists and confirm all rosters are done before staff training.|sp`,
  dr: 1,
  review: 1
},
{
  id: "SS-7",
  d: "Summer School",
  k: "Written process",
  t: "Arrange summer transportation",
  why: "Families know their scholar’s bus stop before the first day.",
  s: `SD|Send Dean Transportation the list of enrolled scholars. In 2026, first information was due April 1 and the last changes May 8.|sp
DN|Build routes and return them to the district. In 2026, this was due May 12.|sp
PO|Serve as liaison with Dean Transportation and report back to the Core Team.
DN|Give final route copies to drivers before the program starts. In 2026, this was June 10.|sp
DN+SP|Attend Open House with routes so families can ask questions.|sp
SEC|Send family change requests to Dean Transportation.|su
CO|Get and hand out bus passes for high school scholars.|sp`,
  dr: 1,
  review: 1
},
{
  id: "SS-8",
  d: "Summer School",
  k: "Standard operating procedure",
  t: "Assemble classroom supply kits",
  why: "Every classroom starts with the same ready-to-use materials.",
  s: `CU|Order materials and prepare the kit contents list and the list of teachers by kit type.|sp
TE|Sign in and check in with the building lead for an assignment. The Business Office needs sign-in and sign-out to pay staff.|sp
TE|Unpack shipments, group like items, count what arrived, and separate by grade level.|sp
TE|Build one kit per teacher from the supply list: lower elementary, upper elementary or middle school.|sp
TE|Label each box with teacher name and grade level. Check the contents before sealing.|sp
TE|Put oversized items in the classroom or in the labeled area the principal chooses.|sp
TE|Return unused supplies, clean up, report anything missing to the building lead, and sign out.|sp
PR|Report missing or damaged materials so they are fixed before the program begins.|sp`,
  dr: 1,
  review: 1
},
{
  id: "SS-9",
  d: "Summer School",
  k: "Standard operating procedure",
  t: "Run the weekly attendance incentive",
  why: "Celebrate scholars who come to summer school consistently.",
  s: `XX|Run the STU409 attendance report for all summer scholars by 11:00 a.m. each Thursday.|wk
XX|Send the reports to the SEL Department right away.|wk
SL|Review and organize the data and identify scholars who met the attendance goal.|wk
SL|Send the final list of eligible scholars for the drawing.|wk
XX|Enter eligible scholars in the Wheel of Names before Monday.|wk
SL+PR|Announce winners on Monday morning and celebrate them.|wk`,
  dr: 1,
  review: 1
},
{
  id: "SS-10",
  d: "Summer School",
  k: "Standard operating procedure",
  t: "Close out summer classrooms",
  why: "Devices, materials, time records and results are all accounted for before staff leave.",
  s: `TE|Offer the scholar survey to everyone present.|su
TE|Create a classroom newsletter and send it home or email it to families.|su
TE|Return Chromebooks, iPads and headphones to their assigned places.|su
TE|Return curriculum materials, project materials and borrowed supplies.|su
TE|Complete and submit activity logs and the final time sheet.|su
AD|Check the classroom, sign the checklist, and collect the keycard last.|su
AE|Gather survey, attendance and assessment results for the evaluation.|su`,
  dr: 1,
  review: 1
},
{
  id: "SEL-1",
  d: "Social Emotional Learning",
  k: "Standard operating procedure",
  t: "Request a PBIS+ purchase",
  why: "PBIS+ money strengthens the PBIS+ system and meets scholar needs, not just rewards.",
  s: `TL|Ask three questions: Does it support positive behavior or a scholar need? Can we explain the link to PBIS+ or MTSS? Is the cost reasonable?
TL|Check which money you are using. Section 22b follows this guide. Section 31a carryover follows the old 31a rules through September 30, 2027.
TL|Find the item’s color in the spending guide.
TL|Green: write the one-sentence rationale and use the normal purchase process.
TL|Yellow: submit the request and wait for approval before buying. This includes food, apparel, field trips, events, electronics and higher-cost prizes.
SL|Review yellow requests with fiscal staff. Look for a clear PBIS+ plan, purpose and reasonable cost.
TL|Red: do not buy. This includes gift cards, cash and staff gifts. Reimbursements are not approved.
TL|Monitor the result named in the rationale.`,
  dr: 1,
  review: 1
},
{
  id: "SEL-2",
  d: "Social Emotional Learning",
  k: "Written process",
  t: "Choose an SEL curriculum",
  why: "A new curriculum fits MTSS, PBIS+, restorative practices and what scholars need.",
  s: `SL|Set the outcomes you expect. Review Panorama, attendance, Synergy and staff feedback.
SL|Form an adoption team with curriculum staff, principals, the Tier 2 coordinator, District Implementation Team members and scholars.
SL|Arrange a vendor demonstration and review sample lessons.
SL|Rate the curriculum on shared criteria, such as CASEL alignment, evidence, ease of use, family resources, assessment, cost and training.
TE|Field test it in a representative group of schools.
SL|Collect usage data and feedback from teachers, scholars and administrators.
SL|Review fidelity, surveys, outcomes and cost with the adoption team.
SL|Send the adoption team’s recommendation to district leadership.
LDR|Make the final decision.`,
  dr: 1,
  review: 1
},
{
  id: "SEL-3",
  d: "Social Emotional Learning",
  k: "Written process",
  t: "Run the monthly PBIS+/SEL team cycle",
  why: "Every building team keeps a steady rhythm of meeting, sharing and celebrating.",
  s: `TT|Hold the kickoff celebration and teach expectations in September.|fa
PR|Identify the team lead and members and hold the first meeting.|fa
TL|Attend the PBIS+ team lead meeting.|mo
TT|Hold the building team meeting.|mo
TT|Share the PBIS+/SEL plan with all staff.|mo
TT|Celebrate and acknowledge scholars.|mo
TT|Complete plans for the fall kickoff in May.|sp
TT|Hold an end-of-year celebration that includes every scholar.|sp`,
  dr: 1,
  review: 1
},
{
  id: "SEL-4",
  d: "Social Emotional Learning",
  k: "Written process",
  t: "Welcome a scholar back after suspension",
  why: "A scholar returns to support and a plan, not just a seat.",
  s: `XX|Enter the suspension in Synergy.
FAM|Scholar serves the suspension.
XX|Meet the scholar on return.
XX|Set three strategies or interventions for the scholar.
SL|The Restorative Practices Training Team supports schools with this process when asked.`,
  dr: 1,
  review: 1
},
{
  id: "MTSS-1",
  d: "Social Emotional Learning",
  k: "Written process",
  t: "Review a new program or initiative",
  why: "The district says yes only to programs that meet a need, have evidence and can be sustained.",
  s: `RQ|See the need for a review: a new program, pilot, curriculum, assessment or data system, or one that overlaps with something in use.
RQ|Ask the District Implementation Team for a review and complete the overview section of the tool.
DT|Choose reviewers, including people with decision authority, research knowledge and content knowledge. Set the dates.
DT|Answer the questions for need, evidence, fit, usability, capacity and supports. Rate each from 1 to 5.
DT|Summarize the results and recommend whether to select it. Do not rely on ratings alone.
DT|Send the review to the district designee, who confirms receipt and gives a timeline.
LDR|Make the final decision.`,
  dr: 1,
  review: 1
},
{
  id: "MTSS-2",
  d: "Social Emotional Learning",
  k: "Written process",
  t: "Remove a barrier schools cannot fix alone",
  why: "Schools know their barrier was heard, who has it, and when it is solved.",
  s: `SG|Tell the District Implementation Team about the barrier.
DT|Add it to the barrier log with the name of the person or team who raised it.
DT|At the monthly meeting, identify the type of barrier and who has authority to remove it.|mo
DT|If that person is outside the team, assign someone to explain the barrier to them.
LDR|Outline the steps and expected timeline to remove it.
DT|Give a status update at the start of every meeting.|mo
DT|When it is solved, tell the group that raised it and update the log.
DT|One month later, ask whether the solution worked. Then mark it closed.`,
  dr: 1,
  review: 1
},
{
  id: "MTSS-3",
  d: "Social Emotional Learning",
  k: "Written process",
  t: "Match a scholar to Tier 2 support",
  why: "A request for help leads to the right support, and someone checks that it works.",
  s: `ANY|Submit a Request for Assistance.
AT|Use the data decision rules to match the scholar to a support.
IN|Explain the support to the scholar and family by phone or letter.
IN|Train and coach the people who will deliver it.
FC|Deliver the support as designed and submit data.
IN|Enter scholar data and check progress at least weekly.|wk
IN|Tell staff, the scholar and the family when support starts, continues or fades.
IN|Summarize enrollment and results for the team at least monthly. If fewer than 70% of scholars respond, lead problem solving.|mo
IN|Check that the support is delivered as designed at least twice a year.|se
AT|Report the number and outcome of requests at each team meeting.`,
  dr: 1,
  review: 1
},
{
  id: "MTSS-4",
  d: "Social Emotional Learning",
  k: "Standard operating procedure",
  t: "Start Check-In, Check-Out at a school",
  why: "Scholars who need more than Tier 1 get daily, positive feedback from an adult.",
  s: `SG|Choose a coordinator, mentors, a location, and a backup plan for scholars who arrive late or leave early.
SG|Create one standard Daily Progress Report that lists your 3 to 5 schoolwide expectations, rated 0 to 2.
SG|Set up the reinforcement system, data system, and rules for who enters and exits.
IN|Give all staff an overview. Train mentors, teachers, scholars and parents.
IN|Get parent consent before any scholar starts.
FC|Begin with about five scholars. Meet each one at the start and end of every day.
TE|Give feedback and rate each period on the Daily Progress Report.
IN|Enter point totals at least weekly.|wk
SG|After two weeks, use the decision rules to review results and plan how scholars will fade out.
SG|Make any changes needed. Then expand a month or two after starting.`,
  dr: 1,
  review: 1
},
{
  id: "MTSS-5",
  d: "Social Emotional Learning",
  k: "Standard operating procedure",
  t: "Prepare for the District Data Review",
  why: "The team arrives ready to decide, not to look for data.",
  s: `DT|Create the review folder with the checklist, plan adjustments and slide deck.
DT|Update team membership, capacity data and installation checklists in the MiMTSS Data System.
DT|Complete the slide deck: carrying out the plan, reach, capacity and impact.
DT|Add school accomplishments and barriers from the form.
DT|Link the District MTSS Plan Adjustments document.
DT|Decide what will be shared after the review and with whom.
DT|Share the folder, confirm registration, and assign any work to do beforehand.
DT|Practice moving through the displays before the day.`,
  dr: 1,
  review: 1
},
{
  id: "BH-1",
  d: "Behavioral Health",
  k: "Standard operating procedure",
  t: "Respond to a suicide or self-harm concern",
  why: "Every scholar who shows signs of suicide or self-harm is kept safe, assessed and connected to care.",
  s: `ANY|Stay with the scholar. Do not leave them alone. Take every threat seriously, stay calm and respond with care.
ANY|Without leaving the scholar, contact the main office and a Mental Health Support Team member: a clinician, counselor, social worker or nurse.
MHT|Complete the Columbia Suicide Severity Rating Scale (C-SSRS) with the scholar. Do not use it if an attempt has just been made; follow BH-2.
MHT|Find the level of risk in the School Response Guide and tell the principal the assessment has begun.
MHT+AD|Contact the parent or guardian at every level of risk. Share the results and family resources.
MHT|Low (1-2): a school mental health professional sees the scholar within 48 hours. After parent contact, the scholar may return to class with close supervision.
MHT|Moderate (3): a school mental health professional sees the scholar within 24 hours and creates a support plan. After parent contact, the scholar may return to class with close supervision. Meet with the parent within one week.
MHT|High (4-6): get immediate help from a mental health professional or by calling or texting 988. If there is risk of a lethal attempt, call 911, go with the scholar to the emergency room, and stay until the parent arrives.
AD|If no mental health professional is available for a low or moderate risk, an administrator handles the situation. For moderate risk, this lasts until one can meet with the scholar.
MHT|Get a signed release before talking with outside providers.
MHT|Complete the risk documentation form. Keep it in the confidential health record, not the educational or behavior record.
BH|Support the school at any point: (616) 819-1773 during school hours. Critical Incident Debriefing Team: (616) 819-2100.`,
  safe: 1,
  dr: 1,
  note: "Behavioral Health is confirming who may complete the risk assessment. Until then, follow the current Suicide & Self-Harm Procedures booklet."
},
{
  id: "BH-2",
  d: "Behavioral Health",
  k: "Standard operating procedure",
  t: "Respond to a suicide attempt",
  why: "Staff know what to do in the first minutes, at school or away from it.",
  s: `ANY|At school: stay with the scholar at all times. Call the building emergency team (MERT) and 911. Give first aid until medical help arrives. Do not give the C-SSRS.
ANY|Move all other scholars away from the area.
ANY|Notify the Mental Health Support Team.
MHT|Contact the parent or guardian. If they cannot go with the scholar to the hospital, a staff member must go.
MHT|If the parent will not meet the scholar at the hospital or refuses treatment, call Children’s Protective Services.
ANY|Away from school, if the scholar contacts you during an attempt: stay in contact while another Support Team member calls police or emergency medical services.
ANY|Then notify the Support Team or principal and contact the parent or guardian.
ANY|If the scholar is back at school after an attempt with no help received: stay with them and notify the Support Team or principal to begin BH-1.
MHT|Contact Behavioral Health at (616) 819-1773.
MHT|Call the Critical Incident Debriefing Team at (616) 819-2100 for support for staff, other scholars affected, and communication.`,
  safe: 1,
  dr: 1,
  review: 1
},
{
  id: "BH-3",
  d: "Behavioral Health",
  k: "Written process",
  t: "Support a scholar’s return after a crisis",
  why: "A scholar coming back after a mental health crisis has a plan, a trusted adult and time to adjust.",
  s: `MHT+AD|Coordinate with the scholar, parent and, with a signed release, outside providers.
MHT|Meet with the parent and, if appropriate, the scholar before the first day back.
MHT|Agree on what will ease the return, such as missed work and check-ins. Record accommodations in the support plan.
MHT|Create a re-entry plan with the scholar when it helps include their view.
MHT|Check in with the scholar and family as agreed: more often at first, then less over time.
AD|Tell teachers only that the scholar is returning after a medically related absence and may need adjusted deadlines.
MHT|Be available to teachers with concerns. If there is a mental health diagnosis, consider a Section 504 referral to Special Education.`,
  dr: 1,
  review: 1
},
{
  id: "BH-4",
  d: "Behavioral Health",
  k: "Standard operating procedure",
  t: "Assess a threat of violence",
  why: "Threats are taken seriously and handled as prevention and support, not punishment.",
  s: `ANY|Report any threatening comment, writing, post, drawing, behavior or outside tip right away.
AD|If anyone is in immediate danger, call law enforcement and follow emergency procedures. When it is safe, go to the full assessment.
AD|Decide whether to screen. A threat that mentions a weapon: screen. A threat that mentions sexual violence: inform the Title IX Coordinator and then screen. A vague threat whose intent cannot be ruled out: screen. Otherwise, use the usual discipline process.
AD+MH|Complete the screening form. Talk with the scholar, parent and staff. Review records.
AD|If the scholar has a behavior plan, 504 plan or IEP, notify the 504 Coordinator or Special Education administrator.
AD+MH|Decide: close the case, use existing supports, or go to a full assessment. Write down why.
BT|For a full assessment, assign who gathers each piece of information and set the meeting date. The team includes an administrator, a mental health professional and a school resource or law enforcement officer.
BT|Review the information and agree on the level of concern: low, moderate, high or imminent.
BT|If there is no risk, complete the summary of closure. If there is risk, write an intervention and monitoring plan.
BT|Carry out the plan and review it. Close it or update it and review again.
MHT|If the scholar has also threatened self-harm, complete the suicide risk assessment too (BH-1).`,
  safe: 1,
  dr: 1,
  review: 1
},
{
  id: "CSS-1",
  d: "Community & Student Services",
  k: "Standard operating procedure",
  t: "Enroll a scholar",
  why: "Enrollment is clear and welcoming for families and correct in Synergy the first time.",
  s: `FAM|Go to enroll.grps.org. Choose new or returning family, complete every section and submit. Returning families register every year.
SEC|Help families who have no computer, email or ParentVUE login. They can also visit Community & Student Services.
SEC|Accept, deny or transfer the scholar in your building’s queue. Do this promptly; it affects staffing, meals and buses.
SEC|Validate the address in Synergy.
SEC|If the address is outside GRPS, notify Community & Student Services to begin the right form (see CSS-2).
SEC|Upload proof of birth date, immunization record and proof of residency. Copy the birth certificate and return the original.
SEC|Do not delay enrollment because a birth certificate is missing. Accept the other approved forms of proof.
SEC|If documents are still missing after 30 days, contact the family again.
CS|Answer questions about complex situations: enrollment@grps.org or 616-819-2150.`,
  dr: 1
},
{
  id: "CSS-2",
  d: "Community & Student Services",
  k: "Written process",
  t: "Choose the right transfer or release form",
  why: "Families get the right form the first time and know what it means for busing.",
  s: `SEC|Ask where the family lives and which school they want.
FAM|Lives in GRPS and wants a different neighborhood school: complete the In-District Transfer form.
FAM|Lives in GRPS and wants a theme school: complete the Theme School Application during its window (see CSS-3).
FAM|Lives in another district and applies from the second week of April through the first day of school: complete the School of Choice application.
FAM|Lives in another district and applies after school starts: complete the Section 6 Release. It is good for one school year.
CA|If a scholar must be moved for safety or space, decide on an involuntary transfer.
CS|Enter the code and upload documents in Synergy: C for School of Choice, R for Section 6 Release, XI for transfers.
SEC|Tell the family about busing. Voluntary transfers, School of Choice and Section 6 do not include it. For an involuntary transfer, a CAIL can approve it.`,
  dr: 1
},
{
  id: "CSS-3",
  d: "Community & Student Services",
  k: "Written process",
  t: "Place and revoke theme school seats",
  why: "Theme school seats are offered fairly, and no scholar loses one without support first.",
  s: `FAM|Apply at grps.org/apply during the application window. Neighborhood families apply too. Current theme scholars do not reapply.
TH|Offer seats and enter placements in Synergy.
FAM|Accept one seat. This removes the scholar from other waitlists.
FAM|Complete online registration. A seat is not enrollment.
PR|Keep the waitlist and answer family questions. Offers can continue through the last day of the first quarter.
PR|To revoke a seat for attendance or behavior, submit the request to the CAIL.
CA|Check that interventions happened, the scholar was supported and the family was included. Then decide.`,
  dr: 1,
  review: 1
},
{
  id: "CSS-4",
  d: "Community & Student Services",
  k: "Standard operating procedure",
  t: "Conduct an enrollment audit",
  why: "Every scholar in the building is counted and entered, so funding and staffing are right.",
  s: `SEC|Run the STU409 class list for all third-hour classes. Give teachers printed copies at the start of the day.
TE|At the start of third hour, take attendance on the sheet using only P, A, NE or E.
AU|Visit each classroom, collect the sheet and count scholars. Write the count on the back.
AU|If your count does not match present plus entered, resolve it with the teacher.
AD|Copy all sheets: one set for the building, one for the audit team.
SEC|Enter the counts in the Synergy headcount report.
AD|Email the audit team and your CAIL a list of every scholar not counted, including those off campus.
AU|Add present, absent and uncounted scholars. Compare the total with the number officially entered.
AU|If the numbers differ, the lead decides next steps, such as roster review or attendance cleanup.`,
  dr: 1,
  review: 1
},
{
  id: "CSS-5",
  d: "Community & Student Services",
  k: "Standard operating procedure",
  t: "Hold a long-term suspension or expulsion hearing",
  why: "Serious discipline is fair, documented and follows policy and law.",
  s: `AD|Investigate with Public Safety. Collect witness statements and write the incident report.
AD|If the matter involves a sexual allegation, report it to titleix@grps.org for legal review. Do not remove the scholar until you have official confirmation.
AD|Weigh the seven factors: age, discipline history, disability, seriousness, safety risk, restorative practices, and whether a lesser step would work.
AD|Check Board Policy 8350. Scholars age 7 or younger, or with no earlier suspension this year, may not be recommended for long-term suspension. The same applies to expulsion, unless a Public Act was violated.
AD|Give the family the suspension notice, recommendation letter and, if applicable, procedural safeguards.
AD|Email signed copies and supporting documents to Hearings@grps.org within two school days of the infraction.
CS|Notify the family of the hearing and build the packet: notice, safety report, two years of discipline, grades, attendance and letters.
AD|Send anything not in Synergy or MiPSE, such as referrals, interventions and contact logs.
HO|Open the hearing. Confirm the family received and understands the notice and packet.
HO|Ask about special education concerns. If any answer is yes, stop and refer for evaluation or explain how the evaluation will affect the hearing.
AD|Present the packet.
FAM|Respond and share information.
HO|Explain next steps, including the no-trespassing directive and, for more than 90 school days, the right to appeal.
HO|Gather input from participating administrators on the deliberation form.
CS|Send the written decision within seven school days after the hearing.`,
  dr: 1
},
{
  id: "AE-1",
  d: "Assessment & Evaluation",
  k: "Standard operating procedure",
  t: "Request a data analysis",
  why: "A school or department with a question gets an analysis it can use, by a date everyone agreed to.",
  s: `RQ|Check whether a standard report or dashboard already answers the question.
RQ|Send the question, how the answer will be used, which scholars and dates it covers, and when it is needed.
AE|Review the request within two business days for scope, available data, privacy and priority.
AE|Confirm the analysis plan, the format and a realistic due date.
AE|Complete the analysis and check its quality. Label definitions, limits and the date of each source.
AE+RQ|Go over the results together when needed and agree on the next decision or action.
AE|Store the finished analysis in the approved location and close the request.`,
  dr: 1
},
{
  id: "AE-2",
  d: "Assessment & Evaluation",
  k: "Written process",
  t: "Evaluate a program",
  why: "An evaluation answers a question leaders need answered and leads to a change.",
  s: `XD|Decide which programs will be evaluated. The evaluation cycle is being updated.|yr
AE|Choose who takes part. Include people with different views of the program and, when possible, someone from outside it.
AE|Agree on what the evaluation must answer and how that connects to the program’s long-term goals.
AE|Choose several data sources, both numbers and feedback. Plan how to collect and study them.
AE|Set the timeline. Most evaluations take six to eight weeks. Then collect and analyze the data.
AE|Write a first report: what was learned, what works and what to change.
AE|Share the draft with the evaluation team for feedback and start planning next steps.
AE|Finish the report and share it through district channels.
XD|Approve sharing the report with community partners.
AE|Write an action plan that turns the findings into changes for scholars.`,
  dr: 1
},
{
  id: "AE-3",
  d: "Assessment & Evaluation",
  k: "Written process",
  t: "Evaluate Extended Day programs each summer",
  why: "Every Extended Day program gets a fair review before decisions are made for the next year.",
  s: `OE+AE|Observe every program at least once during the year.
OE+AE|Early July: finish the rubric and scoring guide, assign reviewers and set up a tracker of all programs.|su
OE+AE|Gather enrollment, attendance, MAP growth, behavior, credits, staffing, schedules, vendor records and costs.|su
OE+AE|Mid-July: rate each program on four pillars, 25 points each: academics, enrichment, social-emotional learning, and family and community.|su
OE+AE|Total the points. 90-100 is Exemplary, 75-89 Effective, 60-74 Developing and below 60 Needs Improvement.|su
OE+AE|Late July: review scores, cost per scholar and funding as a leadership team.|su
OE+AE|By August 1: complete a scorecard for each program and a district report.|su
OE+AE|Recommend whether to continue, continue with support, revise, expand or discontinue each program.|su`,
  dr: 1,
  review: 1
},
{
  id: "AE-4",
  d: "Assessment & Evaluation",
  k: "Written process",
  t: "Run the monthly data review",
  why: "Schools look at their data every month, act on it, and get the help they ask for.",
  s: `AE|Send every school the monthly data review form. This is a new process, so it will take time for all schools to take part.|mo
PR+IL|Start with one question. Choose the data that can answer it, including classroom evidence.|mo
PR+IL|Decide what to do next and how you will know whether it worked.|mo
PR|Submit the form for your school with the data reviewed, action plan, follow-through and any support needed. Attach existing agendas or notes.|mo
AE|Write a district summary and one for each CAIL: themes, actions, support requests and schools that did not submit.|mo
CA|Follow up with schools that need help or did not submit. Mark the tracker or email Assessment & Evaluation.|mo
AE|Share themes with district leaders and arrange support.|mo
PR+IL|At the next review, check whether the last action made a difference.|mo`,
  dr: 1
},
{
  id: "AE-5",
  d: "Assessment & Evaluation",
  k: "Standard operating procedure",
  t: "Check the list of scholars to be tested",
  why: "Every scholar who should test is on the right school’s list, and no one is missed.",
  s: `AE|Send each principal and test coordinator the school’s Pre-ID report.|wi
PR|Confirm who coordinates each state test at the school.|wi
TC|Mark scholars who have left, are new, changed grades or will take MI-Access. Return changes by the February deadline.|wi
AE|Compare the state’s list with enrollment in Synergy. For WIDA, compare it with the English learner (PHLOTE) list.|wi
AE|Correct school assignments in the state’s secure site.|wi
AE|Look into anyone on the list who is not enrolled and remove those who have left.|wi
TC|Report new enrollments until the testing window closes.|sp`,
  dr: 1,
  review: 1
},
{
  id: "AE-6",
  d: "Assessment & Evaluation",
  k: "Standard operating procedure",
  t: "Give M-STEP and MI-Access",
  why: "Testing is secure, scholars get their supports, and at least 95% take part.",
  s: `TC|Attend one coordinator training if you are new. Take the state’s Assessment Security course and read the Assessment Integrity Guide.|sp
TA|Take the security course or read the guide. Read the test manual and sign the security form.|sp
TC|Write the testing schedule and keep it for three years.|sp
TC|Create test sessions in DRC INSIGHT. Turn on supports and accommodations before printing tickets.|sp
TC|Check devices and let scholars practice with the online tools.|sp
TA|Cover or remove instructional materials and follow the building’s phone and device policy.|sp
TA|Give the test. Pause it for a scholar who needs another day; do not submit it.|sp
TC|Collect tickets and used scratch paper each day and lock them up. Shred them when testing ends.|sp
TC|Test absent and suspended scholars before the window closes.|sp
TC|Return MI-Access materials to Assessment & Evaluation by the May deadline.|sp`,
  dr: 1,
  review: 1
},
{
  id: "AE-7",
  d: "Assessment & Evaluation",
  k: "Standard operating procedure",
  t: "Report a testing problem",
  why: "The state hears about a problem on time, and a scholar’s score is protected when it can be.",
  s: `TA|Tell the test coordinator right away.
TC|Email Assessment & Evaluation: what happened, the adults and scholars involved, the test, the date and the time.
TC|If a scholar became ill, spent under 15 minutes in the test or missed prescribed medication, send the email the same day.
AE|For those three cases, file the report by 11:59 p.m. that day so the test can be reset.
AE|Report any other problem to the state within two school days.
TC|If an accommodation was missed, get the parent’s signed approval to retest and the IEP or 504 pages.
TC|Report any electronic device that is seen, even if it was not used. If it was used, the test is invalidated.
ANY|If a concern about unethical behavior is not resolved here, call the state assessment office: 877-560-8378, option 1.`,
  dr: 1,
  review: 1
},
{
  id: "AE-8",
  d: "Assessment & Evaluation",
  k: "Standard operating procedure",
  t: "Give the WIDA ACCESS test",
  why: "Every English learner shows what they can do in English, and no one misses the test.",
  s: `TC+TA|Complete the yearly WIDA certification. Test administrators sign the security form, and the school keeps it for three years.|wi
TC|Compare the school’s PHLOTE list with the Pre-ID list. Report scholars who are new or have left.|wi
TC|Plan when and where to test. Speaking is in groups of five or fewer; kindergarten and Alternate ACCESS are one on one.|wi
TC|Add accommodations written in an IEP or 504 plan. Then print tickets.|wi
TA|Give Listening and Reading first.|wi
TC|Run the tier report before Writing and Speaking.|wi
TC|Watch completion through the window. Suspension and absence are not accepted as reasons to miss the test.|wi
TC|Contact Assessment & Evaluation early about homebound or medical cases.|wi
TC|Label booklets and return all secure materials by the last day of testing. Shred tickets.|sp`,
  dr: 1,
  review: 1
},
{
  id: "AE-9",
  d: "Assessment & Evaluation",
  k: "Standard operating procedure",
  t: "Screen a new English learner",
  why: "A scholar who needs language support is identified quickly and placed in the right program.",
  s: `SEC|Collect the Home Language Survey when a scholar first enrolls in a Michigan school.
AE|Run PHLOTE lists regularly. Set up the screener online and send tickets to the school.
TC|Give the WIDA Screener within 10 days of enrollment. During the spring window, screen first; the scholar may also need WIDA ACCESS.
TC|Scan kindergarten screeners and grade 1 to 3 writing to Assessment & Evaluation. Keep copies in the CA-60.
AE|Enter scores and update the scholar’s status in Synergy.
SEC|If the score is under 3 and the family chooses it, move the scholar from the home school to the Cultural Center.
SEC|Do not change a scholar’s language later. If it was a clerical error, find the original signed registration.
AE|Send any language appeal to the state.`,
  dr: 1,
  review: 1
},
{
  id: "AE-10",
  d: "Assessment & Evaluation",
  k: "Standard operating procedure",
  t: "Record why a scholar did not test",
  why: "The state has a correct reason for every missed test, so a school’s participation rate is fair.",
  s: `AE|Send each school its final Pre-ID report with a “Reason Not Tested” column.|sp
TC|Give a reason for each scholar and name the subject missed.|sp
TC|For scholars who moved or withdrew, make sure Synergy shows an exit date.|sp
TC|For recent immigrants, make sure Synergy shows the date first enrolled in a U.S. school.|sp
TC|For a medical reason, contact Assessment & Evaluation about what the state needs.|sp
TC|Return the report by the early June deadline. WIDA reports are due in late March.|sp
AE|Submit the reasons to the state.|sp`,
  dr: 1,
  review: 1
},
{
  id: "AE-11",
  d: "Assessment & Evaluation",
  k: "Written process",
  t: "Request a senior testing waiver",
  why: "A senior who does not need the full Michigan Merit Exam has a fair, documented path to graduation.",
  s: `AE|Send counselors the list of seniors who have not finished the Michigan Merit Exam and are not required by the state to take it.|sp
CO|Meet with each senior and family. Review the scholar’s plan after high school.|sp
CO|If the scholar will test, tell Assessment & Evaluation right away.|sp
FAM+CO|If the scholar will not test, complete and sign the opt-out form when it applies.|sp
CO|Confirm the scholar is in grade 12, is not required to test and meets every other graduation requirement.|sp
FAM+CO+PR+CA|Sign the waiver request.|sp
CO|Send the waiver for the Superintendent’s or designee’s signature.|sp
CO|Schedule testing for any senior without a finished waiver by the deadline.|sp`,
  dr: 1,
  review: 1
},
{
  id: "AE-12",
  d: "Assessment & Evaluation",
  k: "Standard operating procedure",
  t: "Change a grade level before spring testing",
  why: "Scholars take the test that matches their credits, and schools are held to the right results.",
  s: `CO|At the start of second semester, compare each high school scholar’s grade level with credits earned.|wi
CO|Use the minimums: grade 9, 2.5 credits; grade 10, 7.5; grade 11, 13; grade 12, 19.|wi
CO+SD|Confirm changes with Student Data Services and Curriculum.|wi
SD|Finish all changes in Synergy by Spring Count Day.|wi
CO|Tell Assessment & Evaluation about every change by Spring Count Day.|wi
CO|Keep the new grade level for the rest of the year.`,
  dr: 1,
  review: 1
},
{
  id: "AE-13",
  d: "Assessment & Evaluation",
  k: "Written process",
  t: "Notify families about grade 3 reading",
  why: "Families learn early that their scholar needs reading help and what is available at no cost.",
  s: `AE|Use preliminary M-STEP results to identify grade 3 scholars who need reading support.|sp
AE+CM|Update the family letter with this year’s summer programs, dates and contacts.|sp
AE+CM|Send district letters by May 31.|sp
PR|Answer families’ questions and share the school’s reading resources.|sp
AE|Update CAILs on results after week three of testing and when asked.|sp
TE|Give each scholar an Individual Reading Improvement Plan, reading help and regular progress checks.`,
  dr: 1,
  review: 1
},
{
  id: "AE-14",
  d: "Assessment & Evaluation",
  k: "Standard operating procedure",
  t: "Collect private school data",
  why: "Private school scholars are counted correctly, so federal funds are shared fairly.",
  s: `AE|In late October, email every private school and send a certified letter. Log each contact.|fa
AE|Send each school a password-protected file of its enrollment to review.|fa
AE|Send reminders. Then call any school that has not answered.|fa
PS|By November 15, return corrected enrollment, meal status, scholars receiving services and pretest scores.|fa
AE|In late November, tell State & Federal Programs which schools have not responded.|fa
PO|Reach those schools, in person if needed, to confirm whether they will take part. Report back.|fa
AE|Before winter break, send final spreadsheets to State & Federal Programs and the Business Office.|wi
BO|Use enrollment and meal data to set initial allocations.|wi
AE+PO|Hold the yearly meeting with private schools.|sp
PS|At the end of the year, send post-test scores for scholars who received services.|sp`,
  dr: 1,
  review: 1
},
{
  id: "CO-1",
  d: "Counseling",
  k: "Written process",
  t: "Build the master schedule",
  why: "Every scholar has an accurate fall schedule before summer, and staffing decisions rest on real course requests.",
  s: `CU|Take new courses to Instructional Council for approval in October.|fa
PR|Form the school’s scheduling team in October: principal, head counselor, general and special education teachers, and others.|fa
MS|Send the building’s course request schedule to the CAIL by December 11.|wi
SD|Send enrollment projections to district leaders by December 18.|wi
PO+BO|Work out preliminary Title I allocations for each building by December 31.|wi
BO|Send principals their budgets, with staffing counts, by January 11.|wi
CO|Take course requests in Synergy through StudentVUE by January 22. Scholars rank their elective choices.|wi
CO+PR|Set up course options in Synergy by January 30, showing any new or eliminated positions.|wi
HR|Verify teacher certifications between January 30 and February 13. Tell CAILs about any concerns.|wi
CO+PR|Build the schedule from course requests. Run the scheduler and adjust until it is at least 80% complete, by February 17.|wi
PR|Send the scheduling matrix to the CAIL and Human Resources by February 18.|wi
PR+CA+HR+BO|Hold budget meetings beginning February 22. Confirm teacher allocations and any postings.|wi
PO+BO+CA+HR|After the budget meetings, finalize unmet needs.|sp
CO|Complete each scholar’s schedule. Bring a 100% scheduler run to the district check-in on March 27.|sp
CO|Confirm that every scholar has an accurate and appropriate fall schedule.
CO|Change schedules only in the first two weeks of a semester, unless the principal directs otherwise.|se`,
  dr: 1
},
{
  id: "CO-2",
  d: "Counseling",
  k: "Standard operating procedure",
  t: "Refer a scholar to Southeast Career Pathways",
  why: "Referrals arrive on time, and scholars and base schools know the answer before the semester starts.",
  s: `CO|Confirm the scholar fits: at least 16, in the third or fourth year of high school, and at least one semester behind in required credits.
CO|Talk with the scholar and explain that you are making the referral.
CO|Collect the paper application and send it to Southeast Career Pathways.
CO|For second semester: refer from the start of the second marking period to the last Friday of November.|fa
CO|For the next school year: refer from the start of the third marking period to the last Friday of April.|sp
SCP|Review referrals and accept scholars based on open seats.
SCP|Write to families and send base schools a list of accepted and waitlisted scholars. For second semester, by the second Friday of December.|wi
SCP|For the next school year, tell families and base schools by the Friday before Memorial Day.|sp
BS|Before the transfer, see that all grades are on the transcript, any IEP is current and any 504 plan is sent.
SCP|Hold the required orientation. Scholars start on their assigned date.`,
  dr: 1,
  review: 1
},
{
  id: "CO-3",
  d: "Counseling",
  k: "Written process",
  t: "Refer a scholar for counseling support",
  why: "A scholar who needs a counselor gets to one, and someone always knows who is helping.",
  s: `ANY|Find the scholar’s main need in the guide and contact that person or team.
ANY|Share what you have seen, when it started and what has been tried. Share facts, not a diagnosis.
CO|If the need is yours, meet with the scholar and agree on a plan. If it is not, introduce the scholar to the right team.
CO|Tell the person who asked who is helping. Share only what they need to know.
CO|Check back with the scholar to make sure the support is working.`,
  dr: 1,
  must: {"h":"Who can help","intro":"Match the scholar’s main need to the right help.","groups":[["Get help right away",["Immediate danger: call 911","Suicide or self-harm: stay with the scholar and follow BH-1","Threat of violence: follow BH-4"]],["See the school counselor",["Classes, credits and schedules","Graduation and plans after high school","Short-term personal or social concerns"]],["Connect to another team",["Ongoing mental health support: Behavioral Health","Behavior support in school: SEL and MTSS","Disability or 504: Special Education"]]]}
},
{
  id: "CO-4",
  d: "Counseling",
  k: "Standard operating procedure",
  t: "Enroll a scholar in dual enrollment at GRCC",
  why: "Eligible scholars can earn college credit, and families know the costs and expectations first.",
  s: `CO|By March 1, tell all scholars and families about dual enrollment.|sp
CO|Run a report of scholars who qualify: in at least one high school class, with a GPA of 2.5 or higher.|sp
CO|Give the scholar the GRCC application. Go over the student contract, including what happens if they fail or stop attending.
CO|Review the tuition worksheet and send it home. Families pay any cost the district does not cover.
FAM|Return the signed application and contract.
CO|Send the application and transcript to GRCC. Help the scholar choose courses and register.
CO|Email signed contracts and the corrected enrollment list to dualenrollment-earlycollege@grps.org.
CO|Meet with scholars at the start of each semester about coursework, behavior and attendance.|se
CO|Check in monthly or every other month, based on need.|mo
CO|By April 1, remind scholars that books are district property. Books go back to the GRCC bookstore or to the counselor if the store will not take them.|sp`,
  dr: 1,
  review: 1
},
{
  id: "CO-5",
  d: "Counseling",
  k: "Written process",
  t: "Set the counseling plan with the principal",
  why: "The principal and counselors agree each fall on how scholars will be served and keep it on track together.",
  s: `CO+PR|Meet at the start of the year to complete the agreement.|fa
CO+PR|Decide how scholars reach a counselor: by grade, last name, pathway or any counselor.|fa
CO+PR|Name who leads academic, career, and personal and social support.|fa
CO+PR|Agree on how counselors divide their time and when they are available to scholars, families and teachers.|fa
CO+PR|List materials, funding and training needs. Set a regular meeting schedule.|fa
CO+PR|Sign and submit the agreement by the third Friday in September.|fa
CO|Send 504 questions to Special Education, which owns the 504 process.
CO|Invite the counseling director and the Executive Director of CSA to one school counseling meeting each quarter.|qu
CO|Meet as a district department on the fourth Friday of each month, with virtual meetings every two weeks.|mo`,
  dr: 1
},
{
  id: "CO-6",
  d: "Counseling",
  k: "Standard operating procedure",
  t: "Create a personal curriculum",
  why: "A scholar who needs a different path to a diploma gets one that is allowed, approved and recorded.",
  s: `CO|From September 1 to October 31, identify scholars through a credit audit, a teacher’s recommendation or a parent’s request.|fa
CO|Write the plan. For a scholar with an IEP, Special Education writes it with the counselor’s support, as soon as possible.|fa
FAM+CO+PR|Sign the plan. An administrator signs for the school.|fa
CO|Add the scholar to the building’s summary list. Submit the plan to the shared district folder by November 1.|fa
CO|Reserve a time to present to the district committee the week of November 15.|fa
DSI|Sign approved plans. The Deputy Superintendent may name someone to do this.|fa
CO|If a plan is denied, make the changes and submit it again.
CO+RG|Enter approved credits on the transcript. Scan the signed plan into Synergy and file the paper copy in the CA-60.
CO|Second semester, alternative education: submit by February 1. The committee meets by February 15, and credits are entered by March 15.|wi
CO|Second semester, general education: submit by March 1. The committee meets by March 15, and credits are entered by April 15.|sp`,
  dr: 1,
  review: 1
},
{
  id: "CO-7",
  d: "Counseling",
  k: "Standard operating procedure",
  t: "Request early graduation",
  why: "A scholar leaves early only with every requirement met and a plan for what comes next.",
  s: `FAM|Meet with the counselor to talk through the request.
FAM|Complete the form with the reason, the plan after high school, and whether the scholar will join the May ceremony.
CO|Check that all state and GRPS graduation requirements will be met.
CO|Attach the transcript, current schedule and graduation audit.
FAM+CO+PR|Sign and date the form.
CO|Send it to the district office, which records that it was received.
CO|Plan for early final exams if the scholar needs them.`,
  dr: 1,
  review: 1
},
{
  id: "CO-8",
  d: "Counseling",
  k: "Standard operating procedure",
  t: "Run and visit a work-based learning placement",
  why: "Scholars learn on the job in a safe place, make progress and earn their credit.",
  s: `WB|Visit the employer first to set up the placement.
FAM+WB|Review and sign the contract. The scholar uses one approved site for the semester.
WB|Collect signed time sheets every two weeks. Late sheets slow progress toward credit.
WB|Visit the site at least every nine weeks. A certified teacher or coordinator must make the visit.
WB|Check attendance, the training plan and the scholar’s progress.
WB|Ask about any state safety (MIOSHA) inspection in the last five years, any violations and what was fixed. Have the company sign.
WB|Review the safety manual, work rules, lighting, air quality and noise.
WB|Mark each item OK or Action Needed and follow up on every action.
FAM|Talk with the coordinator and get permission before leaving a job.
WB+CO|Confirm hours and grant credit. Keep all placement records in the scholar’s file.`,
  safe: 1,
  dr: 1,
  review: 1
},
{
  id: "CO-9",
  d: "Counseling",
  k: "Standard operating procedure",
  t: "Complete the monthly counseling audit",
  why: "Every school keeps up with the same counseling milestones, and the principal knows where things stand.",
  s: `CO|On the first of the month, open that month’s audit and go over the milestones together.|mo
CO|Do the work in each area: direct services, planning and transitions, responsive services and system support.|mo
CO|Watch grades and the on-track report each marking period. Plan help for scholars who are failing.|qu
CO|Hold a school counseling meeting and upload the agenda to your school’s Google page.|mo
CO|Initial each milestone and note concerns and celebrations.|mo
CO+PR|Sign and date the audit. Every counselor in the building and the head principal sign.|mo
CO|Turn it in by the end of the month.|mo`,
  dr: 1,
  review: 1
},
{
  id: "CO-10",
  d: "Counseling",
  k: "Written process",
  t: "Audit senior credits and plan life after high school",
  why: "Every senior knows whether they are on track and leaves with a plan and the money to start it.",
  s: `CO|Audit each senior’s credits early in the fall and meet one on one about on-track status, FAFSA and plans.|fa
CO|Send a letter home about progress toward graduation.|fa
CO+CV|Keep each senior’s plan up to date in the school’s tab of the district file.|mo
CO+CV|In October, help seniors apply to three to five colleges, including GRCC. Hold a FAFSA night.|fa
CO+CV|Beginning in November, help seniors apply for scholarships and record them in the plan.|fa
CO|In January, audit credits again and act on senior failures.|wi
CO+CV|Before March 1, follow up with seniors who have not finished FAFSA or the Community Foundation scholarship.|wi
CO+CV|In April, finalize plans and meet with off-track seniors about credit recovery.|sp
CO|In May, review graduation details and celebrate each senior’s decision.|sp`,
  dr: 1,
  review: 1
},
{
  id: "CO-11",
  d: "Counseling",
  k: "Standard operating procedure",
  t: "Approve a reduced schedule",
  why: "A shorter schedule is used only when it is best for the scholar and stays within state rules.",
  s: `FAM|Complete the form and give the reason: educational, family or economic need. Scholar and parent sign.
CO|Confirm the scholar is in grades 9 to 12 and will keep at least 80% of the required hours.
CO|Decide with the principal whether it is in the scholar’s best educational interest.
CO+PR|Sign to approve or deny.
CO|Watch the scholar’s progress. If work falls below satisfactory, return the scholar to a full schedule.`,
  dr: 1,
  review: 1
},
{
  id: "CO-12",
  d: "Counseling",
  k: "Standard operating procedure",
  t: "Help a scholar apply to Grand Rapids Learning Center",
  why: "A scholar who is behind on credits can recover them at GRCC and still graduate on time.",
  s: `CO|Check that the scholar is at least 16 and has six required, non-elective credits.
FAM|Finish this year’s GRPS online enrollment. Then complete the application at grcc.edu/grlc.
CO|Send any IEP, 504 plan or personal curriculum in progress. No referral is needed.
CO|Plan the move with care. Credit cannot be given for traditional classes left unfinished.
GL|Interview the scholar and give an answer within 24 hours of the interview.
GL|Tell the base school about the transfer.`,
  dr: 1,
  review: 1
},
{
  id: "CO-13",
  d: "Counseling",
  k: "Written process",
  t: "Complete Educational Development Plans",
  why: "Every scholar in grades 7 to 12 has a plan that connects classes to a future they choose.",
  s: `CO|In October, register scholars in Xello and begin plans. Tell families of older scholars how it works.|fa
CO|Grade 7: help each scholar write a first plan and start a talent portfolio.
CO|Grade 8: review and revise the plan before high school.
CO|Grades 9 to 12: give scholars a chance to review and revise the plan every year.|yr
CO|Cover careers and job openings, needed education, course choices and career and technical education.
CO|Ask families to review and support the plan.
CO|In November, guide scholars in grades 7 to 12, and anyone new to the district, through their plans.|fa
CO|In February, meet with classes and individual scholars to finish middle school plans.|wi`,
  dr: 1,
  review: 1
},
{
  id: "CO-14",
  d: "Counseling",
  k: "Written process",
  t: "Move 8th graders to high school",
  why: "Every 8th grader starts high school with a school, a schedule and a family that knows what to expect.",
  s: `CO|Early in the fall, hold an 8th or 9th grade family meeting about graduation requirements.|fa
CO|In October, review high school options with 8th graders.|fa
CO|In November, explain how to apply to theme schools. Begin each scholar’s transition plan: next school, course requests and career interests.|fa
CO|Send a letter home by the second week of December.|wi
CO|Enter course requests for next year.|wi
CO|In March, arrange high school visits for 8th graders and middle school visits for 5th graders.|sp
CO|In March, help 8th graders who are testing out of a course.|sp
CO|Take part in 8th grade promotion.|sp`,
  dr: 1,
  review: 1
},
{
  id: "CO-15",
  d: "Counseling",
  k: "Written process",
  t: "Decide which team should help a scholar",
  why: "One team takes the lead, and the scholar and family are not sent from office to office.",
  s: `CO|Check for an emergency or safety concern first. If there is one, follow that procedure now.
CO|Ask what is happening and what a good outcome would look like.
CO|Listen to the scholar and family and review supports already in place.
CO|Name the main need that is getting in the way at school.
CO|Choose the best lead: Counseling, Behavioral Health, attendance, SEL and MTSS, or family support. Special Education owns the 504 process.
CO|Confirm that the team accepts and tell the family who has the next step.`,
  dr: 1,
  review: 1
},
{
  id: "OE-1",
  d: "Extended Learning",
  k: "Written process",
  t: "Propose and approve an Extended Day program",
  why: "Programs meet a real need, follow grant rules and fit within each school’s allocation.",
  s: `PR|Identify the need from the School Improvement Plan, Strategic Plan, Section 31a outcomes or local data.
PR|Decide whether GRPS teachers, a community partner or both will meet it. Meet with any vendor before a proposal is sent.
PR|Submit the application in an open window: December 15 to January 31.|wi
PR|Spring window: April 15 to May 31.|sp
PR|Fall window: August 1 to September 15.|su
VN|Provide the intake form, references, line-item budget, liability insurance and W-9.
OE|Check that the packet is complete, the costs are allowed and the four pillars are included.
XD|Give vendor-run and high-cost proposals a second, executive-level review.
CA|Compare the school’s proposals with its allotment. Prioritize or trim if they go over.
PO+CU+HR+BO|Complete department sign-offs.
OE+PO|Approve programs up to $10,000. The Executive Director of CSA also signs from $10,001 to $32,305.
XD+PO|At $32,306 and above, send the program to the Finance Committee and the full Board of Education for approval.
OE|Tell each applicant and principal in writing: Approved, Review and Resubmit, or Denied. Approval can take up to two months, and no timeline is promised.`,
  dr: 1
},
{
  id: "OE-2",
  d: "Extended Learning",
  k: "Standard operating procedure",
  t: "Clear a vendor to start",
  why: "No program begins until the agreement is signed and every adult is cleared to work with scholars.",
  s: `OE|Draft the agreement (MOU) from the approved proposal. Include a not-to-exceed amount for each school.
LG+VN|Review the agreement.
VN+XD|Sign the agreement. Programs of $32,306 or more wait for Board approval first.
OE|Send signed copies to the vendor, Legal, and Evaluation and Research.
VN|Have every owner and employee who will work with scholars complete a criminal history authorization.
HR|Run the ICHAT check, with fingerprinting when necessary. Have satisfactory results on file before anyone is assigned.
OE|Confirm program approval, the signed agreement and any Board approval before the first day. Services before then are not paid.
PR|Welcome the vendor and confirm schedule, space and attendance tracking.`,
  dr: 1
},
{
  id: "OE-3",
  d: "Extended Learning",
  k: "Standard operating procedure",
  t: "Monitor programs and pay invoices",
  why: "The district pays only for services scholars received, with records ready for an audit.",
  s: `OE|Observe every program at least once each cycle. Visits may be unannounced.
PR|Check on the program at the start, middle and end.
VN|Send the invoice to Extended Learning first, within 30 days of service, with the submission checklist.
VN|Attach staff names, roles, rates and hours; attendance for every date; time and effort records; lesson plans; and any supply inventory.
OE|Check the invoice against the agreement. Administrative costs, indirect costs and tax are not allowed.
OE|Return an incomplete invoice within five business days.
OE|Send approved invoices to Purchasing.
OE|Make program purchases through this office. Label and inventory equipment as district property.`,
  dr: 1
},
{
  id: "OE-4",
  d: "Extended Learning",
  k: "Standard operating procedure",
  t: "Cancel LOOP for bad weather",
  why: "When weather turns, every LOOP scholar gets home safely and every site is accounted for.",
  s: `SU|Decide whether to cancel after-school activities, before noon if possible. Only the Superintendent can cancel them. If GRPS is closed for weather, there is no LOOP that day.
OE|Contact Communications to notify LOOP families.
FAM|Check local radio and TV for closing announcements.
OE|Call the principal or secretary at each LOOP site and each LOOP site coordinator.
VN|Follow your agency’s protocol and notify your own site staff.
SC|Call LOOP families.
SC|See that bus riders, walkers and scholars picked up by family have all left the building.
SC|Tell the main office, principal or security about any scholar still there. Never leave scholars unsupervised.
SC|Call Extended Learning for final clearance when every scholar has gone.
OE|Log each site’s clearance. Then report to Public Safety and the Executive Director of CSA.`,
  safe: 1,
  dr: 1,
  main: 1,
  conf: "Confirmed for LOOP",
  note: "This procedure covers LOOP only. It does not cover other Extended Day programs."
},
{
  id: "FC-1",
  d: "Family & Community Engagement",
  k: "Standard operating procedure",
  t: "Publish Power Parent Magazine each month",
  why: "Families find a fresh, correct issue every month, and the newsletter goes out on time.",
  s: `FE|Create the first article. Set its Issue (month) and School Year.|mo
FE|Use “New Draft” or “Copy to a new draft” for the rest. Replace the title and text and check every copied setting.|mo
FE|Choose Headline for the one lead article and Video for a video article. Leave Modules blank for all others.|mo
FE|Add an approved featured image to every article, near 1280 by 800 pixels. Upload images; do not link to them on other sites.|mo
FE|Write a short summary in the Excerpt box. Use the title once and keep headings in order.|mo
FE|Get permission before using another organization’s words or pictures. You can also write your own and link to the source.|mo
FE|Preview each article on a wide screen and a phone.|mo
FE|Publish the Headline before the 4th. This publishes the whole issue. If it is late, the newsletter is not sent.|mo
FE|If you need more time, email the website manager before the 4th.|mo
FE|Open the live issue and check every article and link.|mo`,
  dr: 1
},
{
  id: "FC-2",
  d: "Family & Community Engagement",
  k: "Standard operating procedure",
  t: "Post an event on the family calendar",
  why: "Schools and partners can share events with families, and every event is checked before it appears.",
  s: `RQ|Fill in the event form at parents.grps.org/submit-an-event. An email confirms it was received.
FE|Open the link in the email sent to parentengagement@grps.org.
FE|Check and edit the event. Then publish it or move it to the trash.
RQ|Get an email with a link when the event is published.
FE|For events added without the form, enter a contact email before the event date.
RQ|Get a follow-up email the morning after the event.`,
  dr: 1,
  review: 1
},
{
  id: "FC-3",
  d: "Family & Community Engagement",
  k: "Written process",
  t: "Turn family feedback into action",
  why: "Families hear back about what they told us, and the same concerns do not keep returning.",
  s: `FE|Record the concern, where it came from, the date and any follow-up needed. Protect the family’s privacy.
FE|Sort it: what needs an answer now, what keeps coming up and which department is responsible.
FE|Send each item to the right department with a clear request and a date to respond.
DP|Record the action taken, the decision, or why nothing will change.
FE+DP|Tell families what we heard and what we are doing.
FE|Summarize the themes for leaders and use them to improve services.`,
  dr: 1
},
{
  id: "FC-4",
  d: "Family & Community Engagement",
  k: "Written process",
  t: "Support Parent Action Leaders (PALs)",
  why: "Every school has a parent leader who carries family voice to the district and brings information back.",
  s: `PR|Choose the school’s PAL from the parents who apply.
FE|Hold the required welcome meeting in September. Go over the guide, paperwork and calendar.|fa
PAL|Introduce yourself to families and staff. Meet with school leaders every month.|mo
FE|Offer seven more meetings through the year, morning and evening. Each PAL attends at least four.
PAL|Share district news with families and bring their ideas and concerns to PAL meetings.|mo
PAL|Send a report four times a year.|qu
FE|Talk with each PAL one on one in winter and again in spring.|se
FE|Confirm meetings and reports. Then process stipends in December and June.|se`,
  dr: 1,
  review: 1
},
{
  id: "FC-5",
  d: "Family & Community Engagement",
  k: "Written process",
  t: "Plan a family event",
  why: "Events are approved, welcoming to every family and tied to what scholars are learning.",
  s: `EVL|Name the purpose and the learning goal. Choose a time and place that work for families.
EVL|If Title I or 31a will pay, complete the pre-authorization form: date, costs, funding source, expected attendance, academic reason and agenda. The principal signs.
PO|Review the request before any money is spent.
EVL|Contact the English Learner department at least two weeks ahead for language support.
EVL|Send the event to the family calendar at parents.grps.org/submit-an-event.
FE|Check the event and publish it.
EVL|Hold the event. Plan for families and staff to do something together, not only listen.
EVL|Keep the agenda, sign-in sheet and family feedback.`,
  dr: 1
},
{
  id: "FC-6",
  d: "Family & Community Engagement",
  k: "Written process",
  t: "Respond to a new community partner",
  why: "Partners get a clear answer, and each partnership meets a real district need.",
  s: `FE|Record what the partner offers and whom it is for.
FE|Name the GRPS need or outcome it would address.
FE|Check whether a similar program or partnership already exists.
FE|Find the likely owner and anyone who must review it.
FE|Send it on for approval or explain why it is declined or redirected.`,
  dr: 1,
  review: 1
},
{
  id: "SF-1",
  d: "State & Federal Programs",
  k: "Standard operating procedure",
  t: "Hold the Title I Annual Meeting",
  why: "Parents learn about their school’s Title I program and their rights, and the school can show that the meeting happened.",
  s: `TS|Choose a date and time that work for parents. The meeting must happen by October 15 each year. It can be the same evening as Open House, depending on the agenda.
TS|Prepare a flyer with the place, date, time and agenda items. Post it at least 72 hours ahead.
TS|Use the district agenda and presentation template. Cover every area listed under “What the meeting must cover.”
TS|Hold the meeting in person. Collect a sign-in sheet that shows parents attended.
TS|Review the School-Parent Compact and the Parent and Family Engagement Policy.
TS|Take minutes that cover the agenda, the compact and the policy.
TS|Collect evaluations from parents.
TS|Upload all seven items on the checklist to the school’s Title I folder by October 31.
PO|Check each folder and follow up on anything missing.`,
  dr: 1,
  must: {"h":"What the meeting must cover","intro":"Federal law (ESSA Section 1116) requires the meeting to explain the school’s part in Title I, the program’s requirements and the right of parents to be involved. Cover each area below.","groups":[["Title I overview",["What Title I is, its purpose and its goals","Who receives services: schoolwide or targeted assistance","Michigan’s accountability system"]],["Title I at this school",["What Title I pays for this year","Title I parent funds and how families want them used","How Title I supports the School Improvement Plan","Curriculum, tests and expected proficiency levels","The school report card and how to get a copy","School improvement status and supports"]],["Parent rights and engagement",["The right of parents to be involved and ways to take part","The Parent and Family Engagement Plan","The School-Parent Compact","Staff qualifications and the right of parents to know them","Notices families will receive this year","Time for questions"]]]}
},
{
  id: "SF-2",
  d: "State & Federal Programs",
  k: "Standard operating procedure",
  t: "Review a grant expense before spending",
  why: "Every grant dollar is allowed, tied to a need and backed by records before the money is committed.",
  s: `RQ|Before you commit any money, describe the need, the expense and who will benefit.
RQ|Show where the need appears in the school’s needs assessment or improvement plan.
PO|Choose the funding source whose purpose fits: for example, Title I, Title II, Title III, Title IV or Section 31a.
PO|Check the expense against the state’s allowable use chart and that grant’s limits.
PO|Ask: Is it allowed, necessary, aligned, reasonable, documented and sustainable?
PO+BO|Confirm that it adds to what the district must already provide and does not replace it. Confirm the account code.
PO|Record the decision, any conditions and the records to keep. Tell the person who asked.
RQ|Spend only after approval and send in the records.`,
  dr: 1
},
{
  id: "SF-3",
  d: "State & Federal Programs",
  k: "Standard operating procedure",
  t: "Keep grant-funded activity logs",
  why: "The district can show that people paid with grant money did the work the grant pays for.",
  s: `PO+BO|Identify staff paid wholly or partly with federal funds. Give each person an assigned Google spreadsheet.|su
EMP|Extended Learning staff: use your department’s approved log instead. Everyone else: open the tab for the week. Enter your name and building.|wk
EMP|Use a new row each time the work changes. Enter the start time, end time, activity and who received the service.|wk
EMP|Record the work you did, not the work you planned. Never enter a scholar’s name, initials or number.|wk
EMP|Add a note when you choose “Other Work Activities.”|wk
EMP|Review and finish the log by the last working day of the week.|wk
SUP|Check that the log is complete, reasonable and matches the job. Ask for corrections. No other approval is needed.|wk
PO+BO|Each quarter, compare logged time with each person’s funding. Adjust duties or funding if they do not match.|qu
PO|Keep reviewed logs with the grant records.`,
  dr: 1
},
{
  id: "BH-5",
  d: "Behavioral Health",
  k: "Written process",
  t: "Refer a scholar to Behavioral Health",
  why: "A scholar who is struggling is connected to the right care, and someone owns the next step.",
  s: `SS2|Check for immediate danger first. If there is any, call 911. For suicide or self-harm, follow BH-1.
SS2|Describe what you have seen and how it affects the scholar at school. Share facts, not a diagnosis.
SS2|Talk with the scholar and family and note what has already been tried.
SS2|Contact the school’s Mental Health Support Team member, or Behavioral Health at (616) 819-1773 or behavioralhealth@grps.org.
MHT|Decide on the best lead: Behavioral Health, Counseling, attendance, SEL and MTSS, or family support.
MHT|Get a signed release before talking with outside providers.
MHT|Introduce the scholar and family to the person who will help. Do not just pass along a name.
MHT|Tell the person who referred that the scholar is connected. Share only what they need to know.`,
  safe: 1,
  dr: 1
},
{
  id: "BH-6",
  d: "Behavioral Health",
  k: "Standard operating procedure",
  t: "Respond to an urgent behavioral health concern",
  why: "Staff know whom to call in the first minutes, during and after the school day.",
  s: `ANY|Stay with the scholar. Stay calm.
ANY|If anyone is in immediate danger, call 911. Say that this is a mental health crisis. Ask for an ambulance for an overdose or suicide attempt.
ANY|For suicide or self-harm, follow BH-1 or BH-2. For a threat to others, follow BH-4. For suspected abuse or neglect, make the required report.
ANY|During school hours, call the main office and Behavioral Health at (616) 819-1773.
ANY|After hours or if you are unsure, call Network180 at (616) 336-3909 any time. You can also call or text 988. If the person cannot travel, the mobile crisis team is at (616) 333-1000.
AD|Contact the parent or guardian.
MHT|Take over from the staff member in person and decide on the next step.
MHT|Record what happened in the confidential health record. Follow up with the scholar.`,
  safe: 1,
  dr: 1
},
{
  id: "SEL-5",
  d: "Social Emotional Learning",
  k: "Written process",
  t: "Request SEL support for a school",
  why: "A school that asks for help gets the right kind, with a plan to see if it worked.",
  s: `PR|Describe the need, what you want to change and what the school is doing now.
SL|Decide whether the need is schoolwide, for a small group, for one scholar, or about training or materials.
SL|Match it to a support: restorative practices, classroom coaching, PBIS+ team support, training, bullying prevention or data help.
SL+PR|Agree on who will do what, how often and for how long.
SL|Provide the support.
SL+PR|Check the measure you chose, such as referrals, attendance or survey results. Continue, change or end the support.`,
  dr: 1
},
{
  id: "SEL-6",
  d: "Social Emotional Learning",
  k: "Written process",
  t: "Align SEL supports with MTSS",
  why: "Schools use one system, so scholars get the right level of support and nothing is done twice.",
  s: `SG|Name the skill or condition scholars need help with.
SG|Check first whether Tier 1 is in place for everyone: weekly SEL lessons and clear expectations.
SG|List current SEL and behavior supports by tier. Look for gaps and overlap.
SG+SL|Choose the support and how intense it should be.
SG|Name an owner, how often it happens, the measure and the date to review it.
SG|Review the data monthly, with a deeper look each quarter.|mo
SG+SL|Continue, adjust or increase support based on how scholars respond.
SL|Help the PBIS+ team complete the Tiered Fidelity Inventory twice a year.|se`,
  dr: 1
},
{
  id: "SEL-7",
  d: "Social Emotional Learning",
  k: "Written process",
  t: "Plan a school’s SEL support from scholar surveys",
  why: "What scholars tell us about their school leads to changes they can feel.",
  s: `TT|Read the survey results. List two or three key findings, including differences between groups of scholars.
TT|Ask why. Look at adult practices, systems and uneven use across classrooms. Find evidence.
TT|Choose one or two schoolwide strategies that focus on what adults will do. Connect them to MTSS, PBIS+ and SEL.
TT|Write the plan: action, person, timeline, resources and how you will check that it is happening.
TT+SL|Name the training or support staff will need.
TT|Set review dates and use walkthroughs and Synergy data to check progress.
TT|Adjust the plan and note what you learned for the next survey.`,
  dr: 1
},
{
  id: "SS-11",
  d: "Summer School",
  k: "Written process",
  t: "Get a summer site ready to open",
  why: "On the first day, every building is staffed, stocked and safe, and families know where to go.",
  s: `CA+SP|Walk through each site with its summer administrator in May.|sp
SP|Submit the building use form and tell security the dates and hours.|sp
AD|Confirm staff, class lists and rooms.|sp
AD|Confirm supply kits, devices and curriculum materials are in classrooms.|sp
SP|Confirm meals with Nutrition Services and routes with Dean Transportation.|sp
AD|Confirm that partners and vendors are cleared and post playground supervision signs.|sp
SP|Set up Open House: flyers, tables, name tags, bus questions and a caregiver survey.|sp
AD|Go over arrival, dismissal, attendance and emergency plans with staff.|sp
SP+AD|Settle anything unfinished before the first day.|sp
FT|Make the final decision that the site is ready to open.|sp`,
  dr: 1
},
{
  id: "SS-12",
  d: "Summer School",
  k: "Written process",
  t: "Monitor the summer program",
  why: "Problems are fixed while scholars are still here, and results are ready for next year’s plan.",
  s: `TE|Give the required pre-test in the first days.|su
AD|Check attendance and follow up on absences.|su
TE|Watch progress daily, review digital lesson reports each week, and help scholars who are stuck.|su
AE|Observe programs at each site and record what you see.|su
CA|Coach summer administrators and hold regular check-ins.|su
CT|Review attendance and problems across sites and fix what you can now.|su
AE|Survey staff, scholars and families near the end. Keep the survey open for two weeks.|su
TE|Give the post-test.|su
AE|Combine attendance, test, survey and observation results in the final report.|fa
CT|Use the findings to plan next summer.|fa`,
  dr: 1
}
];
