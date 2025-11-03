import { Locator, Page } from '@playwright/test';
import BaseElements from './BaseElements';

export default class GraalElements extends BaseElements {
  constructor(readonly page: Page) {
    super(page);
    this.page = page;
  }

  getBotaoFaleConosco(): Locator {
    return this.page.locator('#menu-item-1345 >> text=Fale conosco');
  }

  getCampoNome(): Locator {
    return this.page.locator('input[name="Digiteseunome"]');
  }

  getCampoEmail(): Locator {
    return this.page.locator('input[name="email"][type="email"]');
  }

  getCampoTelefone(): Locator {
    return this.page.locator('input[name="telefone"]');
  }

  getBotaoAvancar(): Locator {
    return this.page.locator('#cf7mls-next-btn-cf7mls_step-1');
  }

  getBotaoAvancar2(): Locator {
    return this.page.locator('#cf7mls-next-btn-cf7mls_step-2');
  }

  getCampoTitulo(): Locator {
    return this.page.locator('input[name="titulo"]');
  }

  getCampoUnidade(): Locator {
    return this.page.locator('select[name="Unidade"]');
  }

  getCampoMensagem(): Locator {
    return this.page.locator('textarea[name="mensagem"]');
  }

  getBotaoEnviar() {
    return this.page.locator('input.wpcf7-form-control.wpcf7-submit.btn-enviar');
  }  

  getMensagemErro() {
    return this.page.locator('.wpcf7-not-valid-tip'); 
  }
  

}
