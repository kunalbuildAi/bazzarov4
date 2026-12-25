// Pure planning arithmetic. These functions never contact a server or use inventory.
const nonnegative=(n:number)=>Number.isFinite(n)&&n>=0;
const positive=(n:number)=>nonnegative(n)&&n>0;
const within=(n:number,max:number)=>nonnegative(n)&&n<=max;
const round=(n:number)=>Math.round((n+Number.EPSILON)*100)/100;

export function hoopGeometry(outer:number,thickness:number){
  if(!positive(outer)||!positive(thickness)||outer>1000||thickness>1000||2*thickness>=outer)return null;
  return {inner:round(outer-2*thickness),outer,thickness};
}

export function toteFit(itemWidth:number,itemHeight:number,itemDepth:number,insideWidth:number,insideHeight:number,insideDepth:number,openingWidth:number,margin:number){
  if(![itemWidth,itemHeight,itemDepth,insideWidth,insideHeight,insideDepth,openingWidth].every(n=>positive(n)&&n<=1000)||!within(margin,100))return null;
  // Margin is total extra clearance per dimension, including at the opening.
  const orientations=[{name:"Portrait",wide:itemWidth,tall:itemHeight},{name:"Landscape",wide:itemHeight,tall:itemWidth}];
  return orientations.map(o=>{
    const clearance={width:round(insideWidth-o.wide-margin),height:round(insideHeight-o.tall-margin),depth:round(insideDepth-itemDepth-margin),opening:round(openingWidth-o.wide-margin)};
    return {name:o.name,clearance,passes:Object.values(clearance).every(n=>n>=0)};
  });
}

export function giftingBudget(total:number,recipients:number,reserveUnits:number,nonItemCosts:number){
  if(!within(total,10000000)||!within(nonItemCosts,10000000)||!Number.isInteger(recipients)||recipients<1||recipients>100000||!Number.isInteger(reserveUnits)||reserveUnits<0||reserveUnits>100000)return null;
  // All currency calculations are in paise; round budgets down to avoid overspend.
  const totalPaise=Math.floor(round(total)*100+0.00001),costPaise=Math.round(round(nonItemCosts)*100);
  const units=recipients+reserveUnits;
  if(costPaise>totalPaise)return {units,available:0,perItem:0,leftover:0,shortfall:(costPaise-totalPaise)/100};
  const available=totalPaise-costPaise,per=Math.floor(available/units);
  return {units,available:available/100,perItem:per/100,leftover:(available-per*units)/100,shortfall:0};
}
