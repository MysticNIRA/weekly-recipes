/* Backup: saves everything the app keeps in this browser (plan, favorites, notes, history, lists,
   My recipes, and settings) to one file, and restores it from that file. Restoring replaces what's
   here now, then reloads the page; each part of the app already checks its saved data when it
   loads, so a damaged or hand-edited backup can't put the app in a bad state. */
const BACKUP_KEYS=["weekly-recipes-overrides","weekly-recipes-date-changes","weekly-recipes-settings",
  "weekly-recipes-favorites","weekly-recipes-history","weekly-recipes-mine","weekly-recipes-notes",
  "weekly-recipes-saved-lists","weekly-recipes-shopping","weekly-recipes-tour-done"];
const BACKUP_MAX_BYTES=5_000_000;
const RESTORED_FLAG="weekly-recipes-just-restored";

// Everything saved now, as the object written to the backup file.
function makeBackup(storage,now=new Date()){
  const data={};
  for(const key of BACKUP_KEYS){
    const raw=storage.getItem(key);
    if(raw===null)continue;
    try{data[key]=JSON.parse(raw)}catch(e){}// unreadable saved data is left out rather than copied
  }
  return {app:"weekly-recipes",kind:"backup",version:1,saved:now.toISOString(),data};
}

// A parsed file → {saved, data} if it is a backup from this app, or {error} saying what's wrong.
function readBackup(file){
  const notBackup={error:"That file isn't a Weekly Recipes backup. Pick a file made with Save a backup."};
  if(!file||typeof file!=="object"||file.app!=="weekly-recipes")return notBackup;
  if(file.kind==="my-recipes")return {error:"That file is a My recipes export. Import it from My recipes instead."};
  if(file.kind!=="backup"||!file.data||typeof file.data!=="object"||Array.isArray(file.data))return notBackup;
  const data={};
  for(const key of BACKUP_KEYS)if(Object.hasOwn(file.data,key))data[key]=file.data[key];
  if(!Object.keys(data).length)return {error:"That backup is empty, so there is nothing to restore."};
  const saved=new Date(file.saved);
  return {saved:isNaN(saved)?null:saved,data};
}

// Replaces everything saved with the backup's data. Anything the backup doesn't have is cleared,
// so the app ends up exactly as it was when the backup was saved.
function restoreBackup(storage,data){
  for(const key of BACKUP_KEYS){
    if(Object.hasOwn(data,key))storage.setItem(key,JSON.stringify(data[key]));
    else storage.removeItem(key);
  }
}

function backupFileName(now=new Date()){
  const pad=n=>String(n).padStart(2,"0");
  return `weekly-recipes-backup-${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}.json`;
}

/* ---------- the Backup page in Settings ---------- */
let pendingRestore=null;
function backupStatus(text){$("backupStatus").textContent=text}
function saveBackupFile(){
  const now=new Date();
  const url=URL.createObjectURL(new Blob([JSON.stringify(makeBackup(localStorage,now),null,1)],{type:"application/json"}));
  const a=document.createElement("a");a.href=url;a.download=backupFileName(now);document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  backupStatus(`Saved ✓ Look for ${backupFileName(now)} in your downloads.`);
}
function showRestoreConfirm(backup){
  pendingRestore=backup;
  const when=backup.saved?backup.saved.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric",year:"numeric"}):"an unknown date";
  $("restoreConfirmText").textContent=`This backup is from ${when}. Restoring it replaces your plan, favorites, notes, history, lists, My recipes, and settings on this device.`;
  $("restoreConfirm").hidden=false;
  backupStatus("");
  $("restoreYesBtn").focus();
}
function hideRestoreConfirm(){pendingRestore=null;$("restoreConfirm").hidden=true}
function pickBackupFile(file){
  $("restoreFile").value="";// so picking the same file again still counts as a change
  if(!file)return;
  hideRestoreConfirm();
  if(file.size>BACKUP_MAX_BYTES)return backupStatus("That file is too big to be a backup.");
  const reader=new FileReader();
  reader.onerror=()=>backupStatus("That file couldn't be opened.");
  reader.onload=()=>{
    let parsed;
    try{parsed=JSON.parse(reader.result)}catch(e){return backupStatus("That file couldn't be read. Pick a file made with Save a backup.")}
    const backup=readBackup(parsed);
    if(backup.error)return backupStatus(backup.error);
    showRestoreConfirm(backup);
  };
  reader.readAsText(file);
}
function confirmRestore(){
  if(!pendingRestore)return;
  try{restoreBackup(localStorage,pendingRestore.data)}
  catch(e){return backupStatus("Couldn't restore: this browser's storage is full or turned off.")}
  sessionStorage.setItem(RESTORED_FLAG,"1");
  location.reload();
}

// Called once by the main script when the page starts.
function setupBackup(){
  $("saveBackupBtn").onclick=saveBackupFile;
  $("restoreBackupBtn").onclick=()=>$("restoreFile").click();
  $("restoreFile").onchange=e=>pickBackupFile(e.target.files[0]);
  $("restoreYesBtn").onclick=confirmRestore;
  $("restoreNoBtn").onclick=()=>{hideRestoreConfirm();backupStatus("Nothing changed.")};
  // After the reload that finishes a restore, say it worked.
  if(sessionStorage.getItem(RESTORED_FLAG)==="1"){
    sessionStorage.removeItem(RESTORED_FLAG);
    showToast("Backup restored ✓");
  }
}
