// A future first-party analytics adapter can subscribe to site:metric.
// Only route names, selected configuration categories and event names are exposed.
(() => {
  const known = new Set(['home','invest','plans','contact','delivery','developer','account','node','client','download','faq','about','privacy','terms','cookies']);
  const routeFrom = url => {
    const name = (url.hash.slice(1).split('?')[0] || url.pathname.slice(1) || 'home');
    return known.has(name) ? name : 'home';
  };
  const route = () => routeFrom(new URL(location.href));
  const emit = (name, details={}) => {
    if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
    window.dispatchEvent(new CustomEvent('site:metric',{detail:{name,route:route(),...details}}));
  };
  let previous = '';
  function view() {
    const current = route();
    if (previous === current) return;
    previous = current;
    emit('page_view');
    if(current === 'plans') emit('plans_view');
    if(current === 'contact') emit('consultation_start');
  }
  document.addEventListener('click',e => {
    const target = e.target.closest?.('a[href],button[data-count]');
    if (!target) return;
    if (target.matches('button[data-count]')) {emit('calculator_use',{control:'quantity'});return;}
    const url = new URL(target.href,location.href);
    if (url.origin !== location.origin || url.hash === '#content') return;
    const destination = routeFrom(url);
    if (destination === 'contact' && route() !== 'contact') {
      try {sessionStorage.setItem('nexusLeadSource',route());} catch {}
    }
    emit(target.closest('nav,header,footer')?'navigation_click':'cta_click',{destination});
  },true);
  document.addEventListener('change',e => {
    if (route() !== 'plans') return;
    const field = e.target;
    if (field.matches('[name="nx-device"],[name="nx-tier"]')) {
      const control = field.name === 'nx-tier' ? 'tier' : 'device';
      emit('calculator_use',{control}); emit('plan_select',{control,option:field.value});
    } else if(field.id === 'nx-qty') emit('calculator_use',{control:'quantity'});
  });
  window.addEventListener('nexus:lead-saved',()=>emit('lead_submit'));
  window.addEventListener('hashchange',view);
  window.addEventListener('popstate',view);
  view();
})();
