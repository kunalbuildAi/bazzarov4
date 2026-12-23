/** Proposed authenticated WordPress v2 profile contract. Not enabled without a verified HTTPS origin. */
export type CustomerIdentity = { uid: string; phone: string };
export type CustomerAddress = {
  id: string; fullName: string; phone: string; addressLine1: string; addressLine2?: string;
  city: string; state: string; postalCode: string; isDefault?: boolean;
};
export type AddressInput = Omit<CustomerAddress, "id">;
export type VerifiedCustomerProfile = CustomerIdentity & {
  revision: string; fullName: string; email: string; memberSince: string; addresses: CustomerAddress[];
};
export type ProfileChange =
  | { type: "set-name"; fullName: string }
  | { type: "add-address"; address: AddressInput }
  | { type: "delete-address"; id: string }
  | { type: "set-default-address"; id: string };

function record(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
}
function field(value: unknown, max: number, required = false): string | null {
  if (typeof value !== "string" || value.length > max || /[\u0000-\u001f\u007f]/.test(value)) return null;
  const text = value.trim();
  return required && !text ? null : text;
}
function identifier(value: unknown): string | null {
  return typeof value === "string" && /^[A-Za-z0-9_.:-]{1,128}$/.test(value) ? value : null;
}
export function indianPhone(value: unknown): string | null {
  if (typeof value !== "string" || !/^[\d+ ()-]{10,24}$/.test(value)) return null;
  const digits = value.replace(/\D/g, "");
  const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(local) ? "+91" + local : null;
}
function addressInput(value: unknown): AddressInput | null {
  const r = record(value);
  if (!r) return null;
  const fullName = field(r.fullName, 100, true);
  const phone = indianPhone(r.phone);
  const addressLine1 = field(r.addressLine1, 180, true);
  const addressLine2 = field(r.addressLine2 ?? "", 180);
  const city = field(r.city, 80, true);
  const state = field(r.state, 80, true);
  const postalCode = typeof r.postalCode === "string" && /^[1-9]\d{5}$/.test(r.postalCode) ? r.postalCode : null;
  if (!fullName || !phone || !addressLine1 || addressLine2 === null || !city || !state || !postalCode || typeof r.isDefault !== "boolean") return null;
  return { fullName, phone, addressLine1, addressLine2, city, state, postalCode, isDefault: r.isDefault };
}
export function validateCustomerProfile(value: unknown, identity: CustomerIdentity): VerifiedCustomerProfile | null {
  const envelope = record(value);
  const p = record(envelope?.profile);
  if (!p || p.uid !== identity.uid || indianPhone(p.phone) !== indianPhone(identity.phone) || !indianPhone(identity.phone)) return null;
  const phone = indianPhone(p.phone)!;
  const revision = identifier(p.revision);
  const fullName = field(p.fullName, 100);
  const email = field(p.email, 254);
  const memberSince = field(p.memberSince ?? "", 10);
  if (!revision || fullName === null || email === null || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ||
      memberSince === null || (memberSince && !/^\d{4}-\d{2}-\d{2}$/.test(memberSince)) ||
      !Array.isArray(p.addresses) || p.addresses.length > 30) return null;
  const addresses: CustomerAddress[] = [];
  const ids = new Set<string>();
  for (const raw of p.addresses) {
    const r = record(raw);
    const id = identifier(r?.id);
    const addr = addressInput(raw);
    if (!id || !addr || ids.has(id)) return null;
    ids.add(id);
    addresses.push({ id, ...addr });
  }
  if (addresses.filter(a=>a.isDefault).length > 1) return null;
  return { uid: identity.uid, phone, revision, fullName, email, memberSince, addresses };
}
export function normalizeProfileChange(change: unknown): ProfileChange | null {
  const c = record(change);
  if (!c) return null;
  if (c.type === "set-name") {
    const fullName = field(c.fullName, 100, true);
    return fullName ? {type:"set-name",fullName} : null;
  }
  if (c.type === "add-address") {
    const address = addressInput(c.address);
    return address ? {type:"add-address",address} : null;
  }
  if (c.type === "delete-address" || c.type === "set-default-address") {
    const id = identifier(c.id);
    return id ? {type:c.type,id} : null;
  }
  return null;
}
function confirmsChange(before: VerifiedCustomerProfile, after: VerifiedCustomerProfile, change: ProfileChange): boolean {
  if (before.revision === after.revision) return false;
  if (change.type === "set-name") return after.fullName === change.fullName;
  if (change.type === "delete-address") return before.addresses.some(x=>x.id===change.id) && !after.addresses.some(x=>x.id===change.id);
  if (change.type === "set-default-address") return after.addresses.some(x=>x.id===change.id && x.isDefault);
  const a = change.address;
  return after.addresses.some(x=>!before.addresses.some(b=>b.id===x.id) &&
    x.fullName===a.fullName && x.phone===a.phone && x.addressLine1===a.addressLine1 &&
    (x.addressLine2||"")===(a.addressLine2||"") && x.city===a.city && x.state===a.state &&
    x.postalCode===a.postalCode && (!a.isDefault || x.isDefault));
}

export function customerProfileOrigin(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw) return null;
  try {
    const u = new URL(raw);
    return u.protocol === "https:" && !u.username && !u.password && u.pathname === "/" && !u.search && !u.hash ? u.origin : null;
  } catch { return null; }
}
// Fixed endpoint path: never send identity, address data, or credentials in URL.
export async function requestCustomerProfile(
  originValue: unknown,
  identity: CustomerIdentity,
  token: string,
  pending?: { before: VerifiedCustomerProfile; change: ProfileChange },
): Promise<VerifiedCustomerProfile | null> {
  const origin = customerProfileOrigin(originValue);
  if (!origin || !identity.uid || !indianPhone(identity.phone) || typeof token !== "string" || !token || /\s/.test(token)) return null;
  const change = pending && normalizeProfileChange(pending.change);
  if (pending && (!change || pending.before.uid!==identity.uid || pending.before.phone!==indianPhone(identity.phone) || !identifier(pending.before.revision))) return null;
  try {
    const response = await fetch(origin+"/wp-json/bazzaro/v2/customer/profile", {
      method: pending ? "PATCH" : "GET",
      credentials:"omit", cache:"no-store", redirect:"error", signal:AbortSignal.timeout(15000),
      headers: {Authorization:"Bearer "+token, ...(pending ? {"Content-Type":"application/json"} : {})},
      ...(pending ? {body:JSON.stringify({revision:pending.before.revision,change})} : {}),
    });
    if (!response.ok) return null;
    const profile = validateCustomerProfile(await response.json(),identity);
    return profile && (!pending || (change && confirmsChange(pending.before,profile,change))) ? profile : null;
  } catch { return null; }
}

// Explicitly invoked only after successful mobile OTP, never on page refresh.
export async function provisionCustomerSession(originValue:unknown,identity:CustomerIdentity,token:string):Promise<VerifiedCustomerProfile|null>{
  const origin=customerProfileOrigin(originValue);
  if(!origin||!identity.uid||!indianPhone(identity.phone)||typeof token!=="string"||!token||/\s/.test(token))return null;
  try {
    const response=await fetch(origin+"/wp-json/bazzaro/v2/customer/session",{method:"POST",credentials:"omit",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(15000),headers:{Authorization:"Bearer "+token}});
    return response.ok?validateCustomerProfile(await response.json(),identity):null;
  }catch{return null;}
}
