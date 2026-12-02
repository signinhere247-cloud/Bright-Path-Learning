import {questProgress} from './dailyQuests.js';
import {learningGoalProgress} from './learningGoals.js';
import {validateLearningHistory} from './learningHistory.js';
import {progressSummary} from './lessonProgress.js';
export function dashboardProgress(save,subjects,now=new Date()){
 const day=now.toISOString().slice(0,10), start=new Date(now);start.setUTCHours(0,0,0,0);start.setUTCDate(start.getUTCDate()-6);
 const history=validateLearningHistory(save?.lessonHistory).filter(h=>Date.parse(h.at)>=+start&&Date.parse(h.at)<=+now&&subjects.includes(h.subject));
 return {quests:questProgress(save,day),goal:learningGoalProgress(save,subjects),completed:progressSummary(save,subjects).total,weekly:subjects.map(subject=>({subject,attempts:history.filter(h=>h.subject===subject).length,passed:history.filter(h=>h.subject===subject&&h.passed).length})).filter(r=>r.attempts>0)};
}
export function renderDashboardProgress(container,data,api){
 const doc=container.ownerDocument;container.replaceChildren();
 const panel=(title)=>{const section=doc.createElement('section'),h=doc.createElement('h3');h.textContent=title;section.append(h);container.append(section);return section};
 const line=(p,text)=>{const el=doc.createElement('p');el.textContent=text;p.append(el)};
 const button=(p,label,action)=>{const b=doc.createElement('button');b.type='button';b.textContent=label;b.onclick=action;p.append(b)};
 const daily=panel('Daily goals');for(const q of data.quests)line(daily,`${q.description}: ${q.count}/${q.goal}${q.claimed?' · Reward claimed':''}`);button(daily,'View daily quests',api.showDailyQuests);
 const goal=panel('My learning goal');line(goal,data.goal?`${data.goal.subject}: ${data.goal.progress}/${data.goal.target} topics`:'Choose your own learning goal.');button(goal,'Manage learning goal',api.showLearningGoals);
 const weekly=panel('Last 7 days');line(weekly,`${data.completed} topics completed overall`);if(!data.weekly.length)line(weekly,'No recorded lesson attempts this week yet.');for(const r of data.weekly)line(weekly,`${r.subject}: ${r.passed}/${r.attempts} attempts passed`);button(weekly,'View learning progress',api.showLearningDashboard);
}
