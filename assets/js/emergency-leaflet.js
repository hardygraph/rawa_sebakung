// Emergency Leaflet Loader - Fallback jika CDN gagal
console.log('🆘 Loading Emergency Leaflet Fallback System...');

// Minimal Leaflet CSS yang essential
const minimalLeafletCSS = `
.leaflet-container {
    position: relative;
    overflow: hidden;
}
.leaflet-map-pane {
    position: absolute;
    left: 0;
    top: 0;
}
.leaflet-tile {
    filter: inherit;
    visibility: hidden;
    border-radius: 0;
}
.leaflet-tile-loaded {
    visibility: inherit;
}
.leaflet-zoom-box {
    width: 0;
    height: 0;
    border: 2px dotted #05f;
    background: rgba(255,255,255,0.5);
}
.leaflet-control-container {
    pointer-events: none;
}
.leaflet-control {
    pointer-events: auto;
}
.leaflet-control-zoom {
    box-shadow: 0 1px 5px rgba(0,0,0,0.65);
    border-radius: 4px;
    border: 2px solid rgba(0,0,0,0.2);
    background-clip: padding-box;
}
.leaflet-control-zoom a {
    background-color: #fff;
    border-bottom: 1px solid #ccc;
    width: 26px;
    height: 26px;
    text-align: center;
    text-decoration: none;
    color: black;
    display: block;
}
.leaflet-control-zoom a:hover {
    background-color: #f4f4f4;
}
.leaflet-control-zoom-in {
    font: bold 18px 'Lucida Console', Monaco, monospace;
    border-top-left-radius: 4px;
    border-top-right-radius: 4px;
}
.leaflet-control-zoom-out {
    font: bold 18px 'Lucida Console', Monaco, monospace;
    border-bottom-left-radius: 4px;
    border-bottom-right-radius: 4px;
    border-bottom: none;
}
.leaflet-popup {
    position: absolute;
    text-align: center;
    margin-bottom: 20px;
}
.leaflet-popup-content-wrapper {
    padding: 1px;
    text-align: left;
    border-radius: 12px;
    background: white;
    box-shadow: 0 3px 14px rgba(0,0,0,0.4);
}
.leaflet-popup-content {
    margin: 13px 19px;
    line-height: 1.4;
}
.leaflet-popup-tip {
    background: white;
    color: #333;
    box-shadow: 0 3px 14px rgba(0,0,0,0.4);
    margin: -10px auto 0;
    width: 20px;
    height: 20px;
    padding: 1px;
    transform: rotate(45deg);
    border-radius: 3px;
}
.leaflet-container a {
    color: #0078A8;
}
`;

// Function untuk inject minimal CSS
window.injectMinimalLeafletCSS = () => {
    console.log('💉 Injecting minimal Leaflet CSS...');
    
    // Remove existing broken CSS
    const existingCSS = document.querySelector('link[href*="leaflet"]');
    if (existingCSS) {
        existingCSS.remove();
    }
    
    // Inject minimal CSS
    const style = document.createElement('style');
    style.type = 'text/css';
    style.innerHTML = minimalLeafletCSS;
    style.id = 'minimal-leaflet-css';
    
    document.head.appendChild(style);
    
    console.log('✅ Minimal Leaflet CSS injected');
    return true;
};

// Function untuk load Leaflet dari beberapa CDN sources
window.loadLeafletWithFallback = async () => {
    console.log('🔄 Loading Leaflet with multiple fallbacks...');
    
    const cdnSources = [
        {
            name: 'unpkg (original)',
            css: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
            js: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
        },
        {
            name: 'jsDelivr',
            css: 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css',
            js: 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js'
        },
        {
            name: 'cdnjs',
            css: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css',
            js: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'
        }
    ];
    
    for (const source of cdnSources) {
        try {
            console.log(`🔄 Trying ${source.name}...`);
            
            // Test CSS availability
            const cssResponse = await fetch(source.css, { method: 'HEAD' });
            if (!cssResponse.ok) throw new Error(`CSS not available: ${cssResponse.status}`);
            
            // Test JS availability  
            const jsResponse = await fetch(source.js, { method: 'HEAD' });
            if (!jsResponse.ok) throw new Error(`JS not available: ${jsResponse.status}`);
            
            // If both are available, load them
            console.log(`✅ ${source.name} is available, loading...`);
            
            // Remove existing resources
            const existingCSS = document.querySelector('link[href*="leaflet"]');
            const existingJS = document.querySelector('script[src*="leaflet"]');
            if (existingCSS) existingCSS.remove();
            if (existingJS) existingJS.remove();
            
            // Load CSS
            const cssLink = document.createElement('link');
            cssLink.rel = 'stylesheet';
            cssLink.href = source.css;
            cssLink.crossOrigin = 'anonymous';
            document.head.appendChild(cssLink);
            
            // Wait for CSS to load
            await new Promise((resolve, reject) => {
                cssLink.onload = resolve;
                cssLink.onerror = reject;
                setTimeout(reject, 5000); // 5s timeout
            });
            
            // Load JS
            const jsScript = document.createElement('script');
            jsScript.src = source.js;
            jsScript.crossOrigin = 'anonymous';
            document.head.appendChild(jsScript);
            
            // Wait for JS to load
            await new Promise((resolve, reject) => {
                jsScript.onload = resolve;
                jsScript.onerror = reject;
                setTimeout(reject, 10000); // 10s timeout
            });
            
            console.log(`✅ Successfully loaded Leaflet from ${source.name}`);
            return source;
            
        } catch (error) {
            console.warn(`⚠️ Failed to load from ${source.name}:`, error.message);
            continue;
        }
    }
    
    // If all CDNs failed, use minimal CSS
    console.warn('⚠️ All CDN sources failed, using minimal CSS...');
    injectMinimalLeafletCSS();
    
    throw new Error('All Leaflet CDN sources failed');
};

// Emergency initialization
window.emergencyMapInit = async () => {
    console.log('🆘 Emergency map initialization...');
    
    try {
        // First try to load Leaflet properly
        await loadLeafletWithFallback();
        
        // Wait a moment for Leaflet to be ready
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Check if Leaflet is available
        if (typeof L === 'undefined') {
            throw new Error('Leaflet still not available after loading');
        }
        
        console.log('✅ Leaflet loaded successfully in emergency mode');
        
        // Reinitialize maps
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
            console.log('✅ Maps reinitialized in emergency mode');
        }
        
    } catch (error) {
        console.error('❌ Emergency initialization failed:', error);
        
        // Last resort: inject minimal CSS and try basic functionality
        injectMinimalLeafletCSS();
        console.log('🔧 Applied minimal CSS as last resort');
    }
};

// Monitor for integrity errors and auto-fix
let integrityErrorCount = 0;
const originalConsoleError = console.error;
console.error = function(...args) {
    const message = args.join(' ');
    
    if (message.includes('integrity') && message.includes('leaflet')) {
        integrityErrorCount++;
        console.log(`🚨 Leaflet integrity error detected (${integrityErrorCount})`);
        
        if (integrityErrorCount === 1) {
            console.log('🔧 Running emergency fix...');
            setTimeout(() => {
                emergencyMapInit().catch(err => {
                    console.error('❌ Emergency fix failed:', err);
                });
            }, 100);
        }
    }
    
    originalConsoleError.apply(console, args);
};

// Help function
window.emergencyHelp = () => {
    console.group('🆘 Emergency Leaflet Commands');
    console.log('🔧 Emergency Functions:');
    console.log('- emergencyMapInit(): Complete emergency initialization');
    console.log('- loadLeafletWithFallback(): Try multiple CDN sources');
    console.log('- injectMinimalLeafletCSS(): Inject basic CSS');
    
    console.log('\n🎯 Quick Emergency Fix:');
    console.log('  Run: emergencyMapInit()');
    console.groupEnd();
};

console.log('✅ Emergency Leaflet Fallback System loaded!');
console.log('🆘 Type emergencyHelp() for emergency commands');