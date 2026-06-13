/**
 * Push delivery boundary. Subscriptions are stored by the API now. Production
 * delivery should use a server-only Web Push provider with VAPID_PRIVATE_KEY and
 * VAPID_EMAIL, removing expired subscriptions after 404/410 responses.
 */
export async function sendPushNotifications() {
  return { sent: 0, message: "Push delivery provider is not configured." };
}
