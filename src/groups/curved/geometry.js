import { phenomenonGroup } from '../phenomena/kit.js';

export function curvedGroup(title,prefix,rows,draw,tip){
 const entries=rows.trim().split('\n').map(row=>{
  const [label,description,amount,count]=row.split('｜');
  return [label,description,[[amount,61,8,96],[count,16,5,30]]]
 });
 const group=phenomenonGroup(title,prefix,entries,draw,[],tip);
 for(const study of group.studies)study.release='curved-1752';
 return group;
}

// Unit Poincaré disc. Isometry z -> (z+a)/(1+conjugate(a)z).
export function discShift([x,y],[u,v]){
 const r=1+x*u+y*v,i=y*u-x*v,d=r*r+i*i;
 return [((x+u)*r+(y+v)*i)/d,((y+v)*r-(x+u)*i)/d]
}
export function discKlein([x,y]){
 const k=2/(1+x*x+y*y);
 return [k*x,k*y]
}
export function kleinDisc([x,y]){
 const k=1/(1+Math.sqrt(Math.max(0,1-x*x-y*y)));
 return [k*x,k*y]
}
// A straight segment in Klein coordinates is a geodesic in either model.
export function discArc(A,B){
 const [x,y]=discKlein(A),[X,Y]=discKlein(B);
 return s=>kleinDisc([x+(X-x)*s,y+(Y-y)*s])
}
export function globePoint(longitude,latitude){
 const r=Math.cos(latitude);
 return [r*Math.cos(longitude),r*Math.sin(longitude),Math.sin(latitude)]
}
export function globeArc(A,B){
 const angle=Math.acos(Math.max(-1,Math.min(1,A.reduce((d,x,i)=>d+x*B[i],0))));
 if(angle<1e-7)return ()=>A;
 const weight=s=>Math.sin(angle*s)/Math.sin(angle);
 return s=>A.map((x,i)=>weight(1-s)*x+weight(s)*B[i])
}
