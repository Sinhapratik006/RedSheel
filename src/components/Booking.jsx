"use client";
import { useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";
import Cal, { getCalApi } from "@calcom/embed-react";
import { ExternalLink } from "lucide-react";
import { CAL_BOOKING_LINK } from "../config";
import { getCalBookingUrl, normalizeCalLink } from "../utils/calBooking";

const CAL_ACCENT = "#f34451";
const radii = {
  "--cal-radius": "0.75rem",
  "--cal-radius-md": "0.9rem",
  "--cal-radius-lg": "1rem",
  "--cal-radius-xl": "1.15rem",
  "--cal-radius-2xl": "1.35rem",
};

// Cal.com themed to the site: coral accent, cream in light, roasted brown in dark.
const CAL_THEME = {
  styles: {
    branding: { brandColor: CAL_ACCENT },
    body: { background: "transparent" },
  },
  cssVarsPerTheme: {
    light: {
      "--cal-brand": CAL_ACCENT,
      "--cal-brand-emphasis": "#d93240",
      "--cal-brand-text": "#fff7ec",
      "--cal-bg": "#fff9f1",
      "--cal-bg-muted": "#fbf4ea",
      "--cal-bg-subtle": "#fff8ef",
      "--cal-bg-emphasis": "#f3e4d5",
      "--cal-bg-primary": CAL_ACCENT,
      "--cal-bg-primary-emphasis": "#d93240",
      "--cal-bg-brand": CAL_ACCENT,
      "--cal-bg-brand-emphasis": "#d93240",
      "--cal-border": "#d6c7b4",
      "--cal-border-subtle": "#eadccd",
      "--cal-border-emphasis": "#bda890",
      "--cal-border-booker": "#d6c7b4",
      "--cal-text": "#5f4c3d",
      "--cal-text-emphasis": "#241913",
      "--cal-text-subtle": "#8a6c57",
      "--cal-text-muted": "#a99478",
      "--cal-text-inverted": "#fff7ec",
      ...radii,
    },
    dark: {
      "--cal-brand": CAL_ACCENT,
      "--cal-brand-emphasis": "#ff5c67",
      "--cal-brand-text": "#fff7ec",
      "--cal-bg": "#241c16",
      "--cal-bg-muted": "#1d1713",
      "--cal-bg-subtle": "#2a2019",
      "--cal-bg-emphasis": "#34271e",
      "--cal-bg-primary": CAL_ACCENT,
      "--cal-bg-primary-emphasis": "#ff5c67",
      "--cal-bg-brand": CAL_ACCENT,
      "--cal-bg-brand-emphasis": "#ff5c67",
      "--cal-border": "#4a392b",
      "--cal-border-subtle": "#3a2c21",
      "--cal-border-emphasis": "#6f5947",
      "--cal-border-booker": "#4a392b",
      "--cal-text": "#d9ccb9",
      "--cal-text-emphasis": "#fff7ec",
      "--cal-text-subtle": "#b7a28a",
      "--cal-text-muted": "#8a6c57",
      "--cal-text-inverted": "#fff7ec",
      ...radii,
    },
  },
};

// `prefill` carries what the visitor typed into the qualifying form
// ({ name, email, notes }). Cal.com fills its own booking form with it.
export default function Booking({ prefill = {} }) {
  const { resolvedTheme } = useTheme();
  const calLink = useMemo(() => normalizeCalLink(CAL_BOOKING_LINK), []);
  const bookingUrl = useMemo(() => getCalBookingUrl(CAL_BOOKING_LINK), []);
  const hasBookingLink = Boolean(calLink);
  const [isLoaded, setIsLoaded] = useState(false);
  const theme = resolvedTheme === "dark" ? "dark" : "light";

  useEffect(() => {
    if (!hasBookingLink) return;
    let timer;
    (async function () {
      const cal = await getCalApi();
      cal("ui", {
        ...CAL_THEME,
        theme,
        hideEventTypeDetails: false,
        layout: "month_view",
      });
      cal("on", {
        action: "*",
        callback: (e) => {
          if (e.detail.type === "linkReady" || e.detail.type === "uiReady") {
            setIsLoaded(true);
          }
        },
      });
      // If the events never arrive, show the embed anyway.
      timer = setTimeout(() => setIsLoaded(true), 3000);
    })();
    return () => clearTimeout(timer);
  }, [hasBookingLink, theme]);

  const config = {
    layout: "month_view",
    theme,
    ...(prefill.name && { name: prefill.name }),
    ...(prefill.email && { email: prefill.email }),
    ...(prefill.notes && { notes: prefill.notes }),
  };
  const embedKey = `${theme}|${prefill.name || ""}|${prefill.email || ""}|${prefill.notes || ""}`;

  return (
    <section className="booking-section" id="booking">
      <div className="container booking-grid">
        <div className="booking-card">
          <h2>Book a focused strategy call.</h2>
          <p>
            We'll use the call to look at your category on Reddit, which threads
            already rank, and what ChatGPT and Perplexity say about your space.
          </p>
          <ul>
            {[
              "Your category on Reddit, and who's already in the threads",
              "What the AI models answer about your space",
              "An honest read on whether Reddit is worth your money",
            ].map((item) => (
              <li key={item}>
                <span className="booking-dot" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          {hasBookingLink ? (
            <a
              className="booking-open"
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open booking in a new tab
              <ExternalLink size={16} />
            </a>
          ) : (
            <p className="booking-note">
              Set NEXT_PUBLIC_CAL_LINK to a Cal.com path like your-user/intro-call.
            </p>
          )}
        </div>

        <div className="booking-card booking-embed">
          {hasBookingLink ? (
            <div className="cal-frame">
              {!isLoaded && (
                <div className="cal-skeleton" aria-hidden="true">
                  <i className="sk sk-avatar" />
                  <i className="sk sk-line w32" />
                  <i className="sk sk-line w48 tall" />
                  <i className="sk sk-line w16" />
                  <i className="sk sk-line w36" />
                  <div className="sk-grid">
                    {Array.from({ length: 35 }).map((_, i) => (
                      <i key={i} className="sk" />
                    ))}
                  </div>
                </div>
              )}
              <div className={`cal-live ${isLoaded ? "is-loaded" : ""}`}>
                <Cal
                  key={embedKey}
                  calLink={calLink}
                  style={{ width: "100%", height: "100%" }}
                  config={config}
                />
              </div>
            </div>
          ) : (
            <div className="cal-missing">
              <p>The booking calendar will appear here once the Cal.com link is set.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
