"use client";
import { useState } from "react";
export function EnableAlerts() {
  const [message,setMessage] = useState("");
  async function enable() {
    if (!("Notification" in window) || !("serviceWorker" in navigator)) return setMessage("Browser alerts are not supported here.");
    const permission = await Notification.requestPermission();
    if (permission !== "granted") return setMessage("Alerts were not enabled.");
    const key = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
    if (!key) return setMessage("Push delivery is ready but VAPID keys are not configured.");
    const registration = await navigator.serviceWorker.ready;
    const padding = "=".repeat((4 - key.length % 4) % 4); const base64 = (key + padding).replace(/-/g, "+").replace(/_/g, "/");
    const applicationServerKey = Uint8Array.from(atob(base64), char => char.charCodeAt(0));
    const subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: applicationServerKey as BufferSource });
    const response = await fetch("/api/push-subscriptions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(subscription) });
    setMessage(response.ok ? "Browser alerts enabled." : "Could not save alert settings.");
  }
  return <div><button className="btn btn-soft" onClick={enable}>Enable Alerts</button>{message && <p aria-live="polite" className="muted mt-2 text-xs">{message}</p>}</div>;
}
