import React, { useEffect, useRef } from "react";
import { API_BASE_URL } from "../config";
import { getToken } from "../api/client";
import { useCurrentUser } from "../store/hooks";
import { canCreate } from "../data/access";
import "../modules/registerInvoice/register-invoice.css";
import "../modules/registerInvoice/register-invoice";

// Register invoice (service order). The screen is the same two files in every
// TrustLab application; the invoices are kept in AIMS (backend/src/routes/registerInvoice.routes.js).
export default function RegisterInvoice() {
  const box = useRef(null);
  const user = useCurrentUser();
  const allowed = canCreate(user);
  const admin = user?.role === "admin";

  useEffect(() => {
    const screen = window.RegisterInvoice.mount(box.current, {
      base: `${API_BASE_URL}/register-invoice`,
      app: "TrustComply",
      canSubmit: allowed,
      canDelete: admin,
      headers: () => ({ Authorization: `Bearer ${getToken()}` }),
    });
    return () => screen.destroy();
  }, [allowed, admin]);

  return <div ref={box} />;
}
