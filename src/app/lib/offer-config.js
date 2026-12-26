export const FOUNDING_PRICE_ACTIVE =
  process.env.NEXT_PUBLIC_FOUNDING_PRICE_ACTIVE !== "false";

export const OFFER = Object.freeze({
  foundingMonthly: 99,
  standardMonthly: 149,
  foundingCustomers: 5,
  minimumMonths: 3,
  setupFee: 0,
});

export const MONTHLY_PRICE = FOUNDING_PRICE_ACTIVE
  ? OFFER.foundingMonthly
  : OFFER.standardMonthly;
