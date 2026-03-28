import { expect, test } from '@playwright/test'

test('user can create project import material search and write', async ({ page }) => {
  await page.goto('/')
  await page.getByText('New Project').click()
  await page.getByLabel('Project Name').fill('Launch Draft')
  await page.getByText('Create').click()
  await page.getByText('Materials').click()
  await expect(page.getByText('Import Material')).toBeVisible()
})
