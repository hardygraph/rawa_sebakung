// Demo dan Testing functions untuk Multi-Map System

// Function untuk test semua maps
window.testAllMaps = () => {
    console.group('🧪 Testing All Maps');
    
    const maps = MultiMapManager.maps;
    
    Object.keys(maps).forEach(mapName => {
        const map = maps[mapName];
        if (map) {
            console.log(`✅ ${mapName} map: OK`);
            console.log(`   - Center: ${map.getCenter()}`);
            console.log(`   - Zoom: ${map.getZoom()}`);
            console.log(`   - Layers: ${map._layers ? Object.keys(map._layers).length : 0}`);
        } else {
            console.log(`❌ ${mapName} map: Not initialized`);
        }
    });
    
    console.groupEnd();
};

// Function untuk test data loading
window.testDataLoading = () => {
    console.group('📊 Testing Data Loading');
    
    const testLayers = [
        'GunungIntan_0', 'GunungMakmur_1', 'Saluran_12', 'SaluranPrimer_23'
    ];
    
    testLayers.forEach(layerName => {
        const data = window[`json_${layerName}`];
        if (data && data.features) {
            console.log(`✅ ${layerName}: ${data.features.length} features`);
        } else {
            console.log(`❌ ${layerName}: No data found`);
        }
    });
    
    console.groupEnd();
};

// Function untuk switch ke tab tertentu dan test
window.testTab = (tabName) => {
    console.log(`🔄 Testing tab: ${tabName}`);
    
    MultiMapManager.showTab(tabName);
    
    setTimeout(() => {
        const map = MultiMapManager.getCurrentMap();
        if (map) {
            map.invalidateSize();
            console.log(`✅ ${tabName} tab activated and map refreshed`);
        } else {
            console.log(`❌ ${tabName} map not found`);
        }
    }, 500);
};

// Function untuk demo semua tabs
window.demoAllTabs = () => {
    console.log('🎬 Starting tab demo...');
    
    const tabs = ['irrigation', 'ndvi', 'network'];
    let currentIndex = 0;
    
    const switchTab = () => {
        if (currentIndex < tabs.length) {
            const tabName = tabs[currentIndex];
            console.log(`Demo: Switching to ${tabName}`);
            testTab(tabName);
            currentIndex++;
            setTimeout(switchTab, 3000);
        } else {
            console.log('🎉 Demo completed!');
            // Switch back to first tab
            MultiMapManager.showTab('irrigation');
        }
    };
    
    switchTab();
};

// Function untuk validate map initialization
window.validateMaps = () => {
    console.group('🔍 Validating Maps');
    
    let allValid = true;
    
    ['irrigation', 'ndvi', 'network'].forEach(mapName => {
        const container = document.getElementById(`${mapName}-map`);
        const map = MultiMapManager.maps[mapName];
        
        if (!container) {
            console.error(`❌ Container ${mapName}-map not found`);
            allValid = false;
        } else if (!map) {
            console.error(`❌ Map ${mapName} not initialized`);
            allValid = false;
        } else if (container.children.length === 0) {
            console.error(`❌ Map ${mapName} container is empty`);
            allValid = false;
        } else {
            console.log(`✅ Map ${mapName} is valid`);
        }
    });
    
    if (allValid) {
        console.log('🎉 All maps are valid and ready!');
    } else {
        console.error('⚠️ Some maps have issues');
    }
    
    console.groupEnd();
    return allValid;
};

// Auto-test on load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        console.log('🚀 Running auto-validation...');
        
        // Test data loading
        testDataLoading();
        
        // Validate maps after initialization
        setTimeout(() => {
            validateMaps();
            testAllMaps();
        }, 2000);
        
    }, 3000);
});

// Help function
window.mapHelp = () => {
    console.group('📋 Multi-Map System Help');
    console.log('Available functions:');
    console.log('- testAllMaps(): Test all map instances');
    console.log('- testDataLoading(): Check QGIS data loading');
    console.log('- testTab(tabName): Test specific tab ("irrigation", "ndvi", "network")');
    console.log('- demoAllTabs(): Demo all tabs automatically');
    console.log('- validateMaps(): Validate all map containers and instances');
    console.log('- refreshMaps(): Refresh all map sizes');
    console.log('- switchMapTab(tabName): Switch to specific tab');
    console.groupEnd();
};

console.log('🧪 Map testing functions loaded. Type mapHelp() for available commands.');