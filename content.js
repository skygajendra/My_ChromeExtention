chrome.storage.local.get(['focusMode'], (result) => {
  if (result.focusMode) {
    console.log('Focus Mode Active');
  }
});