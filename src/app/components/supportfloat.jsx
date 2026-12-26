"use client";

import { useState } from "react";
import {
  SUPPORT_WIDGET_PHONE_URL,
  SUPPORT_WIDGET_WHATSAPP_URL,
} from "../lib/contact-links";

export default function SupportFloat() {
  const [open, setOpen] = useState(true);

  return (
    <div className="falcoon-support">
      {/* MAIN BUTTON */}
      <button className="falcoon-support__main" onClick={() => setOpen(!open)}>
        💬
      </button>

      {/* OPTIONS */}
      <div className={`falcoon-support__menu ${open ? "active" : ""}`}>
        <a
          href={SUPPORT_WIDGET_WHATSAPP_URL}
          target="_blank"
          className="falcoon-support__item whatsapp"
        >
          <span>WhatsApp Chat</span>
        </a>

        <a href={SUPPORT_WIDGET_PHONE_URL} className="falcoon-support__item call">
          <span>Call Us</span>
        </a>

        <a href="/helpcenter" className="falcoon-support__item help">
          <span>Help Center</span>
        </a>
      </div>
    </div>
  );
}
