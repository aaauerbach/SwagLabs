import { test, expect } from '@playwright/test';
import { LoginActions } from '../pagesObjects/login/loginActions';
import { HomeActions } from '../pagesObjects/home/homeActions';
import users from '../data/users.json';

test.describe('Funcionalidade: Login no SauceDemo', () => {
    
    test('Cenário: CT-01 Login com usuário válido', async ({ page }) => {
        const loginActions = new LoginActions(page);

        await test.step('Dado que eu acesso a página de login do SauceDemo', async () => {
            await loginActions.acessar();
        });

        await test.step('Quando eu preencho as credenciais do usuário válido', async () => {
            await loginActions.preencherCredenciais(
                users.validUser.username,
                users.validUser.password
            );
        });

        await test.step('E clico no botão de login', async () => {
            await loginActions.clicarLogin();
        });

        await test.step('Então devo ser redirecionado para a página de produtos', async () => {
            await expect(page).toHaveURL(/inventory\.html/);
        });
    });

    test('Cenário: CT-02 Login sem informar usuário ou senha', async ({ page }) => {
        const loginActions = new LoginActions(page);

        await test.step('Dado que eu acesso a página de login do SauceDemo', async () => {
            await loginActions.acessar();
        });

        await test.step('Quando clico no botão de login sem ter informado login e senha previamente', async () => {
            await loginActions.clicarLogin();
        });

        await test.step('Então deve retornar um erro informando que usuário não foi informado', async () => {
            await expect(loginActions.errorMessage).toBeVisible();
            await expect(loginActions.errorMessage).toContainText('Username is required');
        });
    }); 

    test('Cenário: CT-03 Login sem informar a senha', async ({ page }) => {
        const loginActions = new LoginActions(page);

        await test.step('Dado que eu acesso a página de login do SauceDemo', async () => {
        await loginActions.acessar();
        });

        await test.step('Quando eu preencho as credenciais do usuário válido', async () => {
            await loginActions.preencherCredenciais(
                users.validUser.username,
                ''
            );
        });

        await test.step('E clico no botão de login', async () => {
            await loginActions.clicarLogin();
        });

        await test.step('Então deve retornar um erro informando que a senha não foi informada', async () => {
            await expect(loginActions.errorMessage).toBeVisible();
            await expect(loginActions.errorMessage).toContainText('Password is required');
        });
    }); 

    test('Cenário: CT-04 Login com usuário inválido', async ({ page }) => {
        const loginActions = new LoginActions(page);

        await test.step('Dado que eu acesso a página de login do SauceDemo', async () => {
            await loginActions.acessar();
        });

        await test.step('Quando eu preencho as credenciais do usuário inválido', async () => {
            await loginActions.preencherCredenciais(
                users.invalidUser.username,
                users.invalidUser.password
            );
        });

        await test.step('E clico no botão de login', async () => {
            await loginActions.clicarLogin();
        });

        await test.step('Então deve retornar um erro informando que o usuário e senha são inválidos', async () => {
            await expect(loginActions.errorMessage).toBeVisible();
            await expect(loginActions.errorMessage).toContainText('Username and password do not match any user in this service');
        }); 
    });

    test('Cenário: CT-05 Login com usuário bloqueado', async ({ page }) => {
        const loginActions = new LoginActions(page);

        await test.step('Dado que eu acesso a página de login do SauceDemo', async () => {
            await loginActions.acessar();
        });

        await test.step('Quando eu preencho as credenciais do usuário bloqueado', async () => {
            await loginActions.preencherCredenciais(
                'locked_out_user',
                'secret_sauce'
            );
        });

        await test.step('E clico no botão de login', async () => {
            await loginActions.clicarLogin();
        }); 

        await test.step('Então deve retornar um erro informando que o usuário está bloqueado', async () => {
            await expect(loginActions.errorMessage).toBeVisible();
            await expect(loginActions.errorMessage).toContainText('Sorry, this user has been locked out.');
        });
    });

    test('Cenário: CT-06 Logout com usuário válido', async ({ page }) => {
        const loginActions = new LoginActions(page);
        const homeActions = new HomeActions(page);

        await test.step('Dado que eu acesso a página de login do SauceDemo', async () => {
            await loginActions.acessar();
        });

        await test.step('Quando eu preencho as credenciais do usuário válido', async () => {
            await loginActions.preencherCredenciais(
                users.validUser.username,
                users.validUser.password
            );
        });

        await test.step('E clico no botão de login', async () => {
            await loginActions.clicarLogin();
        });

        await test.step('E clico no botão de logout', async () => {
            await homeActions.clicarMenuHambuguer();
            await homeActions.clicarLogout();
            await expect(page).toHaveURL('/');
        });
    });
});