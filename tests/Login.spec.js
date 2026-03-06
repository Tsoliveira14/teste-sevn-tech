// tests/login.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Página de Login - Qual é a Gíria', () => {

  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://qualeagiria.com.br/login');
  });

  

  test('Deve carregar a página de login', async ({ page }) => {
   
    await expect(page.locator('text=Entrar com sua conta')).toBeVisible();
  });

  test('Deve reproduzir um login inválido', async ({ page }) => {
    await page.fill('input[placeholder="Email"]', 'thais@teste.com');
    await page.fill('input[placeholder="Senha"]', '123456');
    await page.click('button:has-text("Entrar")');

    
    await expect(page.locator('text=Erro ao fazer login!')).toBeVisible();
  });

  test('Deve validar campos obrigatórios', async ({ page }) => {
    
    await page.click('button:has-text("Entrar")');
    await expect(page.locator('text=Erro ao fazer login!')).toBeVisible();
  });


  test('Deve reproduzir um login válido', async ({ page }) => {
    await page.fill('input[placeholder="Email"]', 'tsoliveira1407@gmail.com');
    await page.fill('input[placeholder="Senha"]', 'Teste12345@');
    await page.click('button:has-text("Entrar")');

    await expect(page.locator('text=Meu Perfil').first()).toBeVisible();
    await page.getByRole('link', { name: 'Meu Perfil' }).first().click();

  });

});







