import {achievementGallery} from './achievementGallery.js';
import {achievementCollectionSummary} from './achievementCollectionSummary.js';
export function dashboardRewards(save,subjects,day=new Date().toISOString().slice(0,10)){
 const gallery=achievementGallery(save,subjects,day);
 return {coins:Number.isSafeInteger(save?.coins)&&save.coins>=0?save.coins:0,...achievementCollectionSummary(gallery),badges:gallery.groups.flatMap(g=>g.items).filter(b=>b.earned).slice(0,4).map(b=>({id:b.id,title:b.title}))};
}
export function renderDashboardRewards(root,data,api){
 const doc=root.ownerDocument;root.replaceChildren();
 const panel=(title,detail,label,action)=>{const s=doc.createElement('section'),h=doc.createElement('h3'),p=doc.createElement('p'),b=doc.createElement('button');h.textContent=title;p.textContent=detail;b.type='button';b.textContent=label;b.onclick=action;s.append(h,p,b);root.append(s);return s};
 panel('My BrightCoins',`${data.coins} available`,'Visit reward shop',api.showShop);
 const s=panel('My achievements',`${data.earned} of ${data.total} collected`,'Open achievement gallery',api.showAchievementGallery);
 for(const badge of data.badges){const p=doc.createElement('p');p.textContent=badge.title;s.append(p)}
 if(!data.badges.length){const p=doc.createElement('p');p.textContent='Your first achievement will appear here.';s.append(p)}
}
