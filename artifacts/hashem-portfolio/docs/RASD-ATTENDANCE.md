# Redesigning Rasd Attendance around everyday employee tasks

I planned the research and worked with a senior designer to redesign how employees sign in, check their hours and record attendance. The update is now live.

World of System & Software · Mid-level Designer · 2 designers · February 2025

## Revisiting Rasd after launch

Rasd is a mobile attendance app for organisations in Saudi Arabia. It allows employees to clock in and out from their phones instead of using a fingerprint scanner at the workplace.

As customer requirements evolved, Rasd needed to keep pace. The team wanted to understand where the existing app was getting in the way of everyday tasks and what needed to change to keep the product competitive.

The brief covered usability, performance and visual design. We also needed a shared set of components for developers that followed Saudi Arabia’s unified platforms code while retaining Rasd’s visual identity.

![Placeholder for Sign-in, home and requests with navigation issues marked](../src/assets/raseed/slots/audit.svg)

## How we split the work

Nermin, the senior designer, and I started by documenting the existing app screen by screen.

I put together the research plan, designed the employee survey and wrote the interview questions for HR and development. Nermin identified the key findings, and we reviewed them together to decide what to change.

Nermin built the foundations of the design system. We designed the screens together, and I prepared the final presentation connecting the research findings to the proposed changes.

![Placeholder for Research plan, survey and interview guide with private details removed](../src/assets/raseed/slots/research.svg)

## What the ease ratings missed

Seven members of our internal HR team responded to the survey. They used Rasd themselves. We couldn’t reach external customers for the survey, so we couldn’t tell how common these issues were across other organisations.

We reviewed the responses alongside Hotjar data and interviews with HR and development.

Six of the seven respondents gave check-in and check-out the highest ease rating. Yet when asked about challenges with clocking in, four said they had never used the feature. That made it difficult to judge the experience from the rating alone.

**How easy is it to use the attendance feature (check-in, check-out)?**

- 1 — 0
- 2 — 1
- 3 — 0
- 4 — 0
- 5 — 6

**Did you face any challenges using the attendance feature (clock in)?**

- I have not used the feature before — 4
- No — 2
- Yes — 1

In their written responses, HR team members described seeing the wrong city or having to try again to clock in. On a weak connection, the app could appear unresponsive.

## Challenges and design trade-offs

The review also uncovered issues beyond attendance. Employees had trouble finding sign-out in the side menu. In request forms, required fields were unclear and the confirmation was easy to miss.

We grouped the work into three areas. The visual update covered spacing, repeated headings and unclear icons. Research findings guided changes to specific tasks, including sign-in and location confirmation. New ideas went into a separate list for review with business and development.

### Working with feedback from one team

The survey gave us specific problems to investigate, including failed check-ins. With responses from one internal team, we couldn’t rank those problems by how often they affected customers. I’d want to check whether employees at client companies run into the same issues before setting broader priorities.

### Why we postponed custom work schedules

We considered letting each company set its own working days and hours. The engineering team explained that supporting different schedules across companies would require substantial changes to the database.

We agreed to defer custom schedules. The release focused on how employees view their existing hours and record attendance.

## From signing in to confirming a branch

The redesigned flow starts with a choice of sign-in methods. Once inside, employees can review their hours and start a check-in from the same screen.

### Finding the right way in

The quick login icon was difficult to recognise. We brought the three entry points together on the opening screen and labelled each one. Employees can sign in through Nafath or their organisation, and visitors have a separate option.

![Opening screen with three labelled routes and their sign-in screens](../src/assets/raseed/ui-login.webp)

### Checking today’s hours

The home screen shows shift hours and the check-in button above today’s attendance record. We moved frequently used destinations from the side menu to the bottom navigation.

![Placeholder for Original and redesigned home screens at the same scale](../src/assets/raseed/slots/comparison.svg)

### Confirming the branch

While Rasd is locating the employee, a message explains that a slow connection may cause a delay and offers the option to cancel. Once the location is available, the map shows the branch name and street address so the employee can check both before confirming.

![Branch map and address alongside the locating message and Cancel action](../src/assets/raseed/ui-location.webp)

### Preparing the components for handoff

We adapted the Saudi unified platforms code to Rasd’s visual identity and documented button and input states. One example is password setup, where the checklist updates as each requirement is met.

![Button and input states in the Rasd design system](../src/assets/raseed/design-system.webp)

## Operations reported fewer customer complaints after launch

The changes shipped in the mobile app. After the release, our operations team, who work directly with customers, told us they were receiving fewer complaints.

![Placeholder for Released check-in and attendance log in a paired device mockup](../src/assets/raseed/slots/release.svg)

We didn’t have complaint counts from before and after the release, so we couldn’t quantify the change or tell which issues had become less frequent.

For a follow-up, I’d ask employees at client companies to walk me through a typical check-in. I’d compare where they get stuck with the issues our HR team reported.
