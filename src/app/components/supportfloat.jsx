"use client";

import { useState } from "react";
import Link from "next/link";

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
        <Link href="/help" className="falcoon-support__item help" prefetch={false}>
          <span>Help Center</span>
        </Link>
      </div>
    </div>
  );
}
