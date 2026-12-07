import type { Locator, Page } from '@playwright/test';
import { expect, test } from './options';
import { runCommand, TERMINAL_SELECTOR } from './utils/misc';

function openTerminal1(page: Page): Locator {
  return page
    .getByRole('region', { name: 'Open Tabs Section' })
    .getByText('Terminal 1', { exact: true });
}

// The label is "terminals/1" in JupyterLab < 4.7 and "Terminal 1" in JupyterLab >= 4.7.
function terminals1(page: Page): Locator {
  return page
    .getByRole('region', { name: 'Terminals Section' })
    .getByText(/^(terminals\/1|Terminal 1)$/);
}

test.describe('New', () => {
  test('should open via File menu', async ({ page }) => {
    await page.goto();
    await page.menu.clickMenuItem('File>New>Terminal');
    await page.locator(TERMINAL_SELECTOR).waitFor();
  });

  test('should appear in sidebar', async ({ page }) => {
    await page.goto();
    await page.menu.clickMenuItem('File>New>Terminal');
    await page.locator(TERMINAL_SELECTOR).waitFor();
    await page.sidebar.openTab('jp-running-sessions');

    await expect(openTerminal1(page)).toBeVisible();
    await expect(terminals1(page)).toBeVisible();
  });

  test('should open via launcher', async ({ page }) => {
    await page.goto();
    await page.locator('.jp-LauncherCard-label >> p:has-text("Terminal")').click();
    await page.locator(TERMINAL_SELECTOR).waitFor();
  });

  test('should keep the native WebSocket', async ({ page }) => {
    await page.goto();
    await page.menu.clickMenuItem('File>New>Terminal');
    await page.locator(TERMINAL_SELECTOR).waitFor();

    const isNative = await page.evaluate(() =>
      Function.prototype.toString.call(window.WebSocket).includes('[native code]')
    );
    expect(isNative).toBe(true);
  });
});

test.describe('Shutdown', () => {
  test('should close via menu', async ({ page }) => {
    await page.goto();
    await page.menu.clickMenuItem('File>New>Terminal');
    await page.locator(TERMINAL_SELECTOR).waitFor();
    await page.sidebar.openTab('jp-running-sessions');
    await page.locator('div.xterm-screen').click(); // sets focus for keyboard input
    await page.menu.clickMenuItem('File>Shutdown Terminal');
    await page.waitForTimeout(100);

    await expect(openTerminal1(page)).toHaveCount(0);
    await expect(terminals1(page)).toHaveCount(0);
  });

  test('should close via exit command in terminal', async ({ page }) => {
    await page.goto();
    await page.menu.clickMenuItem('File>New>Terminal');
    await page.locator(TERMINAL_SELECTOR).waitFor();
    await page.sidebar.openTab('jp-running-sessions');
    await page.locator('div.xterm-screen').click(); // sets focus for keyboard input
    await runCommand(page, 'exit');

    await expect(openTerminal1(page)).toHaveCount(0);
    await expect(terminals1(page)).toHaveCount(0);
  });
});
