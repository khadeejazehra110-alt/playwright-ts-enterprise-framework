import { Locator, Page, expect } from '@playwright/test';

export class BankingTransferPage {
  readonly page: Page;
  readonly beneficiaryInput: Locator;
  readonly amountInput: Locator;
  readonly submitBtn: Locator;
  readonly statusBanner: Locator;

  constructor(page: Page) {
    this.page = page;
    this.beneficiaryInput = page.getByLabel('Beneficiary');
    this.amountInput = page.getByLabel('Amount');
    this.submitBtn = page.getByRole('button', { name: 'Send Transfer' });
    this.statusBanner = page.getByTestId('transfer-status');
  }

  async loadFixtureApp() {
    await this.page.setContent(`
      <main>
        <h1>Enterprise Banking Transfer</h1>
        <label>Beneficiary <input aria-label="Beneficiary" id="beneficiary" /></label>
        <label>Amount <input aria-label="Amount" id="amount" type="number" /></label>
        <button id="send">Send Transfer</button>
        <div data-testid="transfer-status"></div>
        <script>
          document.getElementById('send').addEventListener('click', () => {
            const name = document.getElementById('beneficiary').value.trim();
            const amt = Number(document.getElementById('amount').value);
            const el = document.querySelector('[data-testid="transfer-status"]');
            if (!name || amt <= 0) {
              el.textContent = 'Validation Error: Invalid transfer details';
              return;
            }
            el.textContent = 'Confirmed: Sent ' + amt + ' to ' + name;
          });
        </script>
      </main>
    `);
  }

  async submitTransfer(beneficiary: string, amount: string) {
    await this.beneficiaryInput.fill(beneficiary);
    await this.amountInput.fill(amount);
    await this.submitBtn.click();
  }

  async expectStatus(expected: string) {
    await expect(this.statusBanner).toHaveText(expected);
  }
}
