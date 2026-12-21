// Chromium can give a file:// page an empty local store after navigation,
// even on a reload. Mirror this folder's practice data for the current tab.
// Never override an existing value or work around a browser access denial.
const folder=location.protocol==='file:'?location.pathname.slice(0,location.pathname.lastIndexOf('/')+1):'';
const tabKey=k=>'ce124.tab:'+folder+':'+k;
function mirror(k,value){
 if(!folder)return;
 try{
  if(value==null)sessionStorage.removeItem(tabKey(k));
  else sessionStorage.setItem(tabKey(k),value);
 }catch{
  // If the new snapshot exceeded the quota, don't restore an older one.
  try{sessionStorage.removeItem(tabKey(k))}catch{}
 }
}
module.exports={
 getItem(k){
  const value=localStorage.getItem(k);
  if(!folder)return value;
  if(value!==null){mirror(k,value);return value}
  try{return sessionStorage.getItem(tabKey(k))}catch{return null}
 },
 setItem(k,value){
  localStorage.setItem(k,value);
  mirror(k,value)
 },
 removeItem(k){
  localStorage.removeItem(k);
  mirror(k,null)
 }
};
