// ============================================
// ROUTER — Hash-based SPA Router
// ============================================

const routes = [];
let currentCleanup = null;

export function addRoute(pattern, handler) {
  // Convert pattern like '/product/:id' to regex
  const paramNames = [];
  const regexStr = pattern.replace(/:([^/]+)/g, (_, name) => {
    paramNames.push(name);
    return '([^/]+)';
  });
  routes.push({
    pattern,
    regex: new RegExp(`^${regexStr}$`),
    paramNames,
    handler,
  });
}

export function navigate(path) {
  window.location.hash = path;
}

export function getCurrentPath() {
  return window.location.hash.slice(1) || '/';
}

function matchRoute(path) {
  for (const route of routes) {
    const match = path.match(route.regex);
    if (match) {
      const params = {};
      route.paramNames.forEach((name, i) => {
        params[name] = decodeURIComponent(match[i + 1]);
      });
      return { handler: route.handler, params };
    }
  }
  return null;
}

async function handleRoute() {
  const path = getCurrentPath();
  const matched = matchRoute(path);
  const container = document.getElementById('page-content');
  
  // Cleanup previous page
  if (currentCleanup) {
    currentCleanup();
    currentCleanup = null;
  }
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'instant' });
  
  if (matched) {
    container.innerHTML = '';
    container.className = 'page-enter';
    const cleanup = await matched.handler(container, matched.params);
    if (typeof cleanup === 'function') {
      currentCleanup = cleanup;
    }
  } else {
    container.innerHTML = `
      <div style="min-height:60vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:4rem 2rem;">
        <h1 style="font-family:var(--font-display);font-size:var(--fs-h1);margin-bottom:1rem;">Page Not Found</h1>
        <p style="color:var(--text-secondary);margin-bottom:2rem;">The page you're looking for doesn't exist.</p>
        <a href="#/" class="btn btn-primary">Return Home</a>
      </div>`;
  }
}

export function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  // Initial route
  if (!window.location.hash) {
    window.location.hash = '/';
  }
  handleRoute();
}
