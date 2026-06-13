"use client";
export function ConfirmSubmit({ children, message, className = "btn" }: { children: React.ReactNode; message: string; className?: string }) {
  return <button className={className} type="submit" onClick={(event) => { if (!window.confirm(message)) event.preventDefault(); }}>{children}</button>;
}
