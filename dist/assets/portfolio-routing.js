(function (root) {
  'use strict';
  const origins = {
    uiux: 'https://dominic-onuminya-portfolio.vercel.app',
    graphic: 'https://onuminya-dominic.vercel.app'
  };
  const host = root.location.hostname || '';
  const graphicHost = host === 'onuminya-dominic.vercel.app' ||
    (host.startsWith('onuminya-dominic-') && host.endsWith('.vercel.app'));
  const discipline = graphicHost ? 'graphic' : 'uiux';
  const local = host === '' || host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
  function publicUrl(value) {
    if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//') || local) return value;
    const match = value.match(/^\/(uiux|graphic)(?=\/|\?|#|$)/);
    if (!match) return value;
    let remainder = value.slice(match[0].length);
    if (!remainder || remainder.startsWith('#') || remainder.startsWith('?')) remainder = '/' + remainder;
    return match[1] === discipline ? remainder : origins[match[1]] + remainder;
  }
  function internalPath(path) {
    if (/^\/(uiux|graphic)(?:\/|$)/.test(path)) return path;
    if (path === '/about' && discipline === 'uiux') return path;
    return '/' + discipline + (path === '/' ? '' : path);
  }
  function canonicalize() {
    if (local) return;
    const current = root.location.pathname + root.location.search + root.location.hash;
    const target = publicUrl(current);
    if (target === current) return;
    if (target.startsWith('https://')) root.location.replace(target);
    else root.history.replaceState(root.history.state, '', target);
  }
  root.PortfolioRouting = { discipline, publicUrl, internalPath, canonicalize };
})(window);
