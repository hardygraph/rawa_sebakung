// Data Loading Verification Script
// Memeriksa apakah semua file data dari folder sudah terload dengan benar

window.verifyAllDataLoaded = () => {
    console.group('🔍 Verifying All Data Files Loaded');
    
    // Daftar semua file yang seharusnya dimuat
    const expectedFiles = [
        // Area utama
        'GunungIntan_0', 'GunungMakmur_1', 'GunungMulia_2', 'Maruat_3', 'Petiku_4',
        'RawaMulia_5', 'SebakungJaya_6', 'SebakungKampung_7', 'SebakungMakmur_8',
        'Sebakungtaka_9', 'SriRaharja_10', 'SumberSari_11',
        
        // Saluran
        'Saluran_12', 'Saluran_13', 'Saluran_14', 'Saluran_15', 'Saluran_16',
        'Saluran_17', 'Saluran_18', 'Saluran_19', 'Saluran_20', 'Saluran_21',
        'Saluran_22', 'SaluranPrimer_23',
        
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
    
    let loadedCount = 0;
    let totalFeatures = 0;
    const loadedFiles = [];
    const missingFiles = [];
    
    console.log(`📋 Checking ${expectedFiles.length} expected data files...`);
    
    expectedFiles.forEach(fileName => {
        const dataVar = `json_${fileName}`;
        const data = window[dataVar];
        
        if (data && data.features) {
            loadedCount++;
            const featureCount = data.features.length;
            totalFeatures += featureCount;
            loadedFiles.push({ name: fileName, features: featureCount });
            console.log(`✅ ${fileName}: ${featureCount} features loaded`);
        } else {
            missingFiles.push(fileName);
            console.warn(`❌ ${fileName}: NOT LOADED`);
        }
    });
    
    // Summary
    console.log(`\n📊 SUMMARY:`);
    console.log(`Total expected files: ${expectedFiles.length}`);
    console.log(`Files loaded: ${loadedCount}`);
    console.log(`Files missing: ${missingFiles.length}`);
    console.log(`Total features: ${totalFeatures}`);
    console.log(`Loading success rate: ${((loadedCount / expectedFiles.length) * 100).toFixed(1)}%`);
    
    if (missingFiles.length > 0) {
        console.group('❌ Missing Files:');
        missingFiles.forEach(file => console.error(`- ${file}.js`));
        console.groupEnd();
    } else {
        console.log('🎉 ALL DATA FILES LOADED SUCCESSFULLY!');
    }
    
    // Check map layer counts after loading
    setTimeout(() => {
        console.log('\n🗺️ Map Layer Verification:');
        Object.keys(MultiMapManager.maps).forEach(mapName => {
            const map = MultiMapManager.maps[mapName];
            if (map) {
                const layerCount = Object.keys(map._layers).length;
                console.log(`${mapName}: ${layerCount} layers`);
            }
        });
    }, 1000);
    
    console.groupEnd();
    
    return {
        expectedFiles: expectedFiles.length,
        loadedFiles: loadedCount,
        missingFiles: missingFiles.length,
        totalFeatures: totalFeatures,
        successRate: ((loadedCount / expectedFiles.length) * 100).toFixed(1)
    };
};

// Enhanced map data counter
window.countMapData = () => {
    console.group('📊 Map Data Counter');
    
    let irrigationLayers = 0;
    let ndviLayers = 0;
    let networkLayers = 0;
    
    // Count irrigation data
    const irrigationAreas = [
        'GunungIntan_0', 'GunungMakmur_1', 'GunungMulia_2', 'Maruat_3', 'Petiku_4',
        'RawaMulia_5', 'SebakungJaya_6', 'SebakungKampung_7', 'SebakungMakmur_8',
        'Sebakungtaka_9', 'SriRaharja_10', 'SumberSari_11',
        'DewiSri_24', 'Gentongtirto_25', 'IhsanMandiri_26', 'JayaSentosa_27', 
        'KaryaTani_28', 'MakmurLestari_29', 'MakmurSentosa_30', 'MaruatSejahtera_31',
        'SidoMakmur_32', 'SumberMakmur_33', 'SumberRejenki_34', 'SumberToyo_35',
        'TelakeMakmur_36', 'TirtaMulya_37', 'TirtaRaharja_38', 'TirtoKencono_39',
        'Tirtolestari_40', 'TirtoMulyoGM_41', 'TirtoMulyoSJ_42', 'TirtoSari_43',
        'WonoTirto_44', 'GIntan_45', 'Gmakmur_46', 'GMulia_47', 'Maruat_48', 
        'Petiku_49', 'Sebakung1_50', 'Sebakung2_51', 'Sebakung3_52', 'Sebakung4_53', 
        'Sebakung5_54', 'SebakungJaya_55', 'SebakungKampung_56'
    ];
    
    const irrigationChannels = [
        'Saluran_12', 'Saluran_13', 'Saluran_14', 'Saluran_15', 'Saluran_16',
        'Saluran_17', 'Saluran_18', 'Saluran_19', 'Saluran_20', 'Saluran_21',
        'Saluran_22', 'SaluranPrimer_23'
    ];
    
    // Count NDVI data
    const ndviAreas = [
        'GunungIntan_0', 'GunungMakmur_1', 'GunungMulia_2', 'Maruat_3', 'Petiku_4',
        'RawaMulia_5', 'SebakungJaya_6', 'SebakungKampung_7', 'SebakungMakmur_8',
        'DewiSri_24', 'MakmurLestari_29', 'TirtaMulya_37', 'TirtoSari_43',
        'WonoTirto_44', 'GIntan_45', 'GMulia_47', 'Sebakung1_50'
    ];
    
    irrigationAreas.forEach(layer => {
        if (window[`json_${layer}`]) irrigationLayers++;
    });
    
    irrigationChannels.forEach(layer => {
        if (window[`json_${layer}`]) irrigationLayers++;
    });
    
    ndviAreas.forEach(layer => {
        if (window[`json_${layer}`]) ndviLayers++;
    });
    
    // Network layers (channels + stations)
    networkLayers = irrigationChannels.filter(layer => window[`json_${layer}`]).length + 11; // 11 stations
    
    console.log(`🌾 Irrigation Map - Expected layers: ${irrigationAreas.length + irrigationChannels.length}, Available: ${irrigationLayers}`);
    console.log(`🍃 NDVI Map - Expected layers: ${ndviAreas.length}, Available: ${ndviLayers}`);
    console.log(`🌐 Network Map - Expected layers: ${irrigationChannels.length + 11}, Available: ${networkLayers}`);
    
    console.groupEnd();
    
    return { irrigation: irrigationLayers, ndvi: ndviLayers, network: networkLayers };
};

// Auto-run verification
setTimeout(() => {
    console.log('🔍 Auto-running data verification...');
    verifyAllDataLoaded();
    countMapData();
}, 3000);

console.log('🔍 Data verification tools loaded');
console.log('📋 Commands: verifyAllDataLoaded(), countMapData()');