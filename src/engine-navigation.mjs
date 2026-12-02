import {createCurriculumBridge} from './curriculum-bridge.mjs';
import {mountSubjectNavigation} from './subject-navigation.mjs';
// Mount inside the existing app, using its real state and lesson functions.
export function connectLessonEngine({container,activeProfile,visibleSubjects,lessonBank,showLessons}) {
 const bridge=createCurriculumBridge({getAge:()=>activeProfile().age,getVisibleSubjects:visibleSubjects,getLessonBank:()=>lessonBank,openSubject:showLessons});
 return mountSubjectNavigation({container,bridge});
}
