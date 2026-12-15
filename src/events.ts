// Local totals only. No personal identifiers or network requests.
export function track(action:string, item=''){
  const key=['portfolio',action,item].filter(Boolean).join(':');
  try { localStorage.setItem(key,String(Number(localStorage.getItem(key))+1)) } catch { /* storage disabled */ }
  window.dispatchEvent(new CustomEvent('portfolio-event',{detail:{action,item}}));
}
