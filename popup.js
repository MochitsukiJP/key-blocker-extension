const defaultSettings = {
  backspace: false,
  forward: true,
  backward: true,
  f5: false,
  escape: false,
  enter: false,
  tab: false
};

function loadSettings() {
  chrome.storage.sync.get('blockedKeys', (data) => {
    const settings = data.blockedKeys || defaultSettings;
    
    Object.keys(settings).forEach(key => {
      const checkbox = document.getElementById(key);
      if (checkbox) {
        checkbox.checked = settings[key];
      }
    });
  });
}

function saveSettings() {
  const settings = {};
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');
  
  checkboxes.forEach(checkbox => {
    settings[checkbox.id] = checkbox.checked;
  });
  
  chrome.storage.sync.set({ blockedKeys: settings }, () => {
    showStatus('設定を保存しました', 'success');
    
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach(tab => {
        chrome.tabs.sendMessage(tab.id, { 
          action: 'updateSettings', 
          settings: settings 
        }).catch(() => {});
      });
    });
  });
}

function showStatus(message, type) {
  const statusElement = document.getElementById('status');
  statusElement.textContent = message;
  statusElement.className = `status show ${type}`;
  
  setTimeout(() => {
    statusElement.classList.remove('show');
  }, 2000);
}

document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', saveSettings);
  });
});