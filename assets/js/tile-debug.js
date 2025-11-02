// Comprehensive system test untuk mengatasi masalah tile Leaflet
console.log('🧪 Loading comprehensive tile debugging system...');

// Test 1: CSS dan Resource Loading
window.testResourceLoading = () => {
    console.group('🔍 Testing Resource Loading');
    
    // Check Leaflet CSS
    const leafletCSS = document.querySelector('link[href*="leaflet"]');
    if (leafletCSS) {
        console.log('✅ Leaflet CSS found:', leafletCSS.href);
        console.log('   Integrity:', leafletCSS.integrity);
        console.log('   Crossorigin:', leafletCSS.crossOrigin);
    } else {
        console.error('❌ Leaflet CSS not found');
    }
    
    // Check Leaflet JS
    if (typeof L !== 'undefined') {
        console.log('✅ Leaflet JS loaded, version:', L.version);
    } else {
        console.error('❌ Leaflet JS not loaded');
    }
    
    // Check if tiles are loading
    const tileUrls = [
        'https://tile.openstreetmap.org/0/0/0.png',
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/0/0/0'
    ];
    
    tileUrls.forEach(url => {
        fetch(url, { method: 'HEAD' })
            .then(response => {
                if (response.ok) {
                    console.log(`✅ Tile server accessible: ${url}`);
                } else {
                    console.warn(`⚠️ Tile server issue (${response.status}): ${url}`);
                }
            })
            .catch(error => {
                console.error(`❌ Tile server error: ${url}`, error);
            });
    });
    
    console.groupEnd();
};

// Test 2: Network dan Connectivity
window.testNetworkConnectivity = async () => {
    console.group('🌐 Testing Network Connectivity');
    
    const testUrls = [
        'https://tile.openstreetmap.org/ping',
        'https://server.arcgisonline.com/arcgis/rest/info',
        'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/package.json'
    ];
    
    for (const url of testUrls) {
        try {
            const response = await fetch(url, { 
                method: 'HEAD',
                mode: 'no-cors'
            });
            console.log(`✅ Network OK: ${url}`);
        } catch (error) {
            console.error(`❌ Network Error: ${url}`, error.message);
        }
    }
    
    console.groupEnd();
};

// Test 3: Map Container dan DOM
window.testMapContainers = () => {
    console.group('📦 Testing Map Containers');
    
    ['irrigation', 'ndvi', 'network'].forEach(mapName => {
        const container = document.getElementById(`${mapName}-map`);
        
        if (!container) {
            console.error(`❌ Container ${mapName}-map not found`);
            return;
        }
        
        const computedStyle = window.getComputedStyle(container);
        const rect = container.getBoundingClientRect();
        
        console.log(`📦 Container ${mapName}:`);
        console.log(`   Element exists: ✅`);
        console.log(`   Dimensions: ${rect.width} x ${rect.height}`);
        console.log(`   Display: ${computedStyle.display}`);
        console.log(`   Visibility: ${computedStyle.visibility}`);
        console.log(`   Opacity: ${computedStyle.opacity}`);
        console.log(`   Position: ${computedStyle.position}`);
        console.log(`   Z-index: ${computedStyle.zIndex}`);
        
        if (rect.width === 0 || rect.height === 0) {
            console.warn(`⚠️ Container ${mapName} has zero dimensions`);
            
            // Try to fix zero dimensions
            container.style.width = '100%';
            container.style.height = '400px';
            container.style.display = 'block';
            console.log(`🔧 Applied dimension fix to ${mapName}`);
        }
    });
    
    console.groupEnd();
};

// Test 4: Map Instances dan Tiles
window.testMapTiles = () => {
    console.group('🗺️ Testing Map Tiles');
    
    Object.keys(MultiMapManager.maps).forEach(mapName => {
        const map = MultiMapManager.maps[mapName];
        
        if (!map) {
            console.error(`❌ Map ${mapName} not found`);
            return;
        }
        
        console.log(`🗺️ Testing map ${mapName}:`);
        
        // Test map properties
        try {
            const center = map.getCenter();
            const zoom = map.getZoom();
            const bounds = map.getBounds();
            const size = map.getSize();
            
            console.log(`   Center: [${center.lat.toFixed(4)}, ${center.lng.toFixed(4)}]`);
            console.log(`   Zoom: ${zoom}`);
            console.log(`   Size: ${size.x} x ${size.y}`);
            console.log(`   Bounds: ${bounds.toBBoxString()}`);
            
            // Test tile layers
            let tileLayerCount = 0;
            let vectorLayerCount = 0;
            
            map.eachLayer(layer => {
                if (layer instanceof L.TileLayer) {
                    tileLayerCount++;
                    console.log(`   Tile Layer: ${layer._url || 'Custom'}`);
                    
                    // Test if tiles are loading
                    if (layer._url) {
                        const testTileUrl = layer._url
                            .replace('{z}', zoom)
                            .replace('{x}', Math.floor((center.lng + 180) / 360 * Math.pow(2, zoom)))
                            .replace('{y}', Math.floor((1 - Math.log(Math.tan(center.lat * Math.PI / 180) + 1 / Math.cos(center.lat * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, zoom)));
                        
                        fetch(testTileUrl, { method: 'HEAD', mode: 'no-cors' })
                            .then(() => console.log(`   ✅ Tile accessible: ${testTileUrl.substring(0, 50)}...`))
                            .catch(() => console.warn(`   ⚠️ Tile issue: ${testTileUrl.substring(0, 50)}...`));
                    }
                } else {
                    vectorLayerCount++;
                }
            });
            
            console.log(`   Tile Layers: ${tileLayerCount}`);
            console.log(`   Vector Layers: ${vectorLayerCount}`);
            
            // Force tile refresh
            if (tileLayerCount > 0) {
                map.eachLayer(layer => {
                    if (layer instanceof L.TileLayer && layer.redraw) {
                        layer.redraw();
                    }
                });
                console.log(`   🔄 Forced tile refresh`);
            }
            
        } catch (error) {
            console.error(`   ❌ Map error: ${error.message}`);
        }
    });
    
    console.groupEnd();
};

// Test 5: Full System Diagnostic
window.runFullDiagnostic = async () => {
    console.clear();
    console.log('🚀 Starting Full System Diagnostic for Leaflet Tile Issues');
    console.log('=' .repeat(60));
    
    // Step 1: Resource Loading
    testResourceLoading();
    
    // Wait a moment
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Step 2: Network Connectivity
    await testNetworkConnectivity();
    
    // Step 3: DOM Containers
    testMapContainers();
    
    // Step 4: Map Instances
    testMapTiles();
    
    // Step 5: Advanced Validation
    if (window.validateMapsAdvanced) {
        validateMapsAdvanced();
    }
    
    // Step 6: Data Integrity
    if (window.checkDataIntegrity) {
        checkDataIntegrity();
    }
    
    // Step 7: Performance Check
    console.group('⚡ Performance Check');
    const performanceStart = performance.now();
    
    // Test tab switching performance
    const tabs = ['irrigation', 'ndvi', 'network'];
    for (const tab of tabs) {
        const switchStart = performance.now();
        MultiMapManager.showTab(tab);
        await new Promise(resolve => setTimeout(resolve, 500));
        const switchEnd = performance.now();
        console.log(`Tab ${tab} switch: ${(switchEnd - switchStart).toFixed(2)}ms`);
    }
    
    const performanceEnd = performance.now();
    console.log(`Total diagnostic time: ${(performanceEnd - performanceStart).toFixed(2)}ms`);
    console.groupEnd();
    
    console.log('=' .repeat(60));
    console.log('🏁 Full System Diagnostic Complete');
    
    // Auto-fix if issues found
    if (window.autoFixMapIssues) {
        console.log('🔧 Running auto-fix...');
        autoFixMapIssues();
    }
};

// Test 6: Tile Loading Stress Test
window.stressTileLoading = (iterations = 5) => {
    console.group(`🔄 Stress Testing Tile Loading (${iterations} iterations)`);
    
    let completedTests = 0;
    const results = [];
    
    const runTest = (iteration) => {
        console.log(`\n🧪 Test ${iteration + 1}/${iterations}`);
        
        const testStart = performance.now();
        const tabs = ['irrigation', 'ndvi', 'network'];
        
        let tabIndex = 0;
        const switchTab = () => {
            if (tabIndex >= tabs.length) {
                const testEnd = performance.now();
                const duration = testEnd - testStart;
                results.push(duration);
                console.log(`   ✅ Test ${iteration + 1} completed in ${duration.toFixed(2)}ms`);
                
                completedTests++;
                if (completedTests < iterations) {
                    setTimeout(() => runTest(completedTests), 1000);
                } else {
                    // Report results
                    console.log(`\n📊 Stress Test Results:`);
                    console.log(`   Tests completed: ${results.length}`);
                    console.log(`   Average time: ${(results.reduce((a,b) => a+b, 0) / results.length).toFixed(2)}ms`);
                    console.log(`   Min time: ${Math.min(...results).toFixed(2)}ms`);
                    console.log(`   Max time: ${Math.max(...results).toFixed(2)}ms`);
                    console.groupEnd();
                }
                return;
            }
            
            MultiMapManager.showTab(tabs[tabIndex]);
            tabIndex++;
            setTimeout(switchTab, 800);
        };
        
        switchTab();
    };
    
    runTest(0);
};

// Helper: Quick tile fix
window.quickTileFix = () => {
    console.log('🛠️ Applying quick tile fixes...');
    
    // Fix 1: Invalidate all map sizes
    Object.values(MultiMapManager.maps).forEach(map => {
        if (map) {
            map.invalidateSize(true);
            console.log('   ✅ Invalidated map size');
        }
    });
    
    // Fix 2: Refresh tile layers
    Object.values(MultiMapManager.maps).forEach(map => {
        if (map) {
            map.eachLayer(layer => {
                if (layer instanceof L.TileLayer) {
                    layer.redraw();
                    console.log('   🔄 Refreshed tile layer');
                }
            });
        }
    });
    
    // Fix 3: Force re-render
    setTimeout(() => {
        MultiMapManager.showTab(MultiMapManager.activeTab || 'irrigation');
        console.log('   🎯 Forced re-render');
    }, 100);
    
    console.log('✅ Quick fixes applied');
};

// Comprehensive help
window.tileDebugHelp = () => {
    console.group('📚 Tile Debugging Commands');
    console.log('🔍 Diagnostic Commands:');
    console.log('- runFullDiagnostic(): Complete system check');
    console.log('- testResourceLoading(): Check CSS/JS resources');
    console.log('- testNetworkConnectivity(): Test network access');
    console.log('- testMapContainers(): Check DOM containers');
    console.log('- testMapTiles(): Test map instances and tiles');
    
    console.log('\n🧪 Testing Commands:');
    console.log('- stressTileLoading(n): Stress test with n iterations');
    console.log('- validateMapsAdvanced(): Advanced validation');
    console.log('- checkDataIntegrity(): Check QGIS data');
    
    console.log('\n🛠️ Fix Commands:');
    console.log('- quickTileFix(): Apply immediate fixes');
    console.log('- autoFixMapIssues(): Comprehensive auto-repair');
    
    console.log('\n📊 Monitoring:');
    console.log('- monitorMapPerformance(ms): Monitor performance');
    
    console.log('\n🎯 Quick Start:');
    console.log('  Run this for complete diagnosis: runFullDiagnostic()');
    console.groupEnd();
};

// Auto-run basic diagnostics on load
setTimeout(() => {
    console.log('🔧 Auto-running basic tile diagnostics...');
    testResourceLoading();
    testMapContainers();
    quickTileFix();
}, 2000);

console.log('✅ Comprehensive tile debugging system loaded!');
console.log('🎯 Type tileDebugHelp() for available commands');
console.log('🚀 Type runFullDiagnostic() for complete system check');