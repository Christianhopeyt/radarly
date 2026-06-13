"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
export function QueryToast() {
  const params = useSearchParams(); const [message,setMessage] = useState("");
  useEffect(() => { const value = params.get("success") || params.get("error"); if (!value) return; setMessage(value.replaceAll("-"," ")); const timer=setTimeout(()=>setMessage(""),4500); return()=>clearTimeout(timer); },[params]);
  return message ? <div role="status" aria-live="polite" className="fixed bottom-5 right-5 z-[80] max-w-sm rounded-xl bg-[#0b3b39] px-5 py-4 text-sm font-bold capitalize text-white shadow-2xl">{message}</div> : null;
}
