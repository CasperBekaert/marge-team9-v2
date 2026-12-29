import { test, expect } from '@playwright/test'

// Finding T4: the three phase pages all had the same tab title "Marge".
// Each phase now has its own title, so open tabs are easy to tell apart.
for (const slug of ['plannen', 'lessen', 'examens']) {
  test(`fase ${slug} heeft een eigen tabtitel`, async ({ page }) => {
    await page.goto(`/fases/${slug}`)
    const heading = (await page.getByRole('heading', { level: 1 }).textContent())?.trim() ?? ''
    await expect(page).toHaveTitle(`${heading} · Marge`)
  })
}
