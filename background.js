chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {

  if (!tab.url) return;

  chrome.storage.local.get(
    ['blockedSites', 'focusMode', 'allowedUrl'],
    (result) => {

      const blockedSites = result.blockedSites || [];
      const focusMode = result.focusMode;
      const allowedUrl = result.allowedUrl;

      if (!focusMode) return;

      if (allowedUrl && tab.url === allowedUrl) {
        return;
      }

      const isBlocked = blockedSites.some(site =>
        tab.url.includes(site)
      );

      if (isBlocked) {
        chrome.tabs.update(tabId, {
          url: 'blocked.html'
        });
      }
    }
  );
});