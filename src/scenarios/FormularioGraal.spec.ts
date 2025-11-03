import { test, expect  } from '@playwright/test';
import GraalPage from '../support/pages/GraalPage';


test.describe('Testes funcionais no site da Rede Graal', () => {
  let graalPage: GraalPage;

  test.beforeEach(async ({ page }) => {
    graalPage = new GraalPage(page);
    await page.goto('https://www.redegraal.com.br');
  });

  test('Validar envio de mensagem no Fale Conosco', async () => {
    await graalPage.irParaFaleConosco();
    await graalPage.preencherCamposIniciais();
    await graalPage.avancarEtapa1();
    await graalPage.preencherCamposComplementares({
        titulo: 'Titulo',
      });
    await graalPage.avancarEtapa2();
    await graalPage.enviarMensagem();
  });

  test('Validar erro ao inserir e-mail inválido no Fale Conosco', async () => {
    await graalPage.irParaFaleConosco();
  
    await graalPage.preencherCamposIniciais({
      nome: 'Paulo Teste',
      email: 'paulo',
    });
  
    await graalPage.avancarEtapa1();
  
    await expect(graalPage.graalElements.getMensagemErro()).toBeVisible({
      timeout: 5000,
    });
  });
  
  test('Validar erro ao não inserir Título', async () => {
    await graalPage.irParaFaleConosco();
    await graalPage.preencherCamposIniciais();
    await graalPage.avancarEtapa1();
    await graalPage.preencherCamposComplementares({
        titulo: '',
      });
    await graalPage.avancarEtapa2();
    await expect(graalPage.graalElements.getMensagemErro()).toBeVisible({
        timeout: 5000,
      });
  });
  

  
});
