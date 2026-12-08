/* The phone's back button (or swipe), and the browser's back arrow, close one layer at a time:
   the day picker, a Settings or Swaps page, the Settings or Swaps screen, the cooking screen (the
   timer keeps running), an open shopping list or recipe being edited, then another tab back to the
   week. Only on the plain week screen does back leave the app.

   How: the app keeps one browser history step for each open layer, so back has something to use
   up. Steps are only ever added right after a tap or key press. Chrome on Android skips history
   steps a page adds without one (it stops sites from trapping people), so adding a step after a
   back swipe would make the next swipe leave the app. Back only moves through steps that exist. */

// Each layer: is it open, and how to close it (the same as its own on-screen button).
// Listed from the top layer down; back closes the first one that's open.
const BACK_LAYERS=[
  // The tour can't be closed by back, so an accidental swipe doesn't skip it; it ends only with its own buttons.
  {open:()=>!$("tour").hidden,close:null},
  {open:()=>!$("dayPicker").hidden,close:()=>closeDayPicker()},
  {open:()=>!$("settingsPanel").hidden&&!$("settingsBack").hidden,close:()=>$("settingsBack").click()},
  {open:()=>!$("swapsPanel").hidden&&$("swapsBack")?.hidden===false,close:()=>$("swapsBack").click()},
  {open:()=>Object.values(SCREENS).some(s=>!$(s.panel).hidden),close:()=>closeScreens()},
  {open:()=>view==="week"&&cooking,close:()=>backToWeek()},
  {open:()=>view==="shop"&&openListId!==null,close:()=>$("backToShopBtn").click()},
  // A draft is saved for later; a finished recipe goes through Done, which stays put if something's missing.
  {open:()=>view==="mine"&&editingId!==null,close:()=>($("myLater")||$("myDone")).click()},
  {open:()=>view!=="week",close:()=>openTab("week")}
];

const openLayers=()=>BACK_LAYERS.filter(l=>l.open()).length;
const historyDepth=()=>history.state?.backDepth||0;
let movingThroughHistory=false;// set while the app itself moves back or forward, so popstate ignores it

// Move through steps that already exist (never adds any).
function moveHistory(by){
  if(!by)return;
  movingThroughHistory=true;
  history.go(by);
}

// After a tap or key: one step per open layer. New steps are added here, where Chrome allows it.
function syncBackSteps(){
  if(movingThroughHistory)return;
  const want=openLayers(),have=historyDepth();
  for(let d=have+1;d<=want;d++)history.pushState({backDepth:d},"");
  if(want<have)moveHistory(want-have);// closed with an on-screen button: drop the extra steps
}

// Back (or forward) moved to a step: close layers down to that depth.
function handleBack(){
  if(movingThroughHistory){movingThroughHistory=false;return}
  const depth=historyDepth();
  while(openLayers()>depth){
    const top=BACK_LAYERS.find(l=>l.open()),before=openLayers();
    if(!top.close)break;// the tour: stay
    top.close();
    if(openLayers()>=before)break;// e.g. a recipe that can't be saved yet stays open to show what's missing
  }
  // Something stayed open (step forward again), or forward was pressed (nothing to reopen): line up.
  moveHistory(openLayers()-depth);
}

function setupBackButton(){
  window.addEventListener("popstate",handleBack);
  // Layers open and close from taps and keys (Escape, Enter); check once each has been handled.
  for(const type of ["click","keyup"])document.addEventListener(type,()=>setTimeout(syncBackSteps,0));
  // A reload keeps the old steps but starts on the week (or the tour); drop steps for layers that aren't open.
  if(historyDepth()>openLayers())moveHistory(openLayers()-historyDepth());
}
