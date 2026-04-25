import type { DeliveryDetails, PaymentDetails } from "../pages/BasketPage";

/** Product data observed from the live application */
export const PRODUCTS = {
  chocolateCups: { name: "Chocolate Cups", price: "£1.00" },
  sherbertStraws: { name: "Sherbert Straws", price: "£0.75" },
  sherbertDiscs: { name: "Sherbert Discs", price: "£0.95" },
  bonBons: { name: "Bon Bons", price: "£1.00" },
  jellies: { name: "Jellies", price: "£0.75" },
  fruitSalads: { name: "Fruit Salads", price: "£0.50" },
  bubbleGums: { name: "Bubble Gums", price: "£0.25" },
  whamBars: { name: "Wham Bars", price: "£0.15" },
} as const;

/** Login test data — invalid */
export const INVALID_USER = {
  email: "not-an-email",
  password: "",
} as const;

/** Valid test accounts */
export const VALID_USER = {
  email: "oneorder@sweetshop.local",
  password: "qwerty",
} as const;

export const TEST_ACCOUNTS = {
  oneOrder: {
    email: "oneorder@sweetshop.local",
    password: "qwerty",
    displayName: "One Order Customer",
    orderCount: 1,
    favouriteSweet: "Sherbert Straws",
    totalSpent: "£5.10",
    orders: [
      { number: "#1277", date: "22nd Mar 2026", description: "Sherbet Straws x 4\nJazzies x 2", total: "5.10" },
    ],
  },
  twoOrders: {
    email: "twoorders@sweetshop.local",
    password: "qwerty",
    displayName: "Two Orders Customer",
    orderCount: 2,
    favouriteSweet: "Bon Bons",
    totalSpent: "£7.30",
    orders: [
      { number: "#1048", date: "11th Feb 2026", description: "Rhubarb and Custards x 2", total: "3.20" },
      { number: "#1182", date: "6th Mar 2026", description: "Cherry Lips x 1", total: "4.10" },
    ],
  },
  fiveOrders: {
    email: "fiveorders@sweetshop.local",
    password: "qwerty",
    displayName: "Five Orders Customer",
    orderCount: 5,
    favouriteSweet: "Chocolate Cups",
    totalSpent: "£32.20",
    orders: [
      { number: "#1031", date: "29th Jan 2026", description: "Chocolate Cups x 5", total: "8.00" },
      { number: "#1108", date: "16th Feb 2026", description: "Cola Cubes x 3", total: "3.90" },
      { number: "#1175", date: "18th Mar 2026", description: "Peanut Brittle x 2", total: "9.50" },
      { number: "#1246", date: "12th Apr 2026", description: "Bon Bons x 4", total: "5.20" },
      { number: "#1314", date: "28th Apr 2026", description: "Mint Humbugs x 4", total: "5.60" },
    ],
  },
} as const;

/** Billing address test data */
export const DELIVERY_DETAILS: DeliveryDetails = {
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@example.com",
  address: "123 Sweet Street",
  country: "United Kingdom",
  city: "Bristol",
  zip: "BS1 1AA",
};

/** Payment test data (Visa test card) */
export const PAYMENT_DETAILS: PaymentDetails = {
  nameOnCard: "John Doe",
  cardNumber: "4111111111111111",
  expiration: "12/28",
  cvv: "123",
};

/** Application constants */
export const TOTAL_SWEETS_PAGE_PRODUCTS = 16;
export const HOME_POPULAR_PRODUCTS = 4;
