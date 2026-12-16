(() => {
  'use strict';

  const script = document.currentScript;
  const body = document.querySelector('article.sn > .article-body');
  // Explicit production host: a production build on a preview URL must stay quiet.
  if (!script || !body || body.dataset.umamiEngagementInitialized ||
      location.origin !== `https://${script.dataset.engagementHost}` ||
      !script.dataset.articlePath || typeof window.umami?.track !== 'function') return;

  body.dataset.umamiEngagementInitialized = 'true';
  const articlePath = script.dataset.articlePath;
  const sent = new Set();
  let visibleMs = 0;
  let startedAt = null;
  let timer = null;
  let stopped = false;
  let observer;
  let marker;

  function updateTime() {
    if (startedAt === null) return;
    const now = performance.now();
    visibleMs += Math.max(0, now - startedAt);
    startedAt = now;
  }

  function stopTimer() {
    clearInterval(timer);
    timer = null;
  }

  function stop() {
    stopped = true;
    startedAt = null;
    stopTimer();
    observer?.disconnect();
    marker?.remove();
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('pagehide', pause);
    window.removeEventListener('pageshow', resume);
  }

  function send(name) {
    if (stopped || sent.has(name)) return;
    // At most one attempt per event. Retrying an ambiguous failure could duplicate it.
    sent.add(name);
    try {
      Promise.resolve(window.umami.track(name, {
        article_path: articlePath,
        visible_seconds: Math.floor(visibleMs / 1000),
      })).catch(stop);
    } catch {
      stop();
    }
    if (sent.size === 4) stop();
  }

  function checkMilestones() {
    if (visibleMs >= 30000) send('article_view_30s');
    if (visibleMs >= 60000) {
      send('article_view_60s');
      stopTimer();
    }
  }

  function tick() {
    updateTime();
    checkMilestones();
  }

  function checkEnd() {
    if (stopped || startedAt === null || document.visibilityState !== 'visible' || !marker) return;
    const rect = marker.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < document.documentElement.clientHeight &&
        rect.right > 0 && rect.left < document.documentElement.clientWidth) {
      tick();
      send('article_end_reached');
      observer?.disconnect();
    }
  }

  function pause() {
    updateTime();
    startedAt = null;
    stopTimer();
    checkMilestones();
  }

  function resume() {
    if (stopped || startedAt !== null || document.visibilityState !== 'visible') return;
    startedAt = performance.now();
    if (!sent.has('article_view_60s')) timer = setInterval(tick, 1000);
    // Also check here: an observer callback may have arrived while the tab was hidden.
    checkEnd();
  }

  function onVisibilityChange() {
    if (document.visibilityState === 'visible') resume();
    else pause();
  }

  // Record the page opening even if it was loaded in a background tab.
  send('article_view_0s');
  if (stopped) return;

  if ('IntersectionObserver' in window) {
    marker = document.createElement('span');
    marker.setAttribute('aria-hidden', 'true');
    marker.style.cssText = 'display:block;height:1px;margin-top:-1px;pointer-events:none;';
    body.append(marker);
    observer = new IntersectionObserver(checkEnd);
    observer.observe(marker);
  }
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('pagehide', pause);
  window.addEventListener('pageshow', resume);
  resume();
})();
