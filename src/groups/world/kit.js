import { phenomenonGroup } from '../phenomena/kit.js';

export function worldGroup(title,prefix,rows,render,controls,tip){
 const group=phenomenonGroup(title,prefix,rows.trim().split('\n').map(s=>s.split('｜')),render,controls,tip);
 for(const study of group.studies)study.release='world-1644';
 return group;
}
