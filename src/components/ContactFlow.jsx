"use client";
import { useState } from "react";
import Booking from "./Booking";
import Contact from "./Contact";

// Calendar on top, qualifying form below. The form fills the calendar's
// booking form and scrolls back up to it. On phones the calendar comes before
// the card that describes the call (see .booking-embed in globals.css).
export default function ContactFlow() {
  const [prefill, setPrefill] = useState({});

  function handleSubmit(values) {
    setPrefill(values);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <Booking prefill={prefill} />
      <Contact onSubmit={handleSubmit} />
    </>
  );
}
