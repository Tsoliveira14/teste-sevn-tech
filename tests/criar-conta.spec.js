const { test, expect } = require('@playwright/test');

test.describe('Página Criar Conta - Qual é a Gíria', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://qualeagiria.com.br/criar-conta');
  });

  test('Deve carregar a página de criar conta', async ({ page }) => {
    await expect(page.locator('text=Criar nova conta')).toBeVisible();
  });

  test('Deve preencher o formulário com dados válidos', async ({ page }) => {
    await page.fill('input[placeholder="Informe seu nome ou apelido"]', 'Thais Teste');
    await page.fill('input[placeholder="Insira um email"]', 'thaistestando1@gmail.com');
    await page.fill('input[placeholder="Insira uma senha"]', 'Teste12345@');
    await page.fill('input[placeholder="Confirmar Senha"]', 'Teste12345@');
    await page.click('button:has-text("Criar Conta")');


    await expect(page.locator('text= Confirme sua conta através do e-mail enviado!')).toBeVisible();
  });

  test('Validação de campo Email', async ({ page }) => {

    await page.fill('input[placeholder="Informe seu nome ou apelido"]', 'Thais');
    await page.fill('input[placeholder="Insira um email"]', 'tsoliveira1407gmail.com');
    await page.fill('input[placeholder="Insira uma senha"]', 'Teste123');
    await page.fill('input[placeholder="Confirmar Senha"]', 'Teste123');

    await page.click('button:has-text("Criar Conta")');

    const email = page.locator('input[placeholder="Insira um email"]');

    const message = await email.evaluate(el => el.validationMessage);

    expect(message).toContain('@');
});

  test('Validação de campo Nome', async ({ page }) => {
    await page.fill('input[placeholder="Insira um email"]', 'tsoliveira1407@gmail.com');
    await page.fill('input[placeholder="Insira uma senha"]', 'Teste123');
    await page.fill('input[placeholder="Confirmar Senha"]', 'Tee12345@');
    await page.click('button:has-text("Criar Conta")');

    // Validação: erro de nome ausente
    await expect(page.locator('text=Preencha um nome ou apelido.')).toBeVisible();
  });

  test('Validação de campo Senha', async ({ page }) => {
    await page.fill('input[placeholder="Informe seu nome ou apelido"]', 'Thais teste');
    await page.fill('input[placeholder="Insira um email"]', 'tsoliveira1407@gmail.com');
    await page.fill('input[placeholder="Insira uma senha"]', 'Teste123');
    await page.fill('input[placeholder="Confirmar Senha"]', 'Tee12345@');
    await page.click('button:has-text("Criar Conta")');

    // Validação: erro de senha
    await expect(page.locator('text=A senha e a confirmação da senha não são iguais.')).toBeVisible();
  });

});