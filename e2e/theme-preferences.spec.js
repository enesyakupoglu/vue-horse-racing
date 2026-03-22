// @ts-check
import { test, expect } from '@playwright/test'

test.describe('Theme and toolbar', () => {
  test('theme switch toggles data-theme on html', async ({ page }) => {
    await page.goto('/')

    const initial = await page.evaluate(
      () => document.documentElement.dataset.theme || 'dark',
    )

    await page.getByRole('switch', { name: /theme|tema|dark|koyu/i }).click()

    const after = await page.evaluate(
      () => document.documentElement.dataset.theme || 'dark',
    )

    expect(after).not.toBe(initial)
    expect(['light', 'dark']).toContain(after)
  })
})
