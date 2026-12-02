export function homeAvatarSummary(save={}){
 return {name:typeof save.profile==='string'?save.profile:'Explorer',placed:Array.isArray(save.placed)?save.placed.length:0};
}
export function renderHomeAvatar(root,data,api){
 const doc=root.ownerDocument;root.replaceChildren();
 for(const [title,detail,label,action] of [['My Avatar',data.name,'Customise avatar',api.showProfile],['My Home',`${data.placed} furniture items placed`,'Visit my home',api.showHome]]){
 const panel=doc.createElement('section'),h=doc.createElement('h3'),p=doc.createElement('p'),b=doc.createElement('button');h.textContent=title;p.textContent=detail;b.textContent=label;b.type='button';b.onclick=action;panel.append(h,p,b);root.append(panel);
 }
}
