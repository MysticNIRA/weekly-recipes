/* The phone's back button (or swipe), and the browser's back arrow, close one layer at a time:
   the day picker, a Settings or Swaps page, the Settings or Swaps screen, the cooking screen (the
   timer keeps running), an open shopping list or recipe being edited, then another tab back to the
   week. Only on the plain week screen does back leave the app.

   How: whenever the app isn't on the plain week screen, it keeps one extra "guard" entry in the
   browser's history. Back uses up the guard, the app closes the top layer, and adds the guard
   again if there's still something open. On the week screen there's no guard, so back leaves. */

// Each layer: is it open, and how to close it (the same as its own on-screen button).
// Listed from the top layer down; back closes the first one that's open.
const BACK_LAYERS=[
  // The tour stays open so an accidental swipe doesn't skip it; it ends only with its own buttons.
  {open:()=>!$("tour").hidden,close:()=>{}},
  {open:()=>!$("dayPicker").hidden,close:()=>closeDayPicker()},
  {open:()=>!$("settingsPanel").hidden&&!$("settingsBack").hidden,close:()=>$("settingsBack").click()},
  {open:()=>!$("swapsPanel").hidden&&!$("swapsBack")?.hidden,close:()=>$("swapsBack").click()},
  {open:()=>Object.values(SCREENS).some(s=>!$(s.panel).hidden),close:()=>closeScreens()},
  {open:()=>view==="week"&&cooking,close:()=>backToWeek()},
  {open:()=>view==="shop"&&openListId!==null,close:()=>$("backToShopBtn").click()},
  // A draft is saved for later; a finished recipe goes through Done, which stays put if something's missing.
  {open:()=>view==="mine"&&editingId!==null,close:()=>($("myLater")||$("myDone")).click()},
  {open:()=>view!=="week",close:()=>openTab("week")}
];

const isBackGuard=state=>state?.backGuard===true;
const somethingOpen=()=>BACK_LAYERS.some(l=>l.open());
let droppingGuard=false;

// Called after anything that might open or close a layer, so there's a guard exactly when needed.
function syncBackGuard(){
  if(droppingGuard)return;
  const open=somethingOpen(),guarded=isBackGuard(history.state);
  if(open&&!guarded)history.pushState({backGuard:true},"");
  else if(!open&&guarded){droppingGuard=true;history.back()}// closed with an on-screen button: drop the guard
}

function handleBack(e){
  if(droppingGuard){droppingGuard=false;return}
  if(isBackGuard(e.state))return;// the forward arrow, back onto a guard: nothing to reopen
  BACK_LAYERS.find(l=>l.open())?.close();
  syncBackGuard();
}

function setupBackButton(){
  window.addEventListener("popstate",handleBack);
  // Layers open and close from taps and keys (Escape, Enter); check once each has been handled.
  for(const type of ["click","keyup"])document.addEventListener(type,()=>setTimeout(syncBackGuard,0));
  syncBackGuard();// the tour may already be showing on first open
}
