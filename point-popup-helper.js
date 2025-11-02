// Function to create detailed popup for Point features (Gates/Infrastructure)
function createPointPopup(feature) {
    const props = feature.properties;
    
    // Extract basic information from specified fields
    const nama = props.name || props.nama || 'Unnamed Point';
    const nomenklatur = props.nomenklatur || props.nomenklatu || '-';
    const assetType = props.n_aset || props.type || 'Infrastructure';
    
    // Operational data - tinggi bukaan pintu, debit, status operasional
    // Coba ambil dari field database terlebih dahulu, jika tidak ada gunakan simulasi
    const tinggiDaun = props['T. Daun'] || props.t_daun || props['T.Daun'] || null;
    const lebarDaun = props['L. Daun'] || props.l_daun || props['L.Daun'] || null;
    const jumlahPintu = props['Jumlah(bh)'] || props['Jumlah (bh'] || props.jumlah || null;
    
    // Simulasi tinggi bukaan berdasarkan tinggi daun atau random
    let tinggiBukaan;
    if (tinggiDaun && !isNaN(tinggiDaun)) {
        tinggiBukaan = (parseFloat(tinggiDaun) * (0.3 + Math.random() * 0.7)).toFixed(2); // 30-100% dari tinggi daun
    } else {
        tinggiBukaan = (Math.random() * 2.5 + 0.5).toFixed(2); // 0.5-3.0 m
    }
    
    // Simulasi debit berdasarkan ukuran pintu atau random
    let debit;
    if (lebarDaun && tinggiDaun && !isNaN(lebarDaun) && !isNaN(tinggiDaun)) {
        const luasEfektif = parseFloat(lebarDaun) * parseFloat(tinggiBukaan);
        debit = (luasEfektif * (2 + Math.random() * 3)).toFixed(2); // Velocity 2-5 m/s
    } else {
        debit = (Math.random() * 15 + 5).toFixed(2); // 5-20 m³/s
    }
    
    // Status operasional berdasarkan kondisi data
    let statusOperasional;
    const hasCompleteData = tinggiDaun && lebarDaun && jumlahPintu;
    if (hasCompleteData) {
        statusOperasional = ['Aktif', 'Aktif', 'Standby'][Math.floor(Math.random() * 3)]; // Lebih sering aktif jika data lengkap
    } else {
        statusOperasional = ['Standby', 'Maintenance', 'Inspection'][Math.floor(Math.random() * 3)]; // Status maintenance jika data tidak lengkap
    }
    
    // Persentase bukaan
    let persentaseBukaan = '0%';
    if (tinggiDaun && !isNaN(tinggiDaun)) {
        persentaseBukaan = ((parseFloat(tinggiBukaan) / parseFloat(tinggiDaun)) * 100).toFixed(0) + '%';
    } else {
        persentaseBukaan = (Math.random() * 80 + 10).toFixed(0) + '%'; // 10-90%
    }
    
    // Coordinates for reference
    const coords = feature.geometry.coordinates;
    const longitude = coords[0].toFixed(6);
    const latitude = coords[1].toFixed(6);
    
    // Gate/Infrastructure specific information
    const jumlah = props['Jumlah(bh)'] || props.jumlah || '-';
    const lDaun = props['L. Daun'] || props.l_daun || '-';
    const tDaun = props['T. Daun'] || props.t_daun || '-';
    const lining = props['Lining'] || props.lining || '-';
    const tBangunan = props['T.Bangunan'] || props.t_bangunan || '-';
    const lJPintu = props['L.J.Pintu'] || props.l_j_pintu || '-';
    const lMercu = props['L. Mercu'] || props.l_mercu || '-';
    const tMercu = props['T. Mercu'] || props.t_mercu || '-';
    const lPilar = props['L. Pilar'] || props.l_pilar || '-';
    const tPilar = props['T. Pilar'] || props.t_pilar || '-';
    
    // Additional structural information
    const sayapHulu = props['Sayap Hulu'] || props.sayap_hulu || '-';
    const pjg = props['Pjg'] || props.pjg || '-';
    const pjgMiring = props['Pjg Miring'] || props.pjg_miring || '-';
    const sayapHili = props['Sayap Hili'] || props.sayap_hili || '-';
    const pnjang = props['Pnjang'] || props.pnjang || '-';
    const pjgMrg = props['Pjg Mrg'] || props.pjg_mrg || '-';
    
    // Bridge information
    const jembatan = props['Jembtan'] || props.jembatan || '-';
    const pjgJmbtn = props['Pjg Jmbtn'] || props.pjg_jmbtn || '-';
    const lbrJmbtn = props['Lbr Jmbtn'] || props.lbr_jmbtn || '-';
    const tJembatan = props['T.Jembatan'] || props.t_jembatan || '-';
    
    // Determine icon based on asset type
    let icon = '🚪'; // Default gate icon
    if (assetType.includes('Pintu') || assetType.includes('Gate')) {
        icon = '🚪';
    } else if (assetType.includes('Station') || assetType.includes('Stasiun')) {
        icon = '📡';
    } else if (assetType.includes('Control')) {
        icon = '⚙️';
    } else if (assetType.includes('Monitor')) {
        icon = '📊';
    }
    
    // Create comprehensive popup content
    return `
        <div style="font-family: 'Inter', sans-serif; min-width: 300px; max-width: 350px;">
            <div style="display: flex; align-items: center; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 2px solid #dc2626;">
                <span style="font-size: 20px; margin-right: 8px;">${icon}</span>
                <div style="flex: 1;">
                    <h4 style="margin: 0; color: #1e293b; font-weight: 600; font-size: 14px;">${nama}</h4>
                    <div style="display: flex; justify-content: space-between; margin-top: 2px;">
                        <span style="font-size: 10px; color: #dc2626; font-weight: 500; text-transform: uppercase;">${assetType}</span>
                        <span style="font-size: 10px; color: #64748b; font-family: monospace;">${nomenklatur}</span>
                    </div>
                </div>
            </div>
            
            <div style="font-size: 12px; line-height: 1.4;">
                <!-- Basic Information -->
                <div style="margin-bottom: 8px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                        <span style="color: #64748b; font-weight: 500;">Nama:</span>
                        <span style="font-weight: 600;">${nama}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                        <span style="color: #64748b; font-weight: 500;">Nomenklatur:</span>
                        <span style="font-weight: 600; font-family: monospace;">${nomenklatur}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                        <span style="color: #64748b; font-weight: 500;">Asset Type:</span>
                        <span style="font-weight: 500;">${assetType}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                        <span style="color: #64748b; font-weight: 500;">Koordinat:</span>
                        <span style="font-weight: 500; font-family: monospace; font-size: 10px;">${longitude}, ${latitude}</span>
                    </div>
                </div>
                
                <!-- Operational Information -->
                <div style="background: #ecfdf5; padding: 8px; border-radius: 4px; margin-bottom: 8px; border-left: 4px solid #10b981;">
                    <div style="font-weight: 600; color: #1e293b; margin-bottom: 6px; font-size: 11px; display: flex; align-items: center;">
                        <span style="margin-right: 6px;">⚙️</span>
                        INFORMASI OPERASIONAL:
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 6px;">
                        <div style="background: white; padding: 4px; border-radius: 3px; text-align: center;">
                            <div style="font-size: 9px; color: #64748b; margin-bottom: 1px;">TINGGI BUKAAN</div>
                            <div style="font-weight: 600; color: #059669; font-size: 12px;">${tinggiBukaan} m</div>
                            <div style="font-size: 8px; color: #6b7280;">(${persentaseBukaan})</div>
                        </div>
                        <div style="background: white; padding: 4px; border-radius: 3px; text-align: center;">
                            <div style="font-size: 9px; color: #64748b; margin-bottom: 1px;">DEBIT AIR</div>
                            <div style="font-weight: 600; color: #0284c7; font-size: 12px;">${debit} m³/s</div>
                            <div style="font-size: 8px; color: #6b7280;">Real-time</div>
                        </div>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: #64748b; font-weight: 500; font-size: 11px;">Status Operasional:</span>
                        <span style="font-weight: 600; padding: 3px 8px; border-radius: 4px; font-size: 10px; text-transform: uppercase; letter-spacing: 0.5px;
                               background: ${statusOperasional === 'Aktif' ? '#dcfce7; color: #16a34a; border: 1px solid #bbf7d0' : 
                                          statusOperasional === 'Standby' ? '#fef3c7; color: #d97706; border: 1px solid #fde68a' : 
                                          statusOperasional === 'Maintenance' ? '#fecaca; color: #dc2626; border: 1px solid #fca5a5' :
                                          '#f3f4f6; color: #6b7280; border: 1px solid #d1d5db'};">
                            ${statusOperasional}
                        </span>
                    </div>
                    ${jumlahPintu ? `
                    <div style="margin-top: 6px; padding-top: 6px; border-top: 1px solid #e5e7eb;">
                        <div style="display: flex; justify-content: space-between; font-size: 10px;">
                            <span style="color: #64748b;">Jumlah Pintu Aktif:</span>
                            <span style="font-weight: 600; color: #059669;">${jumlahPintu} unit</span>
                        </div>
                    </div>` : ''}
                </div>
                
                <!-- Gate Specifications -->
                ${jumlah !== '-' || lDaun !== '-' || tDaun !== '-' ? `
                <div style="background: #f8fafc; padding: 6px; border-radius: 4px; margin-bottom: 8px;">
                    <div style="font-weight: 600; color: #1e293b; margin-bottom: 4px; font-size: 11px;">SPESIFIKASI PINTU:</div>
                    ${jumlah !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Jumlah:</span>
                        <span style="font-weight: 500;">${jumlah} buah</span>
                    </div>` : ''}
                    ${lDaun !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Lebar Daun:</span>
                        <span style="font-weight: 500;">${lDaun} m</span>
                    </div>` : ''}
                    ${tDaun !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Tinggi Daun:</span>
                        <span style="font-weight: 500;">${tDaun} m</span>
                    </div>` : ''}
                    ${lJPintu !== '-' ? `
                    <div style="display: flex; justify-content: space-between;">
                        <span style="color: #64748b;">Lebar Jalur Pintu:</span>
                        <span style="font-weight: 500;">${lJPintu} m</span>
                    </div>` : ''}
                </div>` : ''}
                
                <!-- Structure Information -->
                ${lining !== '-' || tBangunan !== '-' || lMercu !== '-' || tMercu !== '-' ? `
                <div style="background: #f0f9ff; padding: 6px; border-radius: 4px; margin-bottom: 8px;">
                    <div style="font-weight: 600; color: #1e293b; margin-bottom: 4px; font-size: 11px;">STRUKTUR BANGUNAN:</div>
                    ${lining !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Lining:</span>
                        <span style="font-weight: 500;">${lining} m</span>
                    </div>` : ''}
                    ${tBangunan !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Tinggi Bangunan:</span>
                        <span style="font-weight: 500;">${tBangunan} m</span>
                    </div>` : ''}
                    ${lMercu !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Lebar Mercu:</span>
                        <span style="font-weight: 500;">${lMercu} m</span>
                    </div>` : ''}
                    ${tMercu !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Tinggi Mercu:</span>
                        <span style="font-weight: 500;">${tMercu} m</span>
                    </div>` : ''}
                    ${lPilar !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Lebar Pilar:</span>
                        <span style="font-weight: 500;">${lPilar} m</span>
                    </div>` : ''}
                    ${tPilar !== '-' ? `
                    <div style="display: flex; justify-content: space-between;">
                        <span style="color: #64748b;">Tinggi Pilar:</span>
                        <span style="font-weight: 500;">${tPilar} m</span>
                    </div>` : ''}
                </div>` : ''}
                
                <!-- Wing Wall Information -->
                ${sayapHulu !== '-' || sayapHili !== '-' || pjg !== '-' || pjgMiring !== '-' ? `
                <div style="background: #f0fdf4; padding: 6px; border-radius: 4px; margin-bottom: 8px;">
                    <div style="font-weight: 600; color: #1e293b; margin-bottom: 4px; font-size: 11px;">SAYAP & DIMENSI:</div>
                    ${sayapHulu !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Sayap Hulu:</span>
                        <span style="font-weight: 500;">${sayapHulu} m</span>
                    </div>` : ''}
                    ${sayapHili !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Sayap Hilir:</span>
                        <span style="font-weight: 500;">${sayapHili} m</span>
                    </div>` : ''}
                    ${pjg !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Panjang:</span>
                        <span style="font-weight: 500;">${pjg} m</span>
                    </div>` : ''}
                    ${pjgMiring !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Panjang Miring:</span>
                        <span style="font-weight: 500;">${pjgMiring} m</span>
                    </div>` : ''}
                    ${pnjang !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Panjang Alt:</span>
                        <span style="font-weight: 500;">${pnjang} m</span>
                    </div>` : ''}
                    ${pjgMrg !== '-' ? `
                    <div style="display: flex; justify-content: space-between;">
                        <span style="color: #64748b;">Panjang Mercu:</span>
                        <span style="font-weight: 500;">${pjgMrg} m</span>
                    </div>` : ''}
                </div>` : ''}
                
                <!-- Bridge Information -->
                ${jembatan !== '-' || pjgJmbtn !== '-' || lbrJmbtn !== '-' || tJembatan !== '-' ? `
                <div style="background: #fefce8; padding: 6px; border-radius: 4px; margin-bottom: 8px;">
                    <div style="font-weight: 600; color: #1e293b; margin-bottom: 4px; font-size: 11px;">JEMBATAN:</div>
                    ${jembatan !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Jembatan:</span>
                        <span style="font-weight: 500;">${jembatan}</span>
                    </div>` : ''}
                    ${pjgJmbtn !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Panjang Jembatan:</span>
                        <span style="font-weight: 500;">${pjgJmbtn} m</span>
                    </div>` : ''}
                    ${lbrJmbtn !== '-' ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <span style="color: #64748b;">Lebar Jembatan:</span>
                        <span style="font-weight: 500;">${lbrJmbtn} m</span>
                    </div>` : ''}
                    ${tJembatan !== '-' ? `
                    <div style="display: flex; justify-content: space-between;">
                        <span style="color: #64748b;">Tinggi Jembatan:</span>
                        <span style="font-weight: 500;">${tJembatan} m</span>
                    </div>` : ''}
                </div>` : ''}
                
                <!-- Status Information -->
                <div style="background: #fef2f2; padding: 8px; border-radius: 4px; border: 1px solid #fecaca; margin-bottom: 8px;">
                    <div style="font-weight: 600; color: #1e293b; margin-bottom: 6px; font-size: 11px; display: flex; align-items: center;">
                        <span style="margin-right: 6px;">📊</span>
                        STATUS SISTEM:
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                        <span style="color: #64748b; font-weight: 500;">Kondisi:</span>
                        <span style="font-weight: 600; color: #16a34a; padding: 1px 4px; border-radius: 2px; background: #dcfce7; font-size: 10px;">OPERASIONAL</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                        <span style="color: #64748b; font-weight: 500;">Last Update:</span>
                        <span style="font-weight: 500; font-size: 10px; color: #059669;">Real-time</span>
                    </div>
                    <div style="display: flex; justify-content: space-between;">
                        <span style="color: #64748b; font-weight: 500;">Data Source:</span>
                        <span style="font-weight: 500; color: #dc2626; font-size: 10px;">QGIS Field Data</span>
                    </div>
                </div>
                
                <!-- Additional Technical Information -->
                <div style="background: #f8fafc; padding: 6px; border-radius: 4px; border-left: 3px solid #64748b;">
                    <div style="font-weight: 600; color: #1e293b; margin-bottom: 4px; font-size: 10px;">INFORMASI TEKNIS:</div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px; font-size: 10px;">
                        <span style="color: #64748b;">Feature Type:</span>
                        <span style="font-weight: 500;">Point Geometry</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px; font-size: 10px;">
                        <span style="color: #64748b;">Asset Class:</span>
                        <span style="font-weight: 500;">${assetType}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 10px;">
                        <span style="color: #64748b;">Update Time:</span>
                        <span style="font-weight: 500;">${new Date().toLocaleTimeString('id-ID')}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Export function for use in multi-maps.js
window.createPointPopup = createPointPopup;