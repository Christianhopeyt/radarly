"use client";
export default function ErrorPage({ reset }: { reset: () => void }) { return <div className="shell py-20"><div className="card p-10 text-center"><h1 className="text-2xl font-black">Something did not load.</h1><p className="muted mt-2">Check the database connection and try again.</p><button className="btn btn-primary mt-5" onClick={reset}>Try again</button></div></div>; }
