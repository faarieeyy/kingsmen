export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

export function trackFormSubmit(formName, extra = {}) {
  trackEvent("form_submit", {
    form_name: formName,
    ...extra,
  });
}

export function trackPhoneClick(phoneLabel = "primary") {
  trackEvent("phone_click", {
    phone_label: phoneLabel,
  });
}

export function trackWhatsAppClick(source = "website") {
  trackEvent("whatsapp_click", {
    source,
  });
}
