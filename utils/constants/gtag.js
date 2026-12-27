export const GA_TRACKING_ID = 'G-LRJFLSW4KQ';

// The gtag snippet in _document counts the first page. Client-side navigations
// are sent from _app with this.
// https://developers.google.com/analytics/devguides/collection/ga4/views
export const pageview = () => {
  window.gtag?.('event', 'page_view', { page_location: window.location.href });
};

// https://developers.google.com/analytics/devguides/collection/gtagjs/events
export const event = ({ action, category, label, value }) => {
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};
