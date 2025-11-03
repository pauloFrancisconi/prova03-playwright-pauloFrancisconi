import { Page, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import GraalElements from '../elements/GraalElements';
import BasePage from './BasePage';

export default class GraalPage extends BasePage {
  readonly graalElements: GraalElements;

  constructor(readonly page: Page) {
    super(page);
    this.page = page;
    this.graalElements = new GraalElements(page);
  }

  async irParaFaleConosco(): Promise<void> {
    const menuButton = this.page.locator(
      'button.menu-toggle, .hamburger, .icon-menu'
    );
    if (await menuButton.isVisible()) {
      await menuButton.click();
      await this.page.waitForTimeout(1000);
    }

    const faleConosco = this.page.locator('header a:has-text("Fale Conosco")');

    await this.page.evaluate(() => window.scrollTo(0, 0));

    await faleConosco.evaluate(el =>
      el.scrollIntoView({ block: 'center', behavior: 'smooth' })
    );

    await faleConosco.waitFor({ state: 'visible', timeout: 15000 });

    try {
      await faleConosco.click({ timeout: 5000 });
    } catch (e) {
      await faleConosco.evaluate(el => (el as HTMLElement).click());
    }

    await this.page.waitForLoadState('networkidle');
  }

  async preencherCamposIniciais(dados?: { nome?: string; email?: string; telefone?: string }): Promise<void> {
    const campoNome = this.graalElements.getCampoNome();
    const campoEmail = this.graalElements.getCampoEmail();
    const campoTelefone = this.graalElements.getCampoTelefone();
  
    await campoNome.waitFor({ state: 'visible', timeout: 15000 });
  
    await campoNome.evaluate(el =>
      el.scrollIntoView({ block: 'center', behavior: 'smooth' })
    );
  
    const nome = dados?.nome ?? faker.person.fullName();
    const email = dados?.email ?? faker.internet.email();
    const telefone = dados?.telefone ?? faker.phone.number();
  
    await campoNome.fill(nome);
    await campoEmail.fill(email);
    await campoTelefone.fill(telefone);
  }
  

  async avancarEtapa1(): Promise<void> {
    await this.graalElements.getBotaoAvancar().click();
    await this.page.waitForTimeout(1000);
  }

  async preencherCamposComplementares(opcoes?: { titulo?: string; unidade?: string }): Promise<void> {
    const campoTitulo = this.graalElements.getCampoTitulo();
    const campoUnidade = this.graalElements.getCampoUnidade();
  
    if (opcoes?.titulo) {
      await campoTitulo.fill(opcoes.titulo);
    } else {
      await campoTitulo.fill('');
    }
  
    await campoUnidade.selectOption({ label: opcoes?.unidade || 'Graal Baleia' });
  }
  

  async avancarEtapa2(): Promise<void> {
    await this.graalElements.getBotaoAvancar2().click();
    await this.page.waitForTimeout(1000);
  }

  async enviarMensagem(): Promise<void> {
    await this.graalElements
      .getCampoMensagem()
      .fill('Gostaria de parabenizar a equipe pelo ótimo atendimento!');
    await this.graalElements.getBotaoEnviar().click();
  }


}
