// NDVI Data Verification and Analysis Script
// Verifikasi khusus untuk menampilkan semua data NDVI/vegetasi

window.verifyNDVIData = () => {
    console.group('🍃 NDVI Data Comprehensive Verification');
    
    // All area data for NDVI analysis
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
    
    let areasLoaded = 0;
    let totalFeatures = 0;
    let primaryZones = 0;
    let farmerGroups = 0;
    let extendedAreas = 0;
    const loadedAreas = [];
    const missingAreas = [];
    
    console.log('🌱 Checking NDVI Area Data:');
    
    expectedAreas.forEach((area, index) => {
        const data = window[`json_${area}`];
        if (data && data.features) {
            areasLoaded++;
            totalFeatures += data.features.length;
            loadedAreas.push({
                name: area,
                features: data.features.length,
                type: index < 12 ? 'Primary' : index < 32 ? 'Farmer Group' : 'Extended'
            });
            
            // Count by type
            if (index < 12) primaryZones++;
            else if (index < 32) farmerGroups++;
            else extendedAreas++;
            
            console.log(`✅ ${area}: ${data.features.length} features (${index < 12 ? 'Primary' : index < 32 ? 'Farmer' : 'Extended'})`);
        } else {
            missingAreas.push(area);
            console.warn(`❌ ${area}: NOT LOADED`);
        }
    });
    
    // Calculate NDVI statistics simulation
    const ndviStats = {
        excellent: Math.floor(areasLoaded * 0.15),  // >0.8
        veryGood: Math.floor(areasLoaded * 0.25),   // 0.7-0.8
        good: Math.floor(areasLoaded * 0.30),       // 0.6-0.7
        fair: Math.floor(areasLoaded * 0.20),       // 0.5-0.6
        poor: Math.floor(areasLoaded * 0.10)        // <0.5
    };
    
    // Summary
    console.log('\n📊 NDVI DATA SUMMARY:');
    console.log(`🗺️ Total Areas: ${areasLoaded}/${expectedAreas.length} loaded (${totalFeatures} features)`);
    console.log(`🏞️ Primary Zones: ${primaryZones}/12`);
    console.log(`🌾 Farmer Groups: ${farmerGroups}/20`);
    console.log(`📍 Extended Areas: ${extendedAreas}/12`);
    
    console.log('\n🌱 NDVI Health Distribution (Estimated):');
    console.log(`🟢 Excellent (>0.8): ${ndviStats.excellent} areas`);
    console.log(`🟢 Very Good (0.7-0.8): ${ndviStats.veryGood} areas`);
    console.log(`🟡 Good (0.6-0.7): ${ndviStats.good} areas`);
    console.log(`🟠 Fair (0.5-0.6): ${ndviStats.fair} areas`);
    console.log(`🔴 Poor (<0.5): ${ndviStats.poor} areas`);
    
    const successRate = ((areasLoaded / expectedAreas.length) * 100).toFixed(1);
    console.log(`📈 NDVI Loading Rate: ${successRate}%`);
    
    if (missingAreas.length > 0) {
        console.group('❌ Missing Areas:');
        missingAreas.forEach(area => console.error(`- ${area}`));
        console.groupEnd();
    }
    
    if (areasLoaded === expectedAreas.length) {
        console.log('🎉 ALL NDVI AREAS LOADED SUCCESSFULLY!');
    } else {
        console.warn(`⚠️ ${missingAreas.length} NDVI areas missing - check console above`);
    }
    
    console.groupEnd();
    
    return {
        areas: { loaded: areasLoaded, total: expectedAreas.length, features: totalFeatures },
        types: { primary: primaryZones, farmers: farmerGroups, extended: extendedAreas },
        ndviStats: ndviStats,
        successRate: successRate,
        missingAreas: missingAreas.length
    };
};

// NDVI map layer analysis
window.analyzeNDVILayers = () => {
    console.group('📊 NDVI Map Layer Analysis');
    
    const ndviMap = MultiMapManager.maps.ndvi;
    if (!ndviMap) {
        console.error('❌ NDVI map not found');
        console.groupEnd();
        return null;
    }
    
    let totalLayers = 0;
    let tileLayerCount = 0;
    let geoJsonCount = 0;
    let ndviLayers = [];
    
    ndviMap.eachLayer(layer => {
        totalLayers++;
        
        if (layer instanceof L.TileLayer) {
            tileLayerCount++;
        } else if (layer instanceof L.GeoJSON) {
            geoJsonCount++;
            
            // Try to extract NDVI info if available
            if (layer.feature && layer.feature.properties) {
                ndviLayers.push({
                    type: 'GeoJSON',
                    bounds: layer.getBounds ? layer.getBounds().toBBoxString() : 'N/A'
                });
            }
        }
    });
    
    console.log(`🗺️ NDVI Map Active Layers:`);
    console.log(`   📐 Tile Layers (Base): ${tileLayerCount}`);
    console.log(`   🌍 NDVI GeoJSON Layers: ${geoJsonCount}`);
    console.log(`   📊 Total Layers: ${totalLayers}`);
    
    const bounds = ndviMap.getBounds();
    const center = ndviMap.getCenter();
    const zoom = ndviMap.getZoom();
    
    console.log(`\n🎯 Map Properties:`);
    console.log(`   Center: [${center.lat.toFixed(4)}, ${center.lng.toFixed(4)}]`);
    console.log(`   Zoom Level: ${zoom}`);
    console.log(`   Coverage Bounds: ${bounds.toBBoxString()}`);
    
    // Calculate coverage area (approximate)
    const latDiff = bounds.getNorth() - bounds.getSouth();
    const lngDiff = bounds.getEast() - bounds.getWest();
    const approxArea = (latDiff * lngDiff * 111 * 111).toFixed(2); // Rough km²
    
    console.log(`   Approximate Coverage: ${approxArea} km²`);
    
    console.groupEnd();
    
    return {
        totalLayers,
        tileLayerCount,
        geoJsonCount,
        center: [center.lat, center.lng],
        zoom,
        bounds: bounds.toBBoxString(),
        approxArea: approxArea
    };
};

// NDVI health assessment simulation
window.simulateNDVIHealth = () => {
    console.group('🌱 NDVI Health Assessment Simulation');
    
    const areas = [
        'GunungIntan_0', 'GunungMakmur_1', 'GunungMulia_2', 'Maruat_3', 'Petiku_4',
        'RawaMulia_5', 'SebakungJaya_6', 'SebakungKampung_7', 'SebakungMakmur_8',
        'DewiSri_24', 'MakmurLestari_29', 'TirtaMulya_37', 'TirtoSari_43', 'WonoTirto_44'
    ];
    
    console.log('🔬 Sample NDVI Health Analysis:');
    
    areas.forEach((area, index) => {
        const data = window[`json_${area}`];
        if (data && data.features) {
            // Simulate realistic NDVI calculation
            const baseNDVI = 0.3 + (Math.sin(index * 0.5) + 1) * 0.3;
            const ndviValue = Math.min(0.95, Math.max(0.05, baseNDVI * (0.8 + Math.random() * 0.4)));
            
            let status, color;
            if (ndviValue >= 0.7) {
                status = 'Excellent';
                color = '🟢';
            } else if (ndviValue >= 0.6) {
                status = 'Good';
                color = '🟡';
            } else if (ndviValue >= 0.4) {
                status = 'Fair';
                color = '🟠';
            } else {
                status = 'Poor';
                color = '🔴';
            }
            
            const areaName = area.replace(/_\d+$/, '').replace(/([A-Z])/g, ' $1').trim();
            console.log(`${color} ${areaName}: NDVI ${ndviValue.toFixed(2)} (${status}) - ${data.features.length} features`);
        }
    });
    
    console.groupEnd();
};

// NDVI performance test
window.testNDVIPerformance = () => {
    console.group('⚡ NDVI Tab Performance Test');
    
    const startTime = performance.now();
    
    // Switch to NDVI tab
    MultiMapManager.showTab('ndvi');
    
    setTimeout(() => {
        const ndviMap = MultiMapManager.maps.ndvi;
        if (ndviMap) {
            const refreshStart = performance.now();
            ndviMap.invalidateSize();
            
            setTimeout(() => {
                const layerInfo = analyzeNDVILayers();
                const endTime = performance.now();
                
                console.log(`\n⏱️ Performance Results:`);
                console.log(`   Tab switch time: ${(refreshStart - startTime).toFixed(2)}ms`);
                console.log(`   Map refresh time: ${(endTime - refreshStart).toFixed(2)}ms`);
                console.log(`   Total test time: ${(endTime - startTime).toFixed(2)}ms`);
                console.log(`   NDVI layers rendered: ${layerInfo ? layerInfo.geoJsonCount : 0}`);
                
                console.groupEnd();
            }, 500);
        } else {
            console.error('❌ NDVI map not available for performance test');
            console.groupEnd();
        }
    }, 100);
};

// Auto-run NDVI verification
setTimeout(() => {
    console.log('🍃 Auto-running NDVI data verification...');
    verifyNDVIData();
}, 5000);

console.log('🍃 NDVI verification tools loaded');
console.log('📋 Commands: verifyNDVIData(), analyzeNDVILayers(), simulateNDVIHealth(), testNDVIPerformance()');