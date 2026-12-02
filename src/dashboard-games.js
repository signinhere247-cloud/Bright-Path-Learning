import {DISCOVERIES,discoveryStatus} from './villageActivities.js';
export function dashboardGames(save,day=new Date().toISOString().slice(0,10)){
 return DISCOVERIES.map(({id,name})=>({id,name,claimed:discoveryStatus(save,id,day)}));
}
export function renderDashboardGames(root,games,api){
 const doc=root.ownerDocument;root.replaceChildren();
 const heading=doc.createElement('h2');heading.textContent='Learning games';root.append(heading);
 const intro=doc.createElement('p');intro.textContent='Quick discovery quizzes for practice. Earn 8 BrightCoins per correct discovery once per day.';root.append(intro);
 const grid=doc.createElement('div');grid.className='bp-tiles';
 for(const game of games){const b=doc.createElement('button');b.type='button';b.textContent=game.name+' · '+(game.claimed?'Practise again':'8 BrightCoins available');b.onclick=()=>api.openDiscovery(game.id);grid.append(b)}
 root.append(grid);
}
