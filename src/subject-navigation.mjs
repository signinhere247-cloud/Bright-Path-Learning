// UI integration for the existing curriculum bridge. No persistence or rewards here.
export function mountSubjectNavigation({container,bridge,document=container.ownerDocument}) {
 const render=()=>{
  container.replaceChildren();
  for(const subject of bridge.list()) {
   const button=document.createElement('button');
   button.type='button'; button.textContent=subject.name;
   button.addEventListener('click',()=>bridge.launch(subject.name));
   container.append(button);
  }
  if(!container.childElementCount) {const p=document.createElement('p');p.textContent='No published subjects available for this explorer.';container.append(p);}
 };
 render();return {refresh:render};
}
