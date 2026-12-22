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

![Seven internal HR employees rated check-in and check-out ease on a five-point scale. We developed interview questions with Operations based on customer feedback about loading delays.](../src/assets/raseed/research-plan.webp)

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

### Survey results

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

## A consistent look across Rasd

We used Saudi Arabia’s Unified Platforms Code as a reference for colours, typography and icons while keeping Rasd’s visual identity.

The Colours tab combines Rasd blue, secondary cyan (#00B7C8), neutrals and semantic colours. Typography comes next. Buttons, badges and inputs lead into feedback sheets, face scans and attendance cards. The full Figma board opens separately.

![Rasd’s Figma style guide with colour palettes, typography, icons and reusable UI components](../src/assets/raseed/style-guide.webp)

On the home screen, the same card shows when to check in, confirm presence or check out. We kept the shift and break times visible as the action changed.

## Clearer check-ins and feedback

We split the redesign into interface updates, research-led changes and ideas for review.

**Visual updates**
We adjusted spacing, removed repeated headings and clarified icons.

**Research-led changes**
We revised sign-in, navigation and feedback during check-in.

**Ideas for review**
Custom schedules, dark mode and tablet layouts needed further discussion.

### Explaining the wait during check-in

On weak connections, employees couldn’t tell if Rasd was still finding their location.

![Rasd home screen showing the check-in action](../src/assets/raseed/check-in.gif)

**While locating**
A message explains the possible delay and gives employees a way to cancel.

**Before confirming**
The map shows the branch name and address so employees can spot a mismatch.

### Feedback messages

We used bottom sheets throughout Rasd to confirm success, explain errors and warn employees when something needed their attention.

![Animated examples of feedback messages in the Rasd app](../src/assets/raseed/feedback-messages.gif)

Examples of feedback messages in Rasd.

### One starting point for sign-in

We labelled the sign-in options on the opening screen, including Nafath and unified login.

![Opening screen with three labelled routes and their sign-in screens](../src/assets/raseed/ui-login.webp)

### One home screen that adapts throughout the working day

Instead of displaying the same actions throughout the day, the redesigned home screen adapts to the employee’s current attendance state, presenting the relevant action at the right time.

![Original Rasd home screen](../src/assets/raseed/home-before.webp)

![Check-in, presence confirmation, check-out and workday completed](../src/assets/raseed/home-after.webp)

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

## Rasd after launch

After the mobile update went live, Operations reported fewer customer complaints. During Hajj, Holy Makkah Municipality employees used Rasd to register attendance near the Grand Mosque. The municipality shared positive feedback on how smoothly employees used the app during the season.

![Holy Makkah Municipality](../src/assets/raseed/amana-logo.svg)

![Illustration of a decline in customer support complaints](../src/assets/raseed/support-feedback.webp)

Illustration of the trend reported by Operations. Complaint counts were unavailable.

### What I’d do differently

**Broaden the research**
I’d survey employees across client sites and shifts, asking about specific moments such as returning from approved time away or checking in at an assigned site.

**Establish a baseline**
Before launch, I’d use app analytics and tagged support tickets to record check-in completion, location retries and complaints per 1,000 attempts.

**Test and measure the redesign**
I’d run task-based usability tests on the new flows, then track the same metrics after launch. I’d review the results with Product and Engineering to prioritise fixes by user impact and effort.
