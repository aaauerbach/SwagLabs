import { Page, test as base } from '@playwright/test';
import { LoginActions } from '../pagesObjects/login/loginActions';
import users from '../data/users.json';

type AuthFixtures = {
    authenticatedPage: Page;
};

export const test = base.extend<AuthFixtures>({
    authenticatedPage: async ({ page }, use) => {
        const loginActions = new LoginActions(page);
        await loginActions.realizarLogin(
            users.validUser.username,
            users.validUser.password
        );

        await use(page);
    },
});
