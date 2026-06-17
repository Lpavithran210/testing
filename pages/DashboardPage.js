import { expect } from '@playwright/test';

export class DashboardPage {
    constructor(page) {
        this.page = page;
    }

    async verifyDashboard() {
        await expect(this.page.locator('//h6[text()="Dashboard"]')).toBeVisible();
    }
}