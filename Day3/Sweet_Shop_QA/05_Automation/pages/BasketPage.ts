import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export interface DeliveryDetails {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  country: string;
  city: string;
  zip: string;
}

export interface PaymentDetails {
  nameOnCard: string;
  cardNumber: string;
  expiration: string;
  cvv: string;
}

export class BasketPage extends BasePage {
  readonly pageHeading: Locator;
  readonly emptyBasketLink: Locator;

  readonly collectOption: Locator;
  readonly standardShippingOption: Locator;
  readonly promoCodeInput: Locator;
  readonly redeemButton: Locator;

  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly addressInput: Locator;
  readonly countrySelect: Locator;
  readonly citySelect: Locator;
  readonly zipInput: Locator;

  readonly nameOnCardInput: Locator;
  readonly cardNumberInput: Locator;
  readonly expirationInput: Locator;
  readonly cvvInput: Locator;

  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator("h1", { hasText: /Your Basket/i });
    this.emptyBasketLink = page.getByRole("link", { name: /Empty Basket/i });

    this.collectOption = page.getByLabel(/Collect/i);
    this.standardShippingOption = page.getByLabel(/Standard Shipping/i);
    this.promoCodeInput = page.getByPlaceholder(/Promo code/i);
    this.redeemButton = page.getByRole("button", { name: /Redeem/i });

    // Note: First/Last name labels have mismatched `for` attributes (intentional app bug)
    this.firstNameInput = page.locator("label:has-text('First name') + input");
    this.lastNameInput = page.locator("label:has-text('Last name') + input");
    this.emailInput = page.locator("#email");
    this.addressInput = page.locator("#address");
    this.countrySelect = page.locator("#country");
    this.citySelect = page.locator("#city");
    this.zipInput = page.locator("#zip");

    this.nameOnCardInput = page.locator("#cc-name");
    this.cardNumberInput = page.locator("#cc-number");
    this.expirationInput = page.locator("#cc-expiration");
    // Note: CVV label `for` points to cc-expiration (intentional app bug)
    this.cvvInput = page.locator("#cc-cvv");

    this.checkoutButton = page.getByRole("button", {
      name: /Continue to checkout/i,
    });
  }

  async goto() {
    await this.page.goto("/basket");
  }

  async emptyBasket() {
    // App shows a native confirm() dialog — accept it to clear the basket
    this.page.once("dialog", (dialog) => dialog.accept());
    await this.emptyBasketLink.click();
  }

  async selectCollect() {
    await this.collectOption.check({ force: true });
  }

  async selectStandardShipping() {
    await this.standardShippingOption.check({ force: true });
  }

  async fillDeliveryDetails(details: DeliveryDetails) {
    await this.firstNameInput.fill(details.firstName);
    await this.lastNameInput.fill(details.lastName);
    await this.emailInput.fill(details.email);
    await this.addressInput.fill(details.address);
    await this.countrySelect.selectOption(details.country);
    await this.citySelect.selectOption(details.city);
    await this.zipInput.fill(details.zip);
  }

  async fillPaymentDetails(details: PaymentDetails) {
    await this.nameOnCardInput.fill(details.nameOnCard);
    await this.cardNumberInput.fill(details.cardNumber);
    await this.expirationInput.fill(details.expiration);
    await this.cvvInput.fill(details.cvv);
  }

  async submitCheckout() {
    await this.checkoutButton.click();
  }
}
