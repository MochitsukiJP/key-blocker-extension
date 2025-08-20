let blockedKeys = {
  backspace: false,
  forward: true,
  backward: true,
  f5: false,
  escape: false,
  enter: false,
  tab: false
};

chrome.storage.sync.get('blockedKeys', (data) => {
  if (data.blockedKeys) {
    blockedKeys = data.blockedKeys;
  }
});

chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'sync' && changes.blockedKeys) {
    blockedKeys = changes.blockedKeys.newValue;
  }
});

function isInputElement(element) {
  const tagName = element.tagName.toLowerCase();
  return tagName === 'input' || 
         tagName === 'textarea' || 
         tagName === 'select' ||
         element.contentEditable === 'true';
}

function blockKey(e) {
  if (isInputElement(e.target)) {
    return;
  }

  const blocked = (
    (blockedKeys.backspace && e.key === 'Backspace') ||
    (blockedKeys.forward && (e.key === 'BrowserForward' || (e.altKey && e.key === 'ArrowRight'))) ||
    (blockedKeys.backward && (e.key === 'BrowserBack' || (e.altKey && e.key === 'ArrowLeft'))) ||
    (blockedKeys.f5 && e.key === 'F5') ||
    (blockedKeys.escape && e.key === 'Escape') ||
    (blockedKeys.enter && e.key === 'Enter') ||
    (blockedKeys.tab && e.key === 'Tab')
  );

  if (blocked) {
    e.preventDefault();
    e.stopPropagation();
    return false;
  }
}

function blockMouseButton(e) {
  const blocked = (
    (blockedKeys.forward && e.button === 4) ||
    (blockedKeys.backward && e.button === 3)
  );

  if (blocked) {
    e.preventDefault();
    e.stopPropagation();
    return false;
  }
}

document.addEventListener('keydown', blockKey, true);
document.addEventListener('keyup', blockKey, true);
document.addEventListener('mousedown', blockMouseButton, true);
document.addEventListener('mouseup', blockMouseButton, true);

window.addEventListener('popstate', function(e) {
  if (blockedKeys.backward || blockedKeys.forward) {
    e.preventDefault();
    e.stopPropagation();
    return false;
  }
}, true);