import { expect, test } from '@playwright/test';
import { CourseLibraryPage } from '../UserRoleEtechRU/Pages/courseLibraryPage';
import { EnrolledCoursesPage } from '../UserRoleEtechRU/Pages/enrolledCoursesPage';
import { LearnerPage } from '../UserRoleEtechRU/Pages/learnerPage';
import { ReportsPage } from '../UserRoleEtechRU/Pages/reportsPage';
import { signIn } from './support/signIn';
import { testData } from '../UserRoleEtechRU/TestData/testData';

test('User role: sign in and verify dashboard', async ({ page }) => {
  await signIn(page);
  await expect(
    page.getByRole('heading', { name: 'Dashboard', exact: true }),
  ).toBeVisible();
});

test('User role: verify enrolled courses and search the course library', async ({
  page,
}) => {
  await signIn(page);

  const learnerPage = new LearnerPage(page);
  await learnerPage.openSection('Enrolled Courses');
  const enrolledCoursesPage = new EnrolledCoursesPage(page);
  for (const tab of [
    'Courses in progress',
    'Completed courses',
    'Bookmarked courses',
  ]) {
    await enrolledCoursesPage.openStatusTab(tab);
  }

  await learnerPage.openSection('Course Library');
  await learnerPage.searchCourse(testData.courses.morseExam);
  await learnerPage.searchCourse(testData.courses.tasteOfNla);

  const courseLibraryPage = new CourseLibraryPage(page);
  await learnerPage.clearCourseSearch();
  await courseLibraryPage.filterByCategory(testData.category);
  await courseLibraryPage.openFirstCourse();
});

test('User role: verify report filters and download the report', async ({
  page,
}) => {
  await signIn(page);

  const reportsPage = new ReportsPage(page);
  for (const reportName of testData.report.types) {
    await reportsPage.open(reportName);
    await reportsPage.prepareCategory();
    const statuses =
      reportName === 'Activity Completion'
        ? testData.report.activityStatuses
        : testData.report.statuses;

    for (const status of statuses) {
      await reportsPage.applyFilters(status);
    }

    if (reportName === 'Course Completion') {
      const filename = await reportsPage.downloadReport();
      expect(filename).toBeTruthy();
    }
  }
});

test('User role: verify learner pages and log out', async ({
  page,
}) => {
  await signIn(page);
  const learnerPage = new LearnerPage(page);

  await learnerPage.openSection('Leaderboard');
  await expect(page.locator('body')).toContainText(/Leaderboard/i);
  await page
    .locator('a[href*="/blocks/leadership_scoreboard/leaderboard.php"]')
    .click();
  await expect(page).toHaveURL(/\/blocks\/leadership_scoreboard\/leaderboard\.php/);
  await page
    .locator('a[href*="/blocks/leadership_scoreboard/info.php"]')
    .first()
    .click();
  await expect(page).toHaveURL(/\/blocks\/leadership_scoreboard\/info\.php/);

  for (const section of ['Certificates', 'Badges', 'Calendar', 'Challenges']) {
    await learnerPage.openSection(section);
  }

  for (const challengeTab of testData.challengeTabs) {
    await page.getByRole('button', { name: challengeTab }).click();
    await expect(page.locator('body')).toContainText(challengeTab);
  }

  const quickLinksToggle = page.locator(
    'button[title="Toggle submenu: Quick Links"]',
  );
  if (await quickLinksToggle.isVisible()) {
    await quickLinksToggle.click();
    await expect(page.getByRole('link', { name: 'Help', exact: true }).last()).toBeVisible();
    await quickLinksToggle.click();
  }

  const profileMenu = page.locator('a.profile-dropdown:visible').first();
  await profileMenu.click();
  await expect(page.getByRole('link', { name: 'Profile', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: /Log out/ }).first()).toBeVisible();
  await page.locator('a.logout-link:visible').first().click();
  await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible();
});
