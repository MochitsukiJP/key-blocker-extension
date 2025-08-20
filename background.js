const defaultSettings = {
  backspace: false,
  forward: true,
  backward: true,
  f5: false,
  escape: false,
  enter: false,
  tab: false
};

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get('blockedKeys', (data) => {
    if (!data.blockedKeys) {
      chrome.storage.sync.set({ blockedKeys: defaultSettings });
    }
  });
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getSettings') {
    chrome.storage.sync.get('blockedKeys', (data) => {
      sendResponse(data.blockedKeys || defaultSettings);
    });
    return true;
  }
});