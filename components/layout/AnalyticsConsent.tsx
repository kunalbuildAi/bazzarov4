import {useEffect,useState} from "react";
import {getAnalyticsConsent,initializeAnalytics,measurementId,setAnalyticsConsent} from "@/lib/analytics";

export function AnalyticsConsent() {
  const [configured,setConfigured] = useState(false);
  const [show,setShow] = useState(false);
  useEffect(()=>{
    if (!measurementId()) return;
    setConfigured(true);
    const choice = getAnalyticsConsent();
    setShow(!choice);
    if (choice === "granted") initializeAnalytics();
  },[]);
  if (!configured) return null;
  return (
    <section aria-label="Analytics preferences" className={show?"fixed left-3 right-3 bottom-3 md:left-auto md:right-4 md:max-w-sm z-50 bg-surface border border-line p-4 shadow-card rounded-brand":"bg-canvas text-center text-xs py-3"}>
      {show ? (
        <>
          <p className="font-semibold text-ink">Help us improve your shopping experience</p>
          <p className="text-xs text-muted mt-1">Optional analytics help us understand how people use the store. We do not send contact or payment details.</p>
          <div className="flex gap-3 mt-3">
            <button type="button" className="min-h-11 bg-ink text-white px-4 text-xs rounded-brand" onClick={()=>{setAnalyticsConsent("granted");setShow(false)}}>Accept analytics</button>
            <button type="button" className="min-h-11 border border-line px-4 text-xs rounded-brand" onClick={()=>{setAnalyticsConsent("denied");setShow(false)}}>Reject analytics</button>
          </div>
          <a href="/privacy/" className="inline-block mt-2 underline text-xs">Privacy policy</a>
        </>
      ) : <button type="button" className="underline min-h-10 px-2 text-muted" onClick={()=>setShow(true)}>Analytics preferences</button>}
    </section>
  );
}
