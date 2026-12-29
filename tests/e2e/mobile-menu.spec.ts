import { expect, test } from '@playwright/test'

test('navigation leaves the new page visible and the menu usable', async ({ page }) => {
  await page.goto('/methodes')
  const header = page.getByRole('banner')
  const toggle = header.getByText('Menu', { exact: true })
  const menu = header.getByRole('navigation', { name: 'Mobiel menu' })

  if (page.viewportSize()!.width > 760) {
    await expect(toggle).toBeHidden()
    await header.getByRole('link', { name: 'Plannen' }).click()
    await expect(page).toHaveURL(/\/planning$/)
    await expect(page.locator('h1')).toBeVisible()
    return
  }

  await toggle.click()
  await menu.getByRole('link', { name: 'Plannen' }).click()
  await expect(page).toHaveURL(/\/planning$/)
  await expect(menu).toBeHidden()
  await expect(page.locator('h1')).toBeVisible()

  await toggle.press('Enter')
  await page.keyboard.press('Tab')
  await expect(menu.getByRole('link', { name: 'Plannen' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeHidden()
  await expect(toggle).toBeFocused()

  await toggle.click()
  await expect(menu).toBeVisible()
  await header.getByRole('link', { name: 'Plan een gesprek' }).focus()
  await expect(menu).toBeHidden()
  await toggle.click()
  await expect(menu).toBeVisible()
  await page.locator('h1').click({ position: { x: 5, y: 5 } })
  await expect(menu).toBeHidden()
})
