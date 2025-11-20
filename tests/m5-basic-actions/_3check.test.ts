import { test, expect } from '@playwright/test';

test('Check test', async ({ page }) => {

    await page.goto('');

    const checkbox = page.getByRole('checkbox');
    const textarea = page.locator('#textareaaaaa');
    const message = 'msg';

    await checkbox.check();
    await textarea.fill(message);
    await expect(textarea).toHaveValue(message);
});

