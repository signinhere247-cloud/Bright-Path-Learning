// Adapter for the existing BrightPath lesson engine; no draft lessons are published.
export function createCurriculumBridge({getAge,getVisibleSubjects,getLessonBank,openSubject}) {
 for(const fn of [getAge,getVisibleSubjects,getLessonBank,openSubject]) if(typeof fn!=='function') throw new TypeError('Missing curriculum engine callback');
 function list(){const age=getAge();if(!Number.isInteger(age)||age<3||age>16)throw new Error('Invalid learning age');const bank=getLessonBank();return [...new Set(getVisibleSubjects(age))].filter(s=>Array.isArray(bank[s])&&bank[s].length).map(s=>({name:s,topics:bank[s].map(([title])=>title)}));}
 function launch(subject){if(!list().some(s=>s.name===subject))throw new Error('Subject unavailable for this explorer');return openSubject(subject);}
 return {list,launch};
}
