# Redesigning Rasd Attendance to address everyday usability challenges

Employee feedback, customer complaints and Saudi design standards shaped the redesign.

WOSS · UI/UX Designer · 2025 · HR&attendance

## An established product with evolving needs

Rasd Attendance is a mobile attendance management app by WOSS that provides organisations across Saudi Arabia with an alternative to traditional fingerprint attendance systems.

As customer needs evolved, we revisited the existing experience to identify opportunities for improvement and maintain the product’s competitiveness.

![Original Rasd screens showing onboarding, sign-in, daily attendance, request types and a request form](../src/assets/raseed/original-app.webp)

### What triggered the redesign?

**An outdated interface**
The existing visual design needed an update, and there was no established design system to maintain consistency across the app.

**Customer complaints**
Our operations team reported usability issues, particularly around loading states and the lack of feedback during certain actions.

**Saudi design standards**
WOSS aimed to align the app with Saudi Arabia’s Unified Platforms Code while maintaining Rasd’s visual identity.

### Project objectives

We aimed to make daily tasks easier, improve satisfaction and give developers reusable components.

## Working within a two-designer team

Nermin, our senior designer, and I started by documenting the existing screens and flows.

**Research planning**
I wrote the research plan, employee survey and stakeholder interview questions.

**Making sense of the findings**
Nermin identified the themes. We reviewed them together.

**Screen design**
Nermin built the design system foundations. We designed the screens together.

**Final presentation**
I prepared the presentation linking research findings to our design decisions.

![Placeholder for Research plan, survey and interview guide with private details removed](../src/assets/raseed/slots/research.svg)

## What the survey ratings missed

Seven members of our internal HR team answered the survey. All seven used Rasd.

**Employee survey**
I asked about login habits, attendance, requests and notifications.

**Hotjar**
We reviewed how people used the existing app.

**Stakeholder interviews**
We spoke with HR and development about day-to-day issues and technical constraints.

**5 of 7** Relied on fingerprint login

**6 of 7** Found the calendar easy to use

**3 of 7** Reported poorly timed notifications

Six gave attendance the highest ease rating, yet four said they had never used clock-in.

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

We couldn’t survey clients, so these ratings reflect one internal team.

### Where the experience fell short

**Navigation**
The quick login icon was unclear. Employees struggled to find sign-out in the side menu.

**Location and connectivity**
HR reported wrong locations and failed check-ins on the original app.

**Requests and alerts**
Required fields were unclear, confirmations easy to miss and some reminders poorly timed.

## Adapting Saudi standards to Rasd

We applied Saudi Arabia’s Unified Platforms Code to Rasd’s own colours and interface patterns.

![Button and input states in the Rasd design system](../src/assets/raseed/design-system.webp)

We documented button and input states so developers could reuse the same patterns across flows.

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
