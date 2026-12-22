import config from '../../data/config.json';
import { LoginPage } from './loginElementsMap';

export class LoginActions extends LoginPage {
  async acessar(): Promise<void> {
    await this.page.goto(config.baseUrl);
  }

  async preencherCredenciais(usuario: string, senha: string = ''): Promise<void> {
    await this.usernameInput.fill(usuario);
    await this.passwordInput.fill(senha);
  }

  async clicarLogin(): Promise<void> {
    await this.loginButton.click();
  }

  async realizarLogin(username: string, password: string): Promise<void> {
    await this.acessar();
    await this.preencherCredenciais(username, password);
    await this.clicarLogin();
  }
}