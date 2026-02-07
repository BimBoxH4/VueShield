// Global variables
let vueAnalysisResult = null;
let currentLang = 'en';
let currentTheme = 'light';
let i18n = {};

// i18n translations
const translations = {
    en: {
        detecting: 'Detecting...',
        noVueDetected: 'No Vue framework detected on this page',
        vueVersion: 'Vue Version',
        routerVersion: 'Router Version',
        guardsCleared: 'Guards Cleared',
        totalRoutes: 'Total Routes',
        urlListTitle: 'Complete URL List',
        copyPathsText: 'Copy All Paths',
        copyUrlsText: 'Copy All URLs',
        copy: 'Copy',
        open: 'Open',
        copied: 'Copied!',
        saved: 'Saved!',
        theme: 'Theme',
        language: 'Language',
        light: 'Light',
        dark: 'Dark',
        blue: 'Blue',
        purple: 'Purple',
        english: 'English',
        chinese: '中文',
        yes: 'Yes',
        no: 'No',
        basePathDetected: 'Base Path Detected',
        basePathUrls: 'Base Path URLs (Recommended)',
        standardUrls: 'Standard URLs'
    },
    zh_CN: {
        detecting: '检测中...',
        noVueDetected: '此页面未检测到Vue框架',
        vueVersion: 'Vue版本',
        routerVersion: '路由版本',
        guardsCleared: '已清除守卫',
        totalRoutes: '路由总数',
        urlListTitle: '完整URL列表',
        copyPathsText: '复制所有路径',
        copyUrlsText: '复制所有URL',
        copy: '复制',
        open: '打开',
        copied: '已复制！',
        saved: '已保存！',
        theme: '主题',
        language: '语言',
        light: '浅色',
        dark: '深色',
        blue: '蓝色',
        purple: '紫色',
        english: 'English',
        chinese: '中文',
        yes: '是',
        no: '否',
        basePathDetected: '检测到基础路径',
        basePathUrls: '带基础路径的URL (推荐)',
        standardUrls: '标准URL'
    }
};

// Get translation
function t(key) {
    return i18n[key] || translations.en[key] || key;
}

// Update UI text with current language
function updateUIText() {
    document.getElementById('detectingText').textContent = t('detecting');
    document.getElementById('noVueText').textContent = t('noVueDetected');
    document.getElementById('vueVersionLabel').textContent = t('vueVersion');
    document.getElementById('routerVersionLabel').textContent = t('routerVersion');
    document.getElementById('guardsClearedLabel').textContent = t('guardsCleared');
    document.getElementById('totalRoutesLabel').textContent = t('totalRoutes');
    document.getElementById('urlListTitle').textContent = t('urlListTitle');
    document.getElementById('copyPathsText').textContent = t('copyPathsText');
    document.getElementById('copyUrlsText').textContent = t('copyUrlsText');
    document.getElementById('themeLabel').textContent = t('theme');
    document.getElementById('languageLabel').textContent = t('language');
    document.getElementById('themeLight').textContent = t('light');
    document.getElementById('themeDark').textContent = t('dark');
    document.getElementById('themeBlue').textContent = t('blue');
    document.getElementById('themePurple').textContent = t('purple');
    document.getElementById('langEn').textContent = t('english');
    document.getElementById('langZh').textContent = t('chinese');
}

// Load settings from storage
function loadSettings() {
    chrome.storage.local.get(['theme', 'language'], function(result) {
        currentTheme = result.theme || 'light';
        currentLang = result.language || 'en';
        i18n = translations[currentLang];

        applyTheme(currentTheme);
        updateUIText();
        updateSettingsUI();
    });
}

// Apply theme
function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    currentTheme = theme;
}

// Update settings UI
function updateSettingsUI() {
    // Update theme options
    document.querySelectorAll('[data-theme]').forEach(el => {
        el.classList.toggle('active', el.getAttribute('data-theme') === currentTheme);
    });

    // Update language options
    document.querySelectorAll('[data-lang]').forEach(el => {
        el.classList.toggle('active', el.getAttribute('data-lang') === currentLang);
    });
}

// Show toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 2000);
}

// URL cleaning function
function cleanUrl(url) {
    return url.replace(/([^:]\/)\/+/g, '$1').replace(/\/$/, '');
}

// Safe execution wrapper
function safeExecute(fn, context = 'Unknown') {
    try {
        return fn();
    } catch (error) {
        console.error(`Error in ${context}:`, error);
        showError(`${context} error: ${error.message}`);
        return null;
    }
}

// Initialize detection
function init() {
    showLoading();

    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        if (chrome.runtime.lastError) {
            showError('Cannot get current tab information');
            return;
        }

        // Check if we have cached detection result
        chrome.storage.local.get([`tab_${tabs[0].id}`], function(result) {
            const cachedData = result[`tab_${tabs[0].id}`];
            if (cachedData && cachedData.router) {
                // Use cached data
                displayRouterAnalysis(cachedData.router);
            } else {
                // Trigger new detection
                chrome.tabs.sendMessage(tabs[0].id, {action: "detectVue"}, function(response) {
                    if (chrome.runtime.lastError) {
                        showError('Cannot connect to page, please refresh and try again.');
                        return;
                    }
                });
            }
        });
    });
}

// Show loading state
function showLoading() {
    document.getElementById('loadingState').classList.remove('hidden');
    document.getElementById('emptyState').classList.add('hidden');
    document.getElementById('resultsContainer').classList.add('hidden');
}

// Show error state
function showError(message) {
    document.getElementById('loadingState').classList.add('hidden');
    document.getElementById('emptyState').classList.remove('hidden');
    document.getElementById('resultsContainer').classList.add('hidden');
    document.getElementById('noVueText').textContent = message;
}

// Display Vue detection result
function displayDetectionResult(result) {
    if (!result.detected) {
        showError(t('noVueDetected'));
        return;
    }

    showLoading();

    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        if (chrome.runtime.lastError) {
            showError('Cannot get current tab information');
            return;
        }

        chrome.tabs.sendMessage(tabs[0].id, {action: "analyzeVueRouter"}, function(response) {
            if (chrome.runtime.lastError) {
                showError('Cannot analyze router, please refresh and try again.');
                return;
            }
        });
    });
}

// Display Vue Router analysis result
function displayRouterAnalysis(result) {
    safeExecute(() => {
        vueAnalysisResult = result;

        if (!result.routerDetected) {
            showError('Vue Router not detected');
            return;
        }

        document.getElementById('loadingState').classList.add('hidden');
        document.getElementById('emptyState').classList.add('hidden');
        document.getElementById('resultsContainer').classList.remove('hidden');

        // Update status cards
        document.getElementById('vueVersion').textContent = result.vueVersion || 'Unknown';
        document.getElementById('routerVersion').textContent = result.routerVersion || 'Unknown';
        document.getElementById('guardsCleared').textContent = t('yes');
        document.getElementById('totalRoutes').textContent = result.allRoutes?.length || 0;

        // Display URL list
        displayUrlList(result.allRoutes || result);
    }, 'displayRouterAnalysis');
}

// Display URL list
function displayUrlList(routes) {
    if (!routes) {
        document.getElementById('urlList').innerHTML = `<div class="empty-state">${t('noVueDetected')}</div>`;
        return;
    }

    // Ensure routes is an array
    let routeArray = [];
    if (Array.isArray(routes)) {
        routeArray = routes;
    } else if (routes.allRoutes && Array.isArray(routes.allRoutes)) {
        routeArray = routes.allRoutes;
    } else if (typeof routes === 'object' && routes !== null) {
        const keys = Object.keys(routes);
        routeArray = keys.map(key => {
            const route = routes[key];
            return {
                path: route.path || key,
                name: route.name || key
            };
        });
    } else {
        document.getElementById('urlList').innerHTML = `<div class="empty-state">Invalid route data format</div>`;
        return;
    }

    // Filter valid routes
    const validRoutes = routeArray.filter(route =>
        route &&
        typeof route === 'object' &&
        route.path &&
        typeof route.path === 'string'
    );

    if (!validRoutes.length) {
        document.getElementById('urlList').innerHTML = `<div class="empty-state">No valid routes found</div>`;
        return;
    }

    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        if (chrome.runtime.lastError) {
            showError('Cannot get current tab information');
            return;
        }

        safeExecute(() => {
            const currentUrl = tabs[0].url;
            const urlObj = new URL(currentUrl);
            const domainBase = urlObj.origin;
            const currentPath = urlObj.pathname;

            let baseUrl = '';
            let isHistoryMode = false;

            if (currentUrl.includes('#/') || currentUrl.includes('#')) {
                const hashIndex = currentUrl.indexOf('#');
                baseUrl = currentUrl.substring(0, hashIndex + 1);
            } else {
                isHistoryMode = true;
                baseUrl = domainBase;
            }

            const paths = validRoutes.map(route => route.path).filter(Boolean);

            // Detect base path
            let detectedBasePath = '';
            if (vueAnalysisResult?.routerBase) {
                detectedBasePath = vueAnalysisResult.routerBase;
            } else if (vueAnalysisResult?.pageAnalysis?.detectedBasePath) {
                detectedBasePath = vueAnalysisResult.pageAnalysis.detectedBasePath;
            } else {
                const pathSegments = currentPath.split('/').filter(Boolean);
                if (pathSegments.length > 1) {
                    detectedBasePath = '/' + pathSegments[0];
                }
            }

            const standardUrls = [];
            const basePathUrls = [];

            paths.forEach(path => {
                const cleanPath = path.startsWith('/') ? path.substring(1) : path;
                let standardUrl;
                let basePathUrl = null;

                if (isHistoryMode) {
                    standardUrl = `${baseUrl}/${cleanPath}`;
                    if (detectedBasePath && !path.startsWith(detectedBasePath)) {
                        basePathUrl = `${baseUrl}${detectedBasePath}/${cleanPath}`;
                    }
                } else if (baseUrl.endsWith('#')) {
                    standardUrl = `${baseUrl}/${cleanPath}`;
                } else if (baseUrl.endsWith('#/')) {
                    standardUrl = `${baseUrl}${cleanPath}`;
                } else {
                    standardUrl = `${baseUrl}#/${cleanPath}`;
                }

                standardUrl = cleanUrl(standardUrl);
                if (basePathUrl) {
                    basePathUrl = cleanUrl(basePathUrl);
                }

                standardUrls.push({ path: path, url: standardUrl });
                if (basePathUrl) {
                    basePathUrls.push({ path: path, url: basePathUrl });
                }
            });

            let html = '';

            // Base path URLs section
            if (basePathUrls.length > 0) {
                html += `<div class="url-section-divider"><span class="url-section-label">${t('basePathUrls')}</span></div>`;
                basePathUrls.forEach(item => {
                    html += `
                        <div class="url-item">
                            <span class="url-text" title="${item.url}">${item.url}</span>
                            <div class="url-actions">
                                <button class="btn-small btn-copy" data-url="${item.url}">${t('copy')}</button>
                                <button class="btn-small btn-open" data-url="${item.url}">${t('open')}</button>
                            </div>
                        </div>
                    `;
                });
            }

            // Standard URLs section
            if (standardUrls.length > 0) {
                if (basePathUrls.length > 0) {
                    html += `<div class="url-section-divider"><span class="url-section-label">${t('standardUrls')}</span></div>`;
                }
                standardUrls.forEach(item => {
                    html += `
                        <div class="url-item">
                            <span class="url-text" title="${item.url}">${item.url}</span>
                            <div class="url-actions">
                                <button class="btn-small btn-copy" data-url="${item.url}">${t('copy')}</button>
                                <button class="btn-small btn-open" data-url="${item.url}">${t('open')}</button>
                            </div>
                        </div>
                    `;
                });
            }

            document.getElementById('urlList').innerHTML = html;
            document.getElementById('urlCount').textContent = standardUrls.length;

            // Add event listeners
            setTimeout(addEventListeners, 100);

        }, 'displayUrlList');
    });
}

// Add event listeners
function addEventListeners() {
    safeExecute(() => {
        // Copy all paths button
        const copyPathsBtn = document.getElementById('copyPathsBtn');
        if (copyPathsBtn) {
            copyPathsBtn.onclick = function() {
                const paths = vueAnalysisResult.allRoutes
                    .map(route => route.path)
                    .filter(Boolean);
                const pathsText = paths.join('\n');

                navigator.clipboard.writeText(pathsText).then(() => {
                    showToast(t('copied'));
                }).catch(err => {
                    console.error('Copy failed:', err);
                });
            };
        }

        // Copy all URLs button
        const copyUrlsBtn = document.getElementById('copyUrlsBtn');
        if (copyUrlsBtn) {
            copyUrlsBtn.onclick = function() {
                const urlTexts = Array.from(document.querySelectorAll('.url-text'))
                    .map(el => el.textContent);
                const urlsText = urlTexts.join('\n');

                navigator.clipboard.writeText(urlsText).then(() => {
                    showToast(t('copied'));
                }).catch(err => {
                    console.error('Copy failed:', err);
                });
            };
        }

        // Individual copy buttons
        document.querySelectorAll('.btn-copy').forEach(btn => {
            btn.onclick = function() {
                const url = this.getAttribute('data-url');
                navigator.clipboard.writeText(url).then(() => {
                    showToast(t('copied'));
                }).catch(err => {
                    console.error('Copy failed:', err);
                });
            };
        });

        // Individual open buttons
        document.querySelectorAll('.btn-open').forEach(btn => {
            btn.onclick = function() {
                const url = this.getAttribute('data-url');
                chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
                    if (!chrome.runtime.lastError) {
                        chrome.tabs.update(tabs[0].id, {url: url});
                    }
                });
            };
        });
    }, 'addEventListeners');
}

// Settings button
document.getElementById('settingsBtn').addEventListener('click', function() {
    const panel = document.getElementById('settingsPanel');
    panel.classList.toggle('hidden');
});

// Close settings panel when clicking outside
document.addEventListener('click', function(e) {
    const panel = document.getElementById('settingsPanel');
    const settingsBtn = document.getElementById('settingsBtn');
    if (!panel.contains(e.target) && !settingsBtn.contains(e.target)) {
        panel.classList.add('hidden');
    }
});

// Theme selection
document.querySelectorAll('[data-theme]').forEach(option => {
    option.addEventListener('click', function() {
        const theme = this.getAttribute('data-theme');
        applyTheme(theme);
        updateSettingsUI();
        chrome.storage.local.set({theme: theme});
    });
});

// Language selection
document.querySelectorAll('[data-lang]').forEach(option => {
    option.addEventListener('click', function() {
        const lang = this.getAttribute('data-lang');
        currentLang = lang;
        i18n = translations[lang];
        updateUIText();
        updateSettingsUI();
        chrome.storage.local.set({language: lang});

        // Refresh display if we have results
        if (vueAnalysisResult) {
            displayRouterAnalysis(vueAnalysisResult);
        }
    });
});

// Save button
document.getElementById('saveBtn').addEventListener('click', function() {
    if (!vueAnalysisResult) {
        showToast('No data to save');
        return;
    }

    const data = {
        timestamp: new Date().toISOString(),
        vueVersion: vueAnalysisResult.vueVersion,
        routerVersion: vueAnalysisResult.routerVersion,
        routes: vueAnalysisResult.allRoutes,
        urls: Array.from(document.querySelectorAll('.url-text')).map(el => el.textContent)
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vueshield-results-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);

    showToast(t('saved'));
});

// Listen for messages from content script
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    safeExecute(() => {
        if (request.action === "vueDetectionResult") {
            displayDetectionResult(request.result);
        }
        else if (request.action === "vueRouterAnalysisResult") {
            displayRouterAnalysis(request.result);
        }
        else if (request.action === "vueDetectionError" || request.action === "vueRouterAnalysisError") {
            showError(request.error || "Error during detection");
        }
    }, `Message handler: ${request.action}`);
});

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    loadSettings();
    setTimeout(init, 100);
});
