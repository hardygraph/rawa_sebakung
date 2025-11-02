// Advanced debugging and monitoring tools untuk Multi-Map System

// Enhanced validation dengan error reporting
window.validateMapsAdvanced = () => {
    console.group('🔍 Advanced Map Validation');
    
    const issues = [];
    const warnings = [];
    
    ['irrigation', 'ndvi', 'network'].forEach(mapName => {
        const container = document.getElementById(`${mapName}-map`);
        const map = MultiMapManager.maps[mapName];
        const tab = document.querySelector(`[data-tab="${mapName}"]`);
        const tabContent = document.getElementById(`${mapName}-tab`);
        const legend = document.getElementById(`${mapName}-legend`);
        
        // Check container
        if (!container) {
            issues.push(`❌ Container ${mapName}-map not found`);
        } else {
            const rect = container.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) {
                warnings.push(`⚠️ Container ${mapName}-map has zero dimensions`);
            }
        }
        
        // Check map instance
        if (!map) {
            issues.push(`❌ Map ${mapName} not initialized`);
        } else {
            // Check map health
            try {
                const center = map.getCenter();
                const zoom = map.getZoom();
                const layerCount = map._layers ? Object.keys(map._layers).length : 0;
                
                console.log(`✅ Map ${mapName}:`);
                console.log(`   Center: ${center.lat.toFixed(4)}, ${center.lng.toFixed(4)}`);
                console.log(`   Zoom: ${zoom}`);
                console.log(`   Layers: ${layerCount}`);
                console.log(`   Size: ${map.getSize().x}x${map.getSize().y}`);
                
                if (layerCount === 0) {
                    warnings.push(`⚠️ Map ${mapName} has no layers`);
                }
            } catch (error) {
                issues.push(`❌ Map ${mapName} has errors: ${error.message}`);
            }
        }
        
        // Check tab elements
        if (!tab) warnings.push(`⚠️ Tab button for ${mapName} not found`);
        if (!tabContent) warnings.push(`⚠️ Tab content for ${mapName} not found`);
        if (!legend) warnings.push(`⚠️ Legend for ${mapName} not found`);
    });
    
    // Report results
    if (issues.length === 0 && warnings.length === 0) {
        console.log('🎉 All maps are healthy and fully functional!');
    } else {
        if (issues.length > 0) {
            console.group('❌ Critical Issues:');
            issues.forEach(issue => console.error(issue));
            console.groupEnd();
        }
        
        if (warnings.length > 0) {
            console.group('⚠️ Warnings:');
            warnings.forEach(warning => console.warn(warning));
            console.groupEnd();
        }
    }
    
    console.groupEnd();
    return { issues, warnings };
};

// Performance monitoring
window.monitorMapPerformance = (duration = 30000) => {
    console.log(`📊 Monitoring map performance for ${duration/1000} seconds...`);
    
    const startTime = performance.now();
    const metrics = {
        tabSwitches: 0,
        renderTimes: [],
        memoryUsage: [],
        errors: []
    };
    
    // Monitor tab switches
    const originalShowTab = MultiMapManager.showTab;
    MultiMapManager.showTab = function(tabName) {
        const switchStart = performance.now();
        originalShowTab.call(this, tabName);
        const switchEnd = performance.now();
        
        metrics.tabSwitches++;
        metrics.renderTimes.push(switchEnd - switchStart);
        console.log(`⏱️ Tab switch to ${tabName}: ${(switchEnd - switchStart).toFixed(2)}ms`);
    };
    
    // Monitor memory usage (if available)
    const monitorMemory = () => {
        if (performance.memory) {
            metrics.memoryUsage.push({
                used: performance.memory.usedJSHeapSize,
                total: performance.memory.totalJSHeapSize,
                limit: performance.memory.jsHeapSizeLimit,
                timestamp: performance.now() - startTime
            });
        }
    };
    
    // Monitor errors
    const originalError = console.error;
    console.error = function(...args) {
        metrics.errors.push({
            message: args.join(' '),
            timestamp: performance.now() - startTime
        });
        originalError.apply(console, args);
    };
    
    const memoryInterval = setInterval(monitorMemory, 5000);
    
    setTimeout(() => {
        // Restore original functions
        MultiMapManager.showTab = originalShowTab;
        console.error = originalError;
        clearInterval(memoryInterval);
        
        // Report results
        console.group('📈 Performance Report');
        console.log(`Tab switches: ${metrics.tabSwitches}`);
        console.log(`Average switch time: ${metrics.renderTimes.length > 0 ? (metrics.renderTimes.reduce((a,b) => a+b, 0) / metrics.renderTimes.length).toFixed(2) : 0}ms`);
        console.log(`Errors encountered: ${metrics.errors.length}`);
        
        if (metrics.memoryUsage.length > 0) {
            const lastMemory = metrics.memoryUsage[metrics.memoryUsage.length - 1];
            console.log(`Final memory usage: ${(lastMemory.used / 1024 / 1024).toFixed(2)} MB`);
        }
        
        console.groupEnd();
        
    }, duration);
};

// Data integrity checker
window.checkDataIntegrity = () => {
    console.group('🔍 Data Integrity Check');
    
    const requiredLayers = [
        'GunungIntan_0', 'GunungMakmur_1', 'GunungMulia_2', 'Maruat_3', 'Petiku_4',
        'RawaMulia_5', 'SebakungJaya_6', 'SebakungKampung_7', 'SebakungMakmur_8',
        'Saluran_12', 'Saluran_13', 'Saluran_14', 'Saluran_15', 'SaluranPrimer_23'
    ];
    
    let totalFeatures = 0;
    let validLayers = 0;
    const issues = [];
    
    requiredLayers.forEach(layerName => {
        const data = window[`json_${layerName}`];
        
        if (!data) {
            issues.push(`❌ Missing: ${layerName}`);
            return;
        }
        
        if (!data.features || !Array.isArray(data.features)) {
            issues.push(`❌ Invalid structure: ${layerName}`);
            return;
        }
        
        const featureCount = data.features.length;
        if (featureCount === 0) {
            issues.push(`⚠️ Empty: ${layerName}`);
        } else {
            console.log(`✅ ${layerName}: ${featureCount} features`);
            totalFeatures += featureCount;
            validLayers++;
            
            // Check for geometry issues
            const invalidGeometries = data.features.filter(f => 
                !f.geometry || !f.geometry.coordinates
            ).length;
            
            if (invalidGeometries > 0) {
                issues.push(`⚠️ ${layerName}: ${invalidGeometries} invalid geometries`);
            }
        }
    });
    
    console.log(`\n📊 Summary:`);
    console.log(`Valid layers: ${validLayers}/${requiredLayers.length}`);
    console.log(`Total features: ${totalFeatures}`);
    
    if (issues.length > 0) {
        console.group('⚠️ Issues Found:');
        issues.forEach(issue => console.warn(issue));
        console.groupEnd();
    } else {
        console.log('🎉 All data is intact and valid!');
    }
    
    console.groupEnd();
    return { validLayers, totalFeatures, issues };
};

// Auto-fix common issues
window.autoFixMapIssues = () => {
    console.log('🔧 Running auto-fix for common map issues...');
    
    let fixesApplied = 0;
    
    // Fix 1: Invalidate all map sizes
    Object.keys(MultiMapManager.maps).forEach(mapName => {
        const map = MultiMapManager.maps[mapName];
        if (map) {
            map.invalidateSize();
            fixesApplied++;
        }
    });
    
    // Fix 2: Ensure active tab is properly displayed
    const activeTab = MultiMapManager.activeTab;
    if (activeTab) {
        MultiMapManager.showTab(activeTab);
        fixesApplied++;
    }
    
    // Fix 3: Clear and redraw tile layers
    Object.values(MultiMapManager.maps).forEach(map => {
        if (map) {
            map.eachLayer(layer => {
                if (layer._url && layer.redraw) {
                    layer.redraw();
                    fixesApplied++;
                }
            });
        }
    });
    
    console.log(`✅ Applied ${fixesApplied} fixes`);
    
    // Re-validate after fixes
    setTimeout(() => {
        validateMapsAdvanced();
    }, 1000);
};

// Enhanced help
window.mapHelpAdvanced = () => {
    console.group('📚 Advanced Multi-Map System Help');
    console.log('🔍 Validation & Testing:');
    console.log('- validateMapsAdvanced(): Comprehensive validation with detailed reporting');
    console.log('- testAllMaps(): Quick test of all map instances');
    console.log('- checkDataIntegrity(): Verify QGIS data integrity');
    
    console.log('\n📊 Performance & Monitoring:');
    console.log('- monitorMapPerformance(ms): Monitor performance for specified duration');
    console.log('- testTab(tabName): Test specific tab functionality');
    console.log('- demoAllTabs(): Automated demo of all tabs');
    
    console.log('\n🔧 Maintenance:');
    console.log('- autoFixMapIssues(): Auto-repair common issues');
    console.log('- refreshMaps(): Refresh all map instances');
    console.log('- switchMapTab(tabName): Switch to specific tab');
    
    console.log('\n🎯 Quick Actions:');
    console.log('- Run full system check: validateMapsAdvanced()');
    console.log('- Fix all issues: autoFixMapIssues()');
    console.log('- Performance test: monitorMapPerformance(10000)');
    console.groupEnd();
};

console.log('🔧 Advanced map debugging tools loaded. Type mapHelpAdvanced() for help.');