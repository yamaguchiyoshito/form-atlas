import { phenomenonGroup } from '../phenomena/kit.js';

export function adaptiveGroup(title,prefix,rows,render,tip){
 const entries=rows.trim().split('\n').map(row=>{
  const [label,description,knob,count]=row.split('｜');
  return [label,description,[[knob,68,0,100],[count,28,9,48]]]
 });
 const group=phenomenonGroup(title,prefix,entries,render,[],tip);
 for(const s of group.studies)s.release='adaptive-1776';
 return group
}
