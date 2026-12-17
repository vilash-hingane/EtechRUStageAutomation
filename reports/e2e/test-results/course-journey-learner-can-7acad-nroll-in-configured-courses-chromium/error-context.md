# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: course-journey.spec.ts >> learner can open and enroll in configured courses
- Location: tests\course-journey.spec.ts:6:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/course\/view\.php\?id=2966(?:&|$)/
Received string:  "https://stage.etechru.com/enrol/index.php?id=2966"
Timeout: 10000ms

Call log:
  - Expect "toHaveURL" with timeout 10000ms
    23 × locator resolved to <html dir="ltr" lang="en" xml:lang="en" class="html yui3-js-enabled">…</html>
       - unexpected value "https://stage.etechru.com/enrol/index.php?id=2966"

```

```yaml
- link "Skip to navigation ":
  - /url: "#main-navigation"
- link "Skip to search form ":
  - /url: "#themeskipto-search"
- link "Skip to profile ":
  - /url: "#themeskipto-login"
- link "Skip to main content ":
  - /url: "#maincontent"
- link "Skip to accessibility options ":
  - /url: "#acsb-menu_launcher"
- link "Skip to footer ":
  - /url: "#footer"
- link "Skip accessibility options ":
  - /url: "#skip_acsb-menu"
- banner:
  - link "Etech Remarkable University":
    - /url: https://stage.etechru.com/
    - img "Etech Remarkable University"
  - list:
    - listitem: Quick Links 
  - list "?":
    - listitem:
      - link "Knowledge Base":
        - /url: https://kb.etechru.com/
  - button "Show notification window with 322 new notifications": Notifications
  - button "Company menu" [expanded]: Etech 
  - text: 
  - heading "Vilas Hingane" [level=4]
  - text: 
  - img "Vilas Hingane": VH
  - text: Vilas
- button "Open sidebar " [expanded]
- list:
  - listitem:
    - link "Dashboard":
      - /url: https://stage.etechru.com/my/
  - listitem:
    - link "Enrolled Courses":
      - /url: https://stage.etechru.com/my/courses.php
  - listitem:
    - link "Course Library":
      - /url: https://stage.etechru.com/course/
  - listitem:
    - link "Leaderboard":
      - /url: https://stage.etechru.com/blocks/leadership_scoreboard/info.php
  - listitem:
    - link "Reports":
      - /url: "#"
    - link "Course Completion":
      - /url: https://stage.etechru.com/blocks/custom_report/custom_report.php?report=course_completion
    - link "User Report":
      - /url: https://stage.etechru.com/blocks/custom_report/custom_report.php?report=user_report
    - link "Activity Completion":
      - /url: https://stage.etechru.com/blocks/custom_report/custom_report.php?report=activity_completion
    - link "Points Report":
      - /url: https://stage.etechru.com/blocks/custom_report/custom_report.php?report=points_report
    - link "Points Report":
      - /url: https://stage.etechru.com/local/peerpeerchallenge/report.php
  - listitem:
    - link "Certificates":
      - /url: https://stage.etechru.com/mod/customcert/my_certificates.php?userid=17233
  - listitem:
    - link "Badges":
      - /url: https://stage.etechru.com/badges/mybadges.php
  - listitem:
    - link "Calendar":
      - /url: https://stage.etechru.com/calendar/view.php?view=month
  - listitem:
    - link "Challenges":
      - /url: https://stage.etechru.com/local/peerpeerchallenge/challenges.php
- list:
  - listitem:
    - link "Help":
      - /url: https://kb.etechru.com/
- list:
  - listitem:
    - link "Dashboard ":
      - /url: https://stage.etechru.com/
    - text: 
  - listitem:
    - link "Course Library":
      - /url: https://stage.etechru.com/course/
    - text: 
  - listitem:
    - link "PKT_CR-E-Filing_Interpreter Dec 26":
      - /url: https://stage.etechru.com/course/view.php?id=2966
- heading "PKT_CR-E-Filing_Interpreter Dec 26" [level=1]
- text: 3 students Last updated 9 December 2026
- heading "About this course" [level=2]
- text: Welcome to PKT_CR-E-Filing_Interpreter Dec 26. This course is designed to help you explore and understand the key concepts related to this subject.
- heading "Course content" [level=2]
- text: "Sections: 0 • Activities: 1 • Resources: 0"
- button "Expand all"
- text: Search 
- textbox "Search ":
  - /placeholder: Search
- button "Search"
- button "Enroll me"
- button "Course Content"
- list
- contentinfo:
  - paragraph: Copyright © Etech Remarkable University. All Rights Reserved.
- link "Scroll to top ":
  - /url: "#page"
```

# Test source

```ts
  1  | import { expect, type Page } from '@playwright/test';
  2  | import type { CourseDefinition } from '../TestData/testData';
  3  | 
  4  | export class CoursePage {
  5  |   constructor(private readonly page: Page) {}
  6  | 
  7  |   async open(course: CourseDefinition): Promise<void> {
  8  |     await this.page.goto(`/course/view.php?id=${course.id}`);
> 9  |     await expect(this.page).toHaveURL(
     |                             ^ Error: expect(page).toHaveURL(expected) failed
  10 |       new RegExp(`/course/view\\.php\\?id=${course.id}(?:&|$)`),
  11 |     );
  12 |     await expect(this.page.locator('body')).toContainText(course.title);
  13 |   }
  14 | 
  15 |   async enrollIfNeeded(): Promise<void> {
  16 |     const enrollButton = this.page.getByRole('button', {
  17 |       name: 'Enroll me',
  18 |       exact: true,
  19 |     });
  20 | 
  21 |     if (await enrollButton.isVisible()) {
  22 |       await enrollButton.scrollIntoViewIfNeeded();
  23 |       await enrollButton.click();
  24 |       await expect(this.page.getByRole('alert')).toContainText(
  25 |         'You are enrolled in the course.',
  26 |       );
  27 |     }
  28 | 
  29 |     await expect(
  30 |       this.page.getByRole('link', { name: 'Course content', exact: true }),
  31 |     ).toBeVisible();
  32 |   }
  33 | }
  34 | 
```