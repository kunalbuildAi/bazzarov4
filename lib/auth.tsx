"use client";

import { useMemo, useSyncExternalStore } from "react";
import { getFirebaseAuth } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  indianPhone, normalizeProfileChange, requestCustomerProfile, provisionCustomerSession,
  type CustomerIdentity, type CustomerAddress, type VerifiedCustomerProfile, type ProfileChange,
} from "./customerProfile";
import { configuredOracleOrigin } from "./oracleCheckout";

export type UserAddress = CustomerAddress;
export interface UserProfile {
  phone: string; email: string; fullName: string; memberSince: string; tier: string;
  addresses: UserAddress[];
}
type ProfileStatus = "unavailable" | "loading" | "ready" | "saving";
type Session = { identity: CustomerIdentity | null; profile: VerifiedCustomerProfile | null; status: ProfileStatus };
const initial: Session = { identity: null, profile: null, status: "unavailable" };
let session = initial;
let subscribed = false;
let generation = 0;
const listeners = new Set<() => void>();
const profileOrigin = configuredOracleOrigin;
const publish = (next: Session) => { session = next; listeners.forEach(fn=>fn()); };
const same = (a: CustomerIdentity | null,b: CustomerIdentity | null) => a?.uid===b?.uid && a?.phone===b?.phone;
function removeLegacyProfile() {
  // Undocumented local checkout/profile data is not a verified Woo account.
  if (typeof window !== "undefined") try { window.localStorage.removeItem("bazzaro-auth-user-v3"); } catch {}
}
function currentIdentity(): CustomerIdentity | null {
  try {
    const u=getFirebaseAuth()?.currentUser;
    const phone=indianPhone(u?.phoneNumber);
    return u?.uid && phone ? {uid:u.uid,phone} : null;
  } catch { return null; }
}
function isCurrent(identity: CustomerIdentity, epoch: number) {
  return epoch===generation && same(identity,session.identity) && same(identity,currentIdentity());
}
async function refreshProfile(provision=false) {
  const identity=session.identity;
  if (!identity || session.status==="saving" || typeof window==="undefined" || window.location.protocol!=="https:" || !profileOrigin()) return false;
  if (!same(identity,currentIdentity())) return false;
  const epoch=++generation;
  publish({...session,status:"loading",profile:null});
  try {
    const token=await getFirebaseAuth()?.currentUser?.getIdToken();
    if (!isCurrent(identity,epoch)) return false;
    if (!token) { publish({identity,profile:null,status:"unavailable"}); return false; }
    const profile=await (provision ? provisionCustomerSession(profileOrigin(),identity,token) : requestCustomerProfile(profileOrigin(),identity,token));
    if (!isCurrent(identity,epoch)) return false;
    publish({identity,profile,status:profile?"ready":"unavailable"});
    return Boolean(profile);
  } catch {
    if (isCurrent(identity,epoch)) publish({identity,profile:null,status:"unavailable"});
    return false;
  }
}
function syncIdentity(identity: CustomerIdentity | null, read=true) {
  if (same(identity,session.identity)) return;
  generation++;
  removeLegacyProfile();
  publish({identity,profile:null,status:"unavailable"});
  if (identity && read) void refreshProfile();
}
function subscribe(listener: ()=>void) {
  listeners.add(listener);
  if (!subscribed && typeof window!=="undefined") {
    subscribed=true;
    removeLegacyProfile();
    try {
      const auth=getFirebaseAuth();
      if (auth) onAuthStateChanged(auth,()=>syncIdentity(currentIdentity()),()=>syncIdentity(null));
    } catch { syncIdentity(null); }
  }
  return ()=>listeners.delete(listener);
}
async function mutateProfile(input: ProfileChange): Promise<boolean> {
  const {identity,profile,status}=session;
  const change=normalizeProfileChange(input);
  if (!identity || !profile || status!=="ready" || !change || !profileOrigin() ||
      typeof window==="undefined" || window.location.protocol!=="https:" || !same(identity,currentIdentity())) return false;
  const epoch=++generation;
  publish({...session,status:"saving"});
  try {
    const token=await getFirebaseAuth()?.currentUser?.getIdToken();
    if (!isCurrent(identity,epoch)) return false;
    if (!token) { publish({identity,profile:null,status:"unavailable"}); return false; }
    const result=await requestCustomerProfile(profileOrigin(),identity,token,{before:profile,change});
    if (!isCurrent(identity,epoch)) return false;
    // On uncertain write, discard stale state and require a fresh read before another edit.
    publish({identity,profile:result,status:result?"ready":"unavailable"});
    return Boolean(result);
  } catch {
    if (isCurrent(identity,epoch)) publish({identity,profile:null,status:"unavailable"});
    return false;
  }
}
function login(phone:string,_email?:string,_name?:string) {
  const identity=currentIdentity();
  if (identity && identity.phone===indianPhone(phone)) { syncIdentity(identity,false); void refreshProfile(true); }
}
function logout() {
  generation++;
  removeLegacyProfile();
  publish(initial);
  try { const auth=getFirebaseAuth(); if(auth) void signOut(auth).catch(()=>{}); } catch {}
}
export function AuthProvider({children}:{children:React.ReactNode}) { return <>{children}</>; }
export function useAuth() {
  const {identity,profile,status}=useSyncExternalStore(subscribe,()=>session,()=>initial);
  const user=useMemo<UserProfile|null>(()=>identity ? {
    phone:identity.phone,
    email:profile?.email||"",fullName:profile?.fullName||"",memberSince:profile?.memberSince||"",
    tier:profile?"Customer":"Mobile verified",addresses:profile?.addresses||[],
  } : null,[identity,profile]);
  return {
    user,isLoggedIn:Boolean(identity),identityKey:identity?.uid||null,
    profileStatus:status,profileConfigured:Boolean(profileOrigin()),
    login,logout,refreshProfile:()=>refreshProfile(false),
    updateProfile:(data: {fullName:string})=>mutateProfile({type:"set-name",fullName:data.fullName}),
    addAddress:(address:Omit<UserAddress,"id">)=>mutateProfile({type:"add-address",address}),
    deleteAddress:(id:string)=>mutateProfile({type:"delete-address",id}),
    setDefaultAddress:(id:string)=>mutateProfile({type:"set-default-address",id}),
  };
}
