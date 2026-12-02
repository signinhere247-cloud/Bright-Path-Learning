import {petStatus} from './petCare.js';
import {petDisplayName} from './petIdentity.js';
export function petShopSummary(save={},catalog=[]){
 const status=petStatus(save),coins=Number.isSafeInteger(save.coins)&&save.coins>=0?save.coins:0;
 const owned=new Set(Array.isArray(save.inventory)?save.inventory:[]);
 return {...status,name:petDisplayName(save),coins,items:catalog.map(item=>{const unavailable=owned.has(item.id)||(['cat','dog'].includes(item.id)&&status.adopted);return {name:item.name,price:item.price,available:!unavailable&&coins>=item.price,owned:unavailable}})};
}
export function renderPetShop(root,data,api){
 const doc=root.ownerDocument;root.replaceChildren();
 const panel=(title,detail,label,action)=>{const s=doc.createElement('section'),h=doc.createElement('h3'),p=doc.createElement('p'),b=doc.createElement('button');h.textContent=title;p.textContent=detail;b.type='button';b.textContent=label;b.onclick=action;s.append(h,p,b);root.append(s);return s};
 const pet=panel('My Pet',data.adopted?`${data.name} · ${data.label}`:'Adopt a cat or dog in the shop',data.adopted?'Care for my pet':'Adopt a pet',data.adopted?api.showPetCare:api.showShop);
 if(data.adopted){const meter=doc.createElement('meter');meter.min=0;meter.max=100;meter.value=data.mood;meter.setAttribute('aria-label',`Pet happiness ${data.mood} out of 100`);const p=doc.createElement('p');p.textContent=`Happiness ${data.mood}/100`;pet.append(p,meter)}
 panel('BrightCoins Shop',`${data.coins} BrightCoins · ${data.items.filter(i=>i.available).length} affordable new rewards`,'Browse rewards',api.showShop);
}
