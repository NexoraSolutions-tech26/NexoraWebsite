let initialized = false;

export function initAnalytics() {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-M8JR9W7MTP';
  if (!measurementId || initialized) return;

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { send_page_view: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}
