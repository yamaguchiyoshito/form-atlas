import { phenomenonGroup } from '../phenomena/kit.js';

export function materialGroup(title,prefix,rows,draw,tip){
 const entries=rows.trim().split('\n').map(row=>{
  const [label,description,amount,count]=row.split('｜');
  return [label,description,[[amount,68,10,100],[count,24,8,44]]]
 });
 const group=phenomenonGroup(title,prefix,entries,draw,[],tip);
 for(const study of group.studies)study.release='material-1728';
 return group
}
