# Redesigning Rasd Attendance to address everyday usability challenges

Employee feedback, customer complaints and Saudi design standards shaped the redesign.

WOSS · UI/UX Designer · 2025 · HR&attendance

## An established product with evolving needs

Rasd Attendance by WOSS lets employees in Saudi Arabia clock in by phone instead of using fingerprint scanners. We redesigned the app to meet changing customer needs and stay competitive.

![Original Rasd screens showing onboarding, sign-in, daily attendance, request types and a request form](../src/assets/raseed/original-app.webp)

### What triggered the redesign?

**An outdated interface**
The existing visual design needed an update, and there was no established design system to maintain consistency across the app.

**Customer complaints**
Our operations team reported usability issues, particularly around loading states and the lack of feedback during certain actions.

**Saudi design standards**
WOSS aimed to align the app with Saudi Arabia’s Unified Platforms Code while maintaining Rasd’s visual identity.

## My contribution to the redesign

We set out to simplify daily check-ins, improve employee satisfaction and give developers reusable components across Rasd.

**Research planning**
I prepared the research plan and survey, then worked with Operations on the interview questions. Eng. Nermin, my senior designer, reviewed the materials.

**Research synthesis**
We reviewed the themes she identified and decided which issues to address.

**UI design**
We documented the existing flows and co-designed the screens using the style guide and component library Eng. Nermin started.

**Final presentation**
I prepared the presentation linking research findings to our design decisions.

## Planning the research

Operations had heard from customers who were left waiting while Rasd loaded. We wanted to know where employees got stuck, what happened next and what they would change.

**Research scope**
We mapped the questions to daily tasks, from signing in and recording attendance to checking the calendar, submitting requests and receiving alerts.

**Participant selection**
We couldn’t reach external clients for the survey, so we invited colleagues who already used Rasd. Seven people from our internal HR team responded. Their answers reflect one team’s experience.

**Employee survey**
We used the same questions across the team to compare how employees rated each task. Open questions gave them room to describe problems in their own words.

**Stakeholder interviews**
We shaped the interview questions with Operations because they heard directly from customers. Reports of slow loading helped us focus on what employees saw while waiting.

**Question design**
We asked about habits before ratings. For sign-in, we asked which method employees used most, how easy it was and what difficulties they encountered.

![Seven internal HR employees rated check-in and check-out ease on a five-point scale. We developed interview questions with Operations based on customer feedback about loading delays.](../src/assets/raseed/research-plan.webp)

### Survey responses translated from Arabic

**Which sign-in method do you use most?**

- Fingerprint (quick sign-in) — 5
- Email and password — 1
- Both — 1

**How easy is it to sign in using your preferred method?**

- 1 — 0
- 2 — 0
- 3 — 0
- 4 — 1
- 5 — 6

**What difficulties did you have signing in?**

- Left a comment — 1
- Left blank — 6

“I haven’t had any trouble since the latest update.”

**How easy is it to check in and out?**

- 1 — 0
- 2 — 1
- 3 — 0
- 4 — 0
- 5 — 6

**Did you have trouble confirming your presence during a shift?**

- Yes — 1
- No — 2
- I haven’t used this feature — 4

**What happened when you tried to confirm your presence?**

- Left a comment — 2
- Left blank — 5

“I had no trouble, but the app showed Buraydah while I was in Mecca.”

“Sometimes it doesn’t work on the first try.”

**Do the daily and monthly calendars make it easy to track your attendance status?**

- Yes — 6
- No — 1

**Did you have trouble submitting requests?**

- Yes — 1
- No — 5
- Request creation was disabled — 1

**What difficulties did you have creating or reviewing requests?**

- Left a comment — 1
- Left blank — 6

“I can’t request permission to step out or take leave through the app.”

**How effective are alerts and notifications at keeping you informed?**

- 1 — 1
- 2 — 1
- 3 — 2
- 4 — 0
- 5 — 3

**Do alerts arrive at the right time?**

- Yes — 4
- No — 3

**What would you add or improve?**

- Left a comment — 1
- Left blank — 6

“I’d like landscape mode. Some parts of the app don’t display properly on my tablet.”

### Research insights

We paired ratings with comments from seven internal HR users to decide what to keep and where employees needed more control.

**5/7 · Fingerprint sign-in**
Fingerprint was the most common sign-in method in our sample.

Design direction — Keep fingerprint sign-in visible beside the password option.

**3/7 · Reminder timing**
Alerts arrived at the wrong time for some employees, even within the same team.

Design direction — Let employees set separate reminders for check-in and check-out.

**2/7 · Presence checks**
One employee saw the wrong city. Another sometimes needed a second attempt.

Design direction — Show when Rasd is locating the employee, then display the branch and address for review.

## A shared style guide and component library

We used Saudi Arabia’s Unified Platforms Code as a reference for colours, typography and icons while keeping Rasd’s visual identity.

The Colours tab combines Rasd blue, secondary cyan (#00B7C8), neutrals and semantic colours. Typography comes next. Buttons, badges and inputs lead into feedback sheets, face scans and attendance cards. The full Figma board opens separately.

![Rasd’s Figma style guide with colour palettes, typography, icons and reusable UI components](../src/assets/raseed/style-guide.webp)

On the home screen, the same card shows when to check in, confirm presence or check out. We kept the shift and break times visible as the action changed.

## From customer complaints to clearer feedback

We split the redesign into interface updates, research-led changes and ideas for review.

**Visual updates**
We adjusted spacing, removed repeated headings and clarified icons.

**Research-led changes**
We revised sign-in, navigation and feedback during check-in.

**Ideas for review**
Custom schedules, dark mode and tablet layouts needed further discussion.

### Explaining the wait during check-in

On weak connections, employees couldn’t tell if Rasd was still finding their location.

![Branch map and address alongside the locating message and Cancel action](../src/assets/raseed/ui-location.webp)

**While locating**
A message explains the possible delay and gives employees a way to cancel.

**Before confirming**
The map shows the branch name and address so employees can spot a mismatch.

### Giving each message a clear next step

We used bottom sheets to explain what happened and what employees could do next.

![Request types, form and confirmation after submission](../src/assets/raseed/gallery/submit.webp)

**Sign-in errors**
An error explains when the username or password is incorrect.

**Account warnings**
A warning flags a different account before quick login is enabled.

**Request confirmations**
A success message confirms that the request was sent.

**App updates**
An update notice links directly to the update action.

**Attendance reminders**
A prompt takes employees to their reminder settings.

### One starting point for sign-in

We labelled the sign-in options on the opening screen, including Nafath and unified login.

![Opening screen with three labelled routes and their sign-in screens](../src/assets/raseed/ui-login.webp)

### Checking password requirements as you type

During a reset, the checklist shows which rules the new password meets and what’s missing.

![Recovery email, verification code and live password checklist](../src/assets/raseed/gallery/password.webp)

### One home screen for the working day

The main action changes from check-in to presence confirmation and then check-out.

![Placeholder for Original and redesigned home screens at the same scale](../src/assets/raseed/slots/comparison.svg)

Shift hours sit above the daily record. The bottom bar links to attendance and requests.

## Where we drew the line on custom schedules

We explored letting each company choose its own working days and hours.

**Value**
Companies could match attendance rules to their own working week.

**Technical constraint**
Engineering explained that this would require major database changes.

**Decision**
We deferred custom schedules. Employees can still view their assigned hours.

### Working with one internal team

Our HR team surfaced specific problems. We couldn’t tell how often clients faced them.

## What operations heard after launch

After the mobile update went live, operations reported fewer customer complaints.

![Placeholder for Released check-in and attendance log in a paired device mockup](../src/assets/raseed/slots/release.svg)

We had no before-and-after counts to measure the change or tie it to a specific feature.

### What I’d do differently

**Test with client teams**
I’d watch employees at different companies clock in and compare their experience with HR’s.

**Measure before release**
I’d work with operations to track complaint counts by task before and after each release.

### Further opportunities

I’d test the new flows, explore tablet layouts and dark mode, and revisit custom schedules.
