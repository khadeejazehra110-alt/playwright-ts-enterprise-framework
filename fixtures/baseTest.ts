import { test as base, expect } from '@playwright/test';

type ReportingFixtures = {
  autoEvidence: void;
};

export const test = base.extend<ReportingFixtures>({
  autoEvidence: [
    async ({ page, browserName }, use, testInfo) => {
      try {
        await use();
      } finally {
        if (!page.isClosed()) {
          const slug = testInfo.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');

          const screenshotPath = testInfo.outputPath(`${slug}.png`);
          await page.screenshot({ path: screenshotPath, fullPage: true });
          await testInfo.attach('Full-Page Screenshot', {
            path: screenshotPath,
            contentType: 'image/png',
          });

          if (browserName === 'chromium') {
            const pdfPath = testInfo.outputPath(`${slug}.pdf`);
            await page.pdf({
              path: pdfPath,
              format: 'A4',
              printBackground: true,
            });
            await testInfo.attach('Page PDF Report', {
              path: pdfPath,
              contentType: 'application/pdf',
            });
          }
        }
      }
    },
    { auto: true },
  ],
});

export { expect };
