// Optional, consent-gated GA4 integration. No tracking is loaded without
// an owner-configured measurement ID and an explicit visitor opt-in.
export const ANALYTICS_CONSENT_KEY = "bazzaro-analytics-consent-v1";
type Choice = "granted" | "denied";
type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag };
let initialized = false;

export function measurementId(): string | null {
  const value = import.meta.env?.PUBLIC_GA_MEASUREMENT_ID;
  return typeof value === "string" && /^G-[A-Z0-9]{6,15}$/.test(value) ? value : null;
}

export function getAnalyticsConsent(): Choice | null {
  if (typeof window === "undefined") return null;
  try {
    const value = localStorage.getItem(ANALYTICS_CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch { return null; }
}

export function setAnalyticsConsent(choice: Choice) {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(ANALYTICS_CONSENT_KEY,choice); } catch { /* privacy storage unavailable */ }
  if (choice === "granted") {
    if (initialized && navigator.doNotTrack !== "1") {
      const id = measurementId();
      if (id) (window as unknown as Record<string,unknown>)["ga-disable-"+id] = false;
      (window as AnalyticsWindow).gtag?.("consent","update",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    } else initializeAnalytics();
  }
  else {
    (window as AnalyticsWindow).gtag?.("consent","update",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    const id = measurementId();
    if (id) (window as unknown as Record<string,unknown>)["ga-disable-"+id] = true;
  }
}

export function initializeAnalytics() {
  if (typeof window === "undefined" || initialized || getAnalyticsConsent() !== "granted") return;
  const id = measurementId();
  if (!id || /^\/(account|admin|checkout\/success)(?:\/|$)/.test(location.pathname)) return;
  if (navigator.doNotTrack === "1") return;
  const w = window as AnalyticsWindow;
  w.dataLayer ??= [];
  w.gtag ??= function() { w.dataLayer!.push(arguments); };
  (window as unknown as Record<string,unknown>)["ga-disable-"+id] = false;
  w.gtag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
  w.gtag("js",new Date());
  w.gtag("config",id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:""});
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(id);
  document.head.appendChild(script);
  initialized = true;
  w.gtag("event","page_view",{page_location:location.origin+location.pathname,page_referrer:""});
}

type CommerceEvent = "view_item" | "add_to_cart" | "begin_checkout" | "order_submitted";
interface Item { productSlug: string; price: number; qty?: number; }
export function trackCommerce(event: CommerceEvent, items: Item[]) {
  if (typeof window === "undefined" || getAnalyticsConsent() !== "granted") return;
  initializeAnalytics();
  if (!initialized) return;
  const safe = items.filter(item => /^[a-z0-9-]+$/.test(item.productSlug) && Number.isFinite(item.price) && item.price >= 0)
    .map(item => ({item_id:item.productSlug,price:item.price,quantity:item.qty||1}));
  if (!safe.length) return;
  (window as AnalyticsWindow).gtag?.("event",event,{currency:"INR",items:safe,page_location:location.origin+location.pathname,page_referrer:""});
}
