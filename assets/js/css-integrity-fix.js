// CSS Integrity Hash Fixer untuk Leaflet
console.log('🔧 Loading CSS Integrity Hash Fixer...');

// Function untuk menghitung SHA-256 hash dari resource
async function calculateResourceHash(url) {
    try {
        const response = await fetch(url);
        const text = await response.text();
        
        // Convert string to ArrayBuffer
        const encoder = new TextEncoder();
        const data = encoder.encode(text);
        
        // Calculate SHA-256 hash
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        
        // Convert to base64
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashBase64 = btoa(String.fromCharCode.apply(null, hashArray));
        
        return `sha256-${hashBase64}`;
    } catch (error) {
        console.error('Error calculating hash:', error);
        return null;
    }
}

// Function untuk fix CSS integrity issue
window.fixLeafletIntegrity = async () => {
    console.group('🔧 Fixing Leaflet CSS Integrity');
    
    const leafletCSSUrl = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    const leafletJSUrl = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    
    // Calculate correct hashes
    console.log('📊 Calculating correct integrity hashes...');
    
    const cssHash = await calculateResourceHash(leafletCSSUrl);
    const jsHash = await calculateResourceHash(leafletJSUrl);
    
    if (cssHash) {
        console.log(`✅ CSS Hash: ${cssHash}`);
        console.log(`   Update your CSS link to:`);
        console.log(`   integrity="${cssHash}"`);
    }
    
    if (jsHash) {
        console.log(`✅ JS Hash: ${jsHash}`);
        console.log(`   Update your JS script to:`);
        console.log(`   integrity="${jsHash}"`);
    }
    
    console.groupEnd();
    return { cssHash, jsHash };
};

// Function untuk reload CSS tanpa integrity check
window.loadLeafletCSSWithoutIntegrity = () => {
    console.log('🔄 Loading Leaflet CSS without integrity check...');
    
    // Remove existing CSS if any
    const existingCSS = document.querySelector('link[href*="leaflet"]');
    if (existingCSS) {
        existingCSS.remove();
        console.log('   Removed existing CSS');
    }
    
    // Add new CSS without integrity
    const newCSS = document.createElement('link');
    newCSS.rel = 'stylesheet';
    newCSS.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    newCSS.crossOrigin = 'anonymous';
    
    document.head.appendChild(newCSS);
    
    newCSS.onload = () => {
        console.log('✅ Leaflet CSS loaded successfully without integrity');
        // Refresh maps after CSS loads
        if (window.MultiMapManager) {
            setTimeout(() => {
                MultiMapManager.refreshAllMaps();
                console.log('   Maps refreshed after CSS reload');
            }, 100);
        }
    };
    
    newCSS.onerror = () => {
        console.error('❌ Failed to load Leaflet CSS');
    };
};

// Function untuk load dari CDN alternatif
window.loadLeafletFromAlternativeCDN = () => {
    console.log('🔄 Loading Leaflet from alternative CDN...');
    
    // Remove existing CSS and JS
    const existingCSS = document.querySelector('link[href*="leaflet"]');
    const existingJS = document.querySelector('script[src*="leaflet"]');
    
    if (existingCSS) existingCSS.remove();
    if (existingJS) existingJS.remove();
    
    // Load from jsDelivr CDN
    const cssLink = document.createElement('link');
    cssLink.rel = 'stylesheet';
    cssLink.href = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';
    cssLink.crossOrigin = 'anonymous';
    
    document.head.appendChild(cssLink);
    
    cssLink.onload = () => {
        console.log('✅ Alternative CSS loaded');
        
        // Load JS after CSS
        const jsScript = document.createElement('script');
        jsScript.src = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js';
        jsScript.crossOrigin = 'anonymous';
        
        jsScript.onload = () => {
            console.log('✅ Alternative JS loaded');
            console.log('🎯 Reinitializing maps with alternative CDN...');
            
            // Reinitialize maps
            setTimeout(() => {
                if (window.MultiMapManager) {
                    // Clear existing maps
                    Object.keys(MultiMapManager.maps).forEach(mapName => {
                        const container = document.getElementById(`${mapName}-map`);
                        if (container) {
                            container.innerHTML = '';
                        }
                    });
                    
                    // Reinitialize
                    MultiMapManager.init();
                }
            }, 500);
        };
        
        document.head.appendChild(jsScript);
    };
};

// Auto-fix function
window.autoFixIntegrityError = () => {
    console.log('🚀 Auto-fixing integrity error...');
    
    // Try method 1: Load without integrity
    loadLeafletCSSWithoutIntegrity();
    
    // If still failing after 3 seconds, try alternative CDN
    setTimeout(() => {
        const cssTest = document.querySelector('link[href*="leaflet"]');
        if (!cssTest || cssTest.sheet === null) {
            console.log('🔄 First method failed, trying alternative CDN...');
            loadLeafletFromAlternativeCDN();
        }
    }, 3000);
};

// Test current CSS status
window.testCurrentCSS = () => {
    console.group('🔍 Testing Current CSS Status');
    
    const cssLink = document.querySelector('link[href*="leaflet"]');
    
    if (!cssLink) {
        console.error('❌ No Leaflet CSS found');
        console.groupEnd();
        return false;
    }
    
    console.log('📋 CSS Link Properties:');
    console.log(`   URL: ${cssLink.href}`);
    console.log(`   Integrity: ${cssLink.integrity}`);
    console.log(`   CrossOrigin: ${cssLink.crossOrigin}`);
    
    // Test if CSS is loaded
    if (cssLink.sheet) {
        console.log('✅ CSS stylesheet is accessible');
        console.log(`   Rules count: ${cssLink.sheet.cssRules ? cssLink.sheet.cssRules.length : 'Unknown'}`);
    } else {
        console.error('❌ CSS stylesheet is not accessible (blocked or failed)');
    }
    
    // Test Leaflet JS
    if (typeof L !== 'undefined') {
        console.log(`✅ Leaflet JS loaded (v${L.version})`);
    } else {
        console.error('❌ Leaflet JS not loaded');
    }
    
    console.groupEnd();
    return cssLink.sheet !== null;
};

// Monitor integrity errors
const originalError = console.error;
console.error = function(...args) {
    const message = args.join(' ');
    if (message.includes('integrity') && message.includes('leaflet')) {
        console.log('🚨 Detected Leaflet integrity error - auto-fixing...');
        setTimeout(autoFixIntegrityError, 100);
    }
    originalError.apply(console, args);
};

// Help function
window.integrityHelp = () => {
    console.group('📚 CSS Integrity Fix Commands');
    console.log('🔍 Diagnostic:');
    console.log('- testCurrentCSS(): Test current CSS status');
    console.log('- fixLeafletIntegrity(): Calculate correct hashes');
    
    console.log('\n🛠️ Fix Methods:');
    console.log('- autoFixIntegrityError(): Automated fix');
    console.log('- loadLeafletCSSWithoutIntegrity(): Remove integrity check');
    console.log('- loadLeafletFromAlternativeCDN(): Use alternative CDN');
    
    console.log('\n🎯 Quick Fix:');
    console.log('  Run: autoFixIntegrityError()');
    console.groupEnd();
};

// Auto-run test
setTimeout(() => {
    if (!testCurrentCSS()) {
        console.log('🚨 CSS integrity issue detected - running auto-fix...');
        autoFixIntegrityError();
    }
}, 1000);

console.log('✅ CSS Integrity Fixer loaded!');
console.log('🎯 Type integrityHelp() for available commands');