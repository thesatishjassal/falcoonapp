function required(name, value) {
  if (!value) {
    throw new Error(`Missing ${name}. Set it in .env or deployment settings.`);
  }
  return value;
}

export const BOOKING_URL = required(
  "NEXT_PUBLIC_BOOKING_URL",
  process.env.NEXT_PUBLIC_BOOKING_URL,
);
export const WHATSAPP_URL = required(
  "NEXT_PUBLIC_WHATSAPP_URL",
  process.env.NEXT_PUBLIC_WHATSAPP_URL,
);
export const HELP_WHATSAPP_URL = required(
  "NEXT_PUBLIC_HELP_WHATSAPP_URL",
  process.env.NEXT_PUBLIC_HELP_WHATSAPP_URL,
);
export const SUPPORT_WIDGET_WHATSAPP_URL = required(
  "NEXT_PUBLIC_SUPPORT_WIDGET_WHATSAPP_URL",
  process.env.NEXT_PUBLIC_SUPPORT_WIDGET_WHATSAPP_URL,
);
export const EMAIL_TEMPLATE_WHATSAPP_URL = required(
  "NEXT_PUBLIC_EMAIL_TEMPLATE_WHATSAPP_URL",
  process.env.NEXT_PUBLIC_EMAIL_TEMPLATE_WHATSAPP_URL,
);
export const FAQ_PHONE_LABEL = required(
  "NEXT_PUBLIC_FAQ_PHONE_LABEL",
  process.env.NEXT_PUBLIC_FAQ_PHONE_LABEL,
);
export const FAQ_PHONE_URL = required(
  "NEXT_PUBLIC_FAQ_PHONE_URL",
  process.env.NEXT_PUBLIC_FAQ_PHONE_URL,
);
export const HELP_PHONE_URL = required(
  "NEXT_PUBLIC_HELP_PHONE_URL",
  process.env.NEXT_PUBLIC_HELP_PHONE_URL,
);
export const SUPPORT_WIDGET_PHONE_URL = required(
  "NEXT_PUBLIC_SUPPORT_WIDGET_PHONE_URL",
  process.env.NEXT_PUBLIC_SUPPORT_WIDGET_PHONE_URL,
);
export const SALES_EMAIL = required(
  "NEXT_PUBLIC_SALES_EMAIL",
  process.env.NEXT_PUBLIC_SALES_EMAIL,
);
export const SUPPORT_EMAIL = required(
  "NEXT_PUBLIC_SUPPORT_EMAIL",
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
);
export const EMAIL_TEMPLATE_SALES_EMAIL = required(
  "NEXT_PUBLIC_EMAIL_TEMPLATE_SALES_EMAIL",
  process.env.NEXT_PUBLIC_EMAIL_TEMPLATE_SALES_EMAIL,
);
export const LEGAL_EMAIL = required(
  "NEXT_PUBLIC_LEGAL_EMAIL",
  process.env.NEXT_PUBLIC_LEGAL_EMAIL,
);
export const CAREERS_EMAIL = required(
  "NEXT_PUBLIC_CAREERS_EMAIL",
  process.env.NEXT_PUBLIC_CAREERS_EMAIL,
);
export const X_URL = required(
  "NEXT_PUBLIC_X_URL",
  process.env.NEXT_PUBLIC_X_URL,
);
export const LOCATION_MAP_URL = required(
  "NEXT_PUBLIC_LOCATION_MAP_URL",
  process.env.NEXT_PUBLIC_LOCATION_MAP_URL,
);

export const SALES_EMAIL_LINK = `mailto:${SALES_EMAIL}`;
export const SUPPORT_EMAIL_LINK = `mailto:${SUPPORT_EMAIL}`;
export const LEGAL_EMAIL_LINK = `mailto:${LEGAL_EMAIL}`;
export const CAREERS_EMAIL_LINK = `mailto:${CAREERS_EMAIL}`;
