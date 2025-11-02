// Network Data Verification and Display Script
// Verifikasi khusus untuk menampilkan semua data jaringan

window.verifyNetworkData = () => {
    console.group('🌐 Network Data Comprehensive Verification');
    
    // Channels/Saluran data
    const expectedChannels = [
        'Saluran_12', 'Saluran_13', 'Saluran_14', 'Saluran_15', 'Saluran_16',
        'Saluran_17', 'Saluran_18', 'Saluran_19', 'Saluran_20', 'Saluran_21',
        'Saluran_22', 'SaluranPrimer_23'
    ];
    
    // Area data (all coverage areas)
    const expectedAreas = [
        // Area utama
        'GunungIntan_0', 'GunungMakmur_1', 'GunungMulia_2', 'Maruat_3', 'Petiku_4',
        'RawaMulia_5', 'SebakungJaya_6', 'SebakungKampung_7', 'SebakungMakmur_8',
        'Sebakungtaka_9', 'SriRaharja_10', 'SumberSari_11',
        
        // Kelompok tani
        'DewiSri_24', 'Gentongtirto_25', 'IhsanMandiri_26', 'JayaSentosa_27', 
        'KaryaTani_28', 'MakmurLestari_29', 'MakmurSentosa_30', 'MaruatSejahtera_31',
        'SidoMakmur_32', 'SumberMakmur_33', 'SumberRejenki_34', 'SumberToyo_35',
        'TelakeMakmur_36', 'TirtaMulya_37', 'TirtaRaharja_38', 'TirtoKencono_39',
        'Tirtolestari_40', 'TirtoMulyoGM_41', 'TirtoMulyoSJ_42', 'TirtoSari_43',
        'WonoTirto_44',
        
        // Area tambahan
        'GIntan_45', 'Gmakmur_46', 'GMulia_47', 'Maruat_48', 'Petiku_49',
        'Sebakung1_50', 'Sebakung2_51', 'Sebakung3_52', 'Sebakung4_53', 
        'Sebakung5_54', 'SebakungJaya_55', 'SebakungKampung_56'
    ];
    
    let channelsLoaded = 0;
    let channelFeatures = 0;
    let areasLoaded = 0;
    let areaFeatures = 0;
    
    // Check channels
    console.log('🚰 Checking Saluran/Channel Data:');
    expectedChannels.forEach(channel => {
        const data = window[`json_${channel}`];
        if (data && data.features) {
            channelsLoaded++;
            channelFeatures += data.features.length;
            console.log(`✅ ${channel}: ${data.features.length} features`);
        } else {
            console.warn(`❌ ${channel}: NOT LOADED`);
        }
    });
    
    // Check areas
    console.log('\n🏞️ Checking Area Coverage Data:');
    expectedAreas.forEach(area => {
        const data = window[`json_${area}`];
        if (data && data.features) {
            areasLoaded++;
            areaFeatures += data.features.length;
            console.log(`✅ ${area}: ${data.features.length} features`);
        } else {
            console.warn(`❌ ${area}: NOT LOADED`);
        }
    });
    
    // Network infrastructure simulation
    const monitoringStations = 25; // From multi-maps.js
    
    // Summary
    console.log('\n📊 NETWORK DATA SUMMARY:');
    console.log(`🚰 Channels/Saluran: ${channelsLoaded}/${expectedChannels.length} loaded (${channelFeatures} features)`);
    console.log(`🏞️ Coverage Areas: ${areasLoaded}/${expectedAreas.length} loaded (${areaFeatures} features)`);
    console.log(`📡 Monitoring Stations: ${monitoringStations} simulated`);
    console.log(`🔗 Total Network Elements: ${channelFeatures + areaFeatures + monitoringStations}`);
    
    const channelSuccessRate = ((channelsLoaded / expectedChannels.length) * 100).toFixed(1);
    const areaSuccessRate = ((areasLoaded / expectedAreas.length) * 100).toFixed(1);
    
    console.log(`📈 Channel Loading Rate: ${channelSuccessRate}%`);
    console.log(`📈 Area Loading Rate: ${areaSuccessRate}%`);
    
    if (channelsLoaded === expectedChannels.length && areasLoaded === expectedAreas.length) {
        console.log('🎉 ALL NETWORK DATA LOADED SUCCESSFULLY!');
    } else {
        console.warn('⚠️ Some network data is missing - check console above for details');
    }
    
    console.groupEnd();
    
    return {
        channels: { loaded: channelsLoaded, total: expectedChannels.length, features: channelFeatures },
        areas: { loaded: areasLoaded, total: expectedAreas.length, features: areaFeatures },
        stations: monitoringStations,
        totalElements: channelFeatures + areaFeatures + monitoringStations
    };
};

// Enhanced network map layer counter
window.countNetworkLayers = () => {
    console.group('📊 Network Map Layer Counter');
    
    const networkMap = MultiMapManager.maps.network;
    if (!networkMap) {
        console.error('❌ Network map not found');
        console.groupEnd();
        return null;
    }
    
    let totalLayers = 0;
    let tileLayerCount = 0;
    let markerCount = 0;
    let geoJsonCount = 0;
    
    networkMap.eachLayer(layer => {
        totalLayers++;
        
        if (layer instanceof L.TileLayer) {
            tileLayerCount++;
        } else if (layer instanceof L.Marker) {
            markerCount++;
        } else if (layer instanceof L.GeoJSON) {
            geoJsonCount++;
        }
    });
    
    console.log(`🗺️ Network Map Active Layers:`);
    console.log(`   📐 Tile Layers: ${tileLayerCount}`);
    console.log(`   📍 Markers (Stations): ${markerCount}`);
    console.log(`   🌍 GeoJSON Layers (Channels/Areas): ${geoJsonCount}`);
    console.log(`   📊 Total Layers: ${totalLayers}`);
    
    const bounds = networkMap.getBounds();
    const center = networkMap.getCenter();
    const zoom = networkMap.getZoom();
    
    console.log(`\n🎯 Map Properties:`);
    console.log(`   Center: [${center.lat.toFixed(4)}, ${center.lng.toFixed(4)}]`);
    console.log(`   Zoom Level: ${zoom}`);
    console.log(`   Bounds: ${bounds.toBBoxString()}`);
    
    console.groupEnd();
    
    return {
        totalLayers,
        tileLayerCount,
        markerCount,
        geoJsonCount,
        center: [center.lat, center.lng],
        zoom,
        bounds: bounds.toBBoxString()
    };
};

// Network performance test
window.testNetworkPerformance = () => {
    console.group('⚡ Network Tab Performance Test');
    
    const startTime = performance.now();
    
    // Switch to network tab
    MultiMapManager.showTab('network');
    
    setTimeout(() => {
        const networkMap = MultiMapManager.maps.network;
        if (networkMap) {
            // Force map refresh and measure performance
            const refreshStart = performance.now();
            networkMap.invalidateSize();
            
            // Count layers after refresh
            setTimeout(() => {
                const layerInfo = countNetworkLayers();
                const endTime = performance.now();
                
                console.log(`\n⏱️ Performance Results:`);
                console.log(`   Tab switch time: ${(refreshStart - startTime).toFixed(2)}ms`);
                console.log(`   Map refresh time: ${(endTime - refreshStart).toFixed(2)}ms`);
                console.log(`   Total test time: ${(endTime - startTime).toFixed(2)}ms`);
                console.log(`   Layers rendered: ${layerInfo ? layerInfo.totalLayers : 0}`);
                
                console.groupEnd();
                
            }, 500);
        } else {
            console.error('❌ Network map not available for performance test');
            console.groupEnd();
        }
    }, 100);
};

// Auto-run network verification
setTimeout(() => {
    console.log('🌐 Auto-running network data verification...');
    verifyNetworkData();
}, 4000);

console.log('🌐 Network verification tools loaded');
console.log('📋 Commands: verifyNetworkData(), countNetworkLayers(), testNetworkPerformance()');