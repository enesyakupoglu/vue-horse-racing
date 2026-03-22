// @ts-check
import { test, expect } from '@playwright/test'

test.describe('Horse racing app', () => {
  test('loads horses, generates program, and starts a round', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByRole('heading', { name: /Horse Racing|At Yarışı/i }),
    ).toBeVisible()

    await expect(page.locator('.horse-list__grid .horse-card').first()).toBeVisible({
      timeout: 15_000,
    })

    await page.getByRole('button', { name: 'Generate Program' }).click()

    await expect(page.getByRole('button', { name: 'Start Race' })).toBeEnabled()

    await page.getByRole('button', { name: 'Start Race' }).click()

    await expect(page.locator('.race-controls__status')).toContainText(/in progress|starting/i, {
      timeout: 20_000,
    })
  })
})
