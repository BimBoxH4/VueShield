// Background service worker for VueShield
// Handles auto-detection and badge notifications
// Compatible with both Chrome (service worker) and Firefox (background scripts)

// Use browser API if available (Firefox), otherwise use chrome API
const browserAPI = typeof browser !== 'undefined' ? browser : chrome;

// Listen for messages from content scripts
browserAPI.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'VUE_DETECTED') {
    // Show badge when Vue is detected
    if (sender.tab && sender.tab.id) {
      browserAPI.action.setBadgeText({
        text: '●',
        tabId: sender.tab.id
      });

      browserAPI.action.setBadgeBackgroundColor({
        color: '#FF0000',
        tabId: sender.tab.id
      });

      // Store detection result for this tab
      browserAPI.storage.local.set({
        [`tab_${sender.tab.id}`]: message.data
      });
    }
  } else if (message.type === 'VUE_NOT_DETECTED') {
    // Clear badge when Vue is not detected
    if (sender.tab && sender.tab.id) {
      browserAPI.action.setBadgeText({
        text: '',
        tabId: sender.tab.id
      });

      // Remove stored data for this tab
      browserAPI.storage.local.remove(`tab_${sender.tab.id}`);
    }
  }
});

// Clear badge when tab is closed
browserAPI.tabs.onRemoved.addListener((tabId) => {
  browserAPI.storage.local.remove(`tab_${tabId}`);
});

// Clear badge when navigating to a new URL
browserAPI.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'loading') {
    browserAPI.action.setBadgeText({
      text: '',
      tabId: tabId
    });
  }
});
