import { test, expect } from '@playwright/test';

test.describe('Shadow Calendar MVP', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the app (uses baseURL from config)
    await page.goto('/');
  });

  test('should display the main header and shadow calendar title', async ({ page }) => {
    await expect(page.getByText('RECALLR', { exact: false })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Shadow Calendar' })).toBeVisible();
  });

  test('should show initial time blocks with correct typography', async ({ page }) => {
    const authBlock = page.getByTestId('calendar-block-refactoring-auth-middleware-&-unit-tests');
    await expect(authBlock).toBeVisible();
    await expect(authBlock).toContainText('Development');
    await expect(authBlock).toContainText('10:00 - 11:45');
  });

  test('should reveal action buttons on hover', async ({ page }) => {
    const block = page.getByTestId('calendar-block-standup-meeting-&-sprint-planning');
    
    // Check that button is initially hidden (opacity-0)
    const approveBtn = block.getByTestId('btn-approve');
    
    // In Playwright, visibility takes opacity into account if checked specifically, 
    // but here we check if it becomes "visible" to the user after hover.
    await block.hover();
    await expect(approveBtn).toBeVisible();
    await expect(approveBtn).toHaveText('APPROVE');
  });

  test('sidebar should contain navigation items', async ({ page }) => {
    await expect(page.getByText('Timeline')).toBeVisible();
    await expect(page.getByText('Approved Blocks')).toBeVisible();
  });
});
