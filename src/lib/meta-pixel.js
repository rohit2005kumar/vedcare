export function trackEvent(eventName, params = {}) {
  const enabled = import.meta.env.VITE_META_TRACKING_ENABLED === 'true'
  const eventId = crypto.randomUUID()

  if (enabled && window.fbq) {
    window.fbq('track', eventName, params, { eventID: eventId })
  }

  return eventId
}
