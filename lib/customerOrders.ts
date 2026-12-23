export interface WordPressOrderRecord {
  id:string; placedAt:string; status:"processing"|"shipped"|"delivered"; total:number; currency:"INR";
  paymentMethod?:"online"|"cod";
  items:Array<{slug:string;name:string;price:number;currency:"INR";qty:number}>;
  eta:string;
}
function text(raw:unknown,max:number,required=true):string|null {
  return typeof raw==="string" && raw.length<=max && (!required || raw.trim()) && !/[\u0000-\u001f\u007f]/.test(raw) ? raw : null;
}
function amount(raw:unknown):raw is number { return typeof raw==="number" && Number.isFinite(raw) && raw>=0; }
// Project known fields only. Reject the whole response on unknown statuses rather than
// fabricating a shipping milestone or silently omitting failed/refunded orders.
export function validateCustomerOrders(raw:unknown):WordPressOrderRecord[]|null {
  const orders=(raw as {orders?:unknown}|null)?.orders;
  if (!Array.isArray(orders)||orders.length>500) return null;
  const result:WordPressOrderRecord[]=[];
  const ids=new Set<string>();
  for(const o of orders) {
    if (!o||typeof o!=="object"||Array.isArray(o)) return null;
    const id=text(o.id,128),placedAt=text(o.placedAt,48),eta=text(o.eta??"",160,false);
    if (!id||ids.has(id)||!placedAt||!Number.isFinite(Date.parse(placedAt))||eta===null||
        !["processing","shipped","delivered"].includes(o.status)||o.currency!=="INR"||!amount(o.total)||
        !Array.isArray(o.items)||o.items.length>200||(o.paymentMethod!==undefined&&!["online","cod"].includes(o.paymentMethod))) return null;
    const items:WordPressOrderRecord["items"]=[];
    for(const i of o.items) {
      if(!i||typeof i!=="object"||Array.isArray(i)) return null;
      const slug=text(i.slug,128),name=text(i.name,240);
      if(!slug||!name||!amount(i.price)||i.currency!=="INR"||!Number.isInteger(i.qty)||i.qty<1||i.qty>10000) return null;
      items.push({slug,name,price:i.price,currency:"INR",qty:i.qty});
    }
    ids.add(id);
    result.push({id,placedAt,status:o.status,total:o.total,currency:"INR",items,eta,...(o.paymentMethod?{paymentMethod:o.paymentMethod}:{})});
  }
  return result;
}
