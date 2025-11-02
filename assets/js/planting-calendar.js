// Planting Calendar Data - Rawa Sebakung
const PlantingCalendarData = {
    // Data Hidrologi dan Iklim
    hydrology: {
        rainfall: { // Hujan (mm)
            Oct: 165.38, Nov: 226.08, Dec: 236.86, Jan: 223.82, 
            Feb: 193.84, Mar: 189.39, Apr: 187.36, May: 181.84, 
            Jun: 178.88, Jul: 141.13, Aug: 127.17, Sep: 126.91
        },
        rainfallEffective: { // Hujan Efektif (%)
            all: 90
        },
        rainfallEffectiveMm: { // Hujan Efektif (mm)
            Oct: 148.84, Nov: 203.47, Dec: 213.17, Jan: 201.44, 
            Feb: 174.45, Mar: 170.45, Apr: 168.62, May: 181.84, 
            Jun: 178.88, Jul: 141.13, Aug: 127.17, Sep: 126.91
        },
        evapotranspiration: { // Evapotranspirasi (mm)
            Oct: 106.87, Nov: 94.28, Dec: 97.57, Jan: 102.61, 
            Feb: 90.36, Mar: 96.80, Apr: 84.24, May: 78.20, 
            Jun: 76.80, Jul: 81.73, Aug: 91.75, Sep: 101.55,
            total: 894.35
        }
    },

    // Pola Tanam
    plantingPattern: [
        {
            name: "Padi Unggul MT-1",
            startMonth: "Nov",
            endMonth: "Feb",
            phases: {
                landPreparation: { percent: 50, months: ["Nov"] },
                planting: { kc: 1.15, etc: 3.13, lp: 25, perkolasi: 45, months: ["Nov"] },
                vegetative: { kc: 1.35, etc: 2.86, lp: null, perkolasi: 90, months: ["Dec", "Jan"] },
                reproductive: { kc: 1.25, etc: 3.01, lp: null, perkolasi: 45, months: ["Feb"] },
                landUse: { percent: [50, 100, 100, 50] }
            }
        },
        {
            name: "Padi Unggul MT-2",
            startMonth: "Mar",
            endMonth: "Jul",
            phases: {
                landPreparation: { percent: 50, months: ["Mar"] },
                planting: { kc: 1.15, etc: 3.12, lp: 25, perkolasi: 45, months: ["Mar"] },
                vegetative: { kc: 1.35, etc: 3.12, lp: null, perkolasi: 90, months: ["Apr", "May"] },
                reproductive: { kc: 1.25, etc: 2.84, lp: null, perkolasi: 45, months: ["Jun", "Jul"] },
                landUse: { percent: [50, 100, 100, 50] }
            }
        }
    ],

    // Kebutuhan Air Tanaman (CWR) - mm
    cropWaterRequirement: {
        Oct: 192.90, Nov: 217.28, Dec: 221.72, Jan: 173.26, 
        Feb: 70.00, Mar: 156.32, Apr: 203.72, May: 195.58, 
        Jun: 141.00, Jul: 0.00, Aug: 0.00, Sep: 70.00
    },

    // Penguapan Tanah (mm)
    soilEvaporation: {
        Oct: 53.43, Nov: 0.00, Dec: 0.00, Jan: 51.30, 
        Feb: 90.36, Mar: 24.20, Apr: 0.00, May: 0.00, 
        Jun: 38.40, Jul: 81.73, Aug: 91.75, Sep: 101.55
    },

    // Kebutuhan Air Total (mm)
    totalWaterRequirement: {
        Oct: 246.33, Nov: 217.28, Dec: 221.72, Jan: 224.56, 
        Feb: 160.36, Mar: 180.51, Apr: 203.72, May: 195.58, 
        Jun: 179.41, Jul: 81.73, Aug: 91.75, Sep: 171.55
    },

    // Selisih (mm)
    deficit: {
        Oct: -97.49, Nov: -13.81, Dec: -8.55, Jan: -23.13, 
        Feb: 14.09, Mar: -10.07, Apr: -35.10, May: -13.74, 
        Jun: -0.52, Jul: 59.40, Aug: 35.41, Sep: -44.64
    },

    // Kebutuhan Irigasi (IRR) - mm
    irrigationRequirement: {
        Oct: 97.49, Nov: 13.81, Dec: 8.55, Jan: 23.13, 
        Feb: 0.00, Mar: 10.07, Apr: 35.10, May: 13.74, 
        Jun: 0.52, Jul: 59.40, Aug: 35.41, Sep: 44.64,
        total: 694.72
    },

    // Kebutuhan Irigasi (l/ha/s)
    irrigationLiters: {
        Oct: 0.532, Nov: 0.400, Dec: 0.368, Jan: 0.254, 
        Feb: 0.000, Mar: 0.206, Apr: 0.483, May: 0.387, 
        Jun: 0.176, Jul: 0.222, Aug: 0.132, Sep: 0.346,
        total: 2.63
    },

    // Drainase (DRR) - mm
    drainage: {
        Oct: 45, Nov: 90, Dec: 90, Jan: 45, 
        Feb: 0, Mar: 45, Apr: 90, May: 90, 
        Jun: 45, Jul: 0, Aug: 0, Sep: 45
    }
};

// Fungsi untuk render kalender tanam
function renderPlantingCalendar() {
    const months = ['Okt', 'Nov', 'Des', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agust', 'Sep'];
    const monthKeys = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
    
    let html = `
        <style>
            .planting-calendar-table {
                width: 100%;
                overflow-x: auto;
                background: white;
                border-radius: 2px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }
            
            .planting-calendar-table table {
                width: 100%;
                border-collapse: collapse;
                font-size: 0.75rem;
                min-width: 1200px;
            }
            
            .planting-calendar-table th,
            .planting-calendar-table td {
                border: 1px solid #e5e7eb;
                padding: 0.4rem 0.5rem;
                text-align: center;
            }
            
            .planting-calendar-table th {
                background: #1e3a8a;
                color: white;
                font-weight: 600;
                position: sticky;
                top: 0;
                z-index: 10;
            }
            
            .planting-calendar-table .row-header {
                background: #f3f4f6;
                font-weight: 600;
                text-align: left;
                color: #1e3a8a;
                white-space: nowrap;
            }
            
            .planting-calendar-table .sub-header {
                background: #f9fafb;
                font-weight: 500;
                text-align: left;
                padding-left: 1rem;
                font-size: 0.7rem;
            }
            
            .planting-calendar-table .unit-col {
                background: #f9fafb;
                font-weight: 500;
                font-size: 0.7rem;
            }
            
            .planting-calendar-table .symbol-col {
                background: #f9fafb;
                font-weight: 600;
                color: #6b7280;
            }
            
            .planting-calendar-table .value-cell {
                background: white;
                font-family: 'Courier New', monospace;
            }
            
            .planting-calendar-table .total-cell {
                background: #fef3c7;
                font-weight: 700;
                color: #92400e;
            }
            
            .planting-calendar-table .deficit-positive {
                background: #dcfce7;
                color: #166534;
            }
            
            .planting-calendar-table .deficit-negative {
                background: #fee2e2;
                color: #991b1b;
            }
            
            .planting-calendar-table .pattern-cell {
                background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
                color: white;
                font-weight: 600;
                position: relative;
            }
            
            .planting-calendar-table .pattern-cell::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: repeating-linear-gradient(
                    45deg,
                    transparent,
                    transparent 10px,
                    rgba(255,255,255,0.1) 10px,
                    rgba(255,255,255,0.1) 20px
                );
            }
            
            .planting-calendar-table .pattern-cell-diagonal-start {
                background: linear-gradient(135deg, #f3f4f6 0%, #f3f4f6 50%, #22c55e 50%, #16a34a 100%);
                color: #1e3a8a;
                font-weight: 600;
                position: relative;
            }
            
            .planting-calendar-table .pattern-cell-diagonal-start::before {
                content: '';
                position: absolute;
                top: 0;
                left: 50%;
                right: 0;
                bottom: 0;
                background: repeating-linear-gradient(
                    45deg,
                    transparent,
                    transparent 10px,
                    rgba(255,255,255,0.1) 10px,
                    rgba(255,255,255,0.1) 20px
                );
            }
            
            .planting-calendar-table .pattern-cell-diagonal-end {
                background: linear-gradient(135deg, #22c55e 0%, #16a34a 50%, #f3f4f6 50%, #f3f4f6 100%);
                color: #1e3a8a;
                font-weight: 600;
                position: relative;
            }
            
            .planting-calendar-table .pattern-cell-diagonal-end::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 50%;
                bottom: 0;
                background: repeating-linear-gradient(
                    45deg,
                    transparent,
                    transparent 10px,
                    rgba(255,255,255,0.1) 10px,
                    rgba(255,255,255,0.1) 20px
                );
            }
            
            .section-divider {
                background: #1e3a8a !important;
                height: 2px;
            }
        </style>
        
        <div class="planting-calendar-table">
            <table>
                <thead>
                    <tr>
                        <th colspan="3"></th>
                        ${months.map(m => `<th>${m}</th>`).join('')}
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    <!-- HUJAN -->
                    <tr>
                        <td class="row-header">Hujan</td>
                        <td class="symbol-col">R</td>
                        <td class="unit-col">mm</td>
                        ${monthKeys.map(m => `<td class="value-cell">${PlantingCalendarData.hydrology.rainfall[m].toFixed(2)}</td>`).join('')}
                        <td class="total-cell"></td>
                    </tr>
                    <tr>
                        <td class="sub-header">Hujan Efektif</td>
                        <td class="symbol-col"></td>
                        <td class="unit-col">%</td>
                        ${monthKeys.map(() => `<td class="value-cell">90</td>`).join('')}
                        <td class="total-cell"></td>
                    </tr>
                    <tr>
                        <td class="sub-header">Hujan Efektif</td>
                        <td class="symbol-col">A</td>
                        <td class="unit-col">mm</td>
                        ${monthKeys.map(m => `<td class="value-cell">${PlantingCalendarData.hydrology.rainfallEffectiveMm[m].toFixed(2)}</td>`).join('')}
                        <td class="total-cell">${Object.values(PlantingCalendarData.hydrology.rainfallEffectiveMm).reduce((a,b) => a+b, 0).toFixed(2)}</td>
                    </tr>
                    <tr>
                        <td class="row-header">Evapotranspirasi</td>
                        <td class="symbol-col"></td>
                        <td class="unit-col">mm</td>
                        ${monthKeys.map(m => `<td class="value-cell">${PlantingCalendarData.hydrology.evapotranspiration[m].toFixed(2)}</td>`).join('')}
                        <td class="total-cell">${PlantingCalendarData.hydrology.evapotranspiration.total.toFixed(2)}</td>
                    </tr>
                    
                    <!-- POLA TANAM -->
                    <tr><td colspan="15" class="section-divider"></td></tr>
                    <tr>
                        <td class="row-header" rowspan="8">Pola Tanam</td>
                        <td colspan="2" class="pattern-cell">Padi Unggul</td>
                        <td></td>
                        <td class="pattern-cell-diagonal-start">Nov</td>
                        <td class="pattern-cell">Des</td>
                        <td class="pattern-cell">Jan</td>
                        <td class="pattern-cell-diagonal-end">Feb</td>
                        <td></td>
                        <td class="pattern-cell-diagonal-start">Apr</td>
                        <td class="pattern-cell">Mei</td>
                        <td class="pattern-cell">Jun</td>
                        <td class="pattern-cell-diagonal-end">Jul</td>
                        <td></td>
                    </tr>
                    
                    <!-- MT-1 Data -->
                    <tr>
                        <td class="sub-header">Penggunaan Lahan</td>
                        <td class="symbol-col"></td>
                        <td class="unit-col">%</td>
                        <td></td>
                        <td class="value-cell">50</td>
                        <td class="value-cell">100</td>
                        <td class="value-cell">100</td>
                        <td class="value-cell">50</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td class="sub-header">Koef. Tanaman</td>
                        <td class="symbol-col">Kc</td>
                        <td class="unit-col"></td>
                        <td></td>
                        <td class="value-cell">1.15</td>
                        <td class="value-cell">1.35</td>
                        <td class="value-cell">1.35</td>
                        <td class="value-cell">1.25</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td class="sub-header">Penguapan Tanaman</td>
                        <td class="symbol-col">Etc</td>
                        <td class="unit-col">mm</td>
                        <td></td>
                        <td class="value-cell">3.13</td>
                        <td class="value-cell">2.86</td>
                        <td class="value-cell">2.86</td>
                        <td class="value-cell">3.01</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td class="sub-header">Pengolahan Tanah</td>
                        <td class="symbol-col">LP</td>
                        <td class="unit-col">mm</td>
                        <td class="value-cell">25</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td class="value-cell">25</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td class="sub-header">Perkolasi/Pencucian</td>
                        <td class="symbol-col">L</td>
                        <td class="unit-col">mm</td>
                        <td class="value-cell">45</td>
                        <td class="value-cell">45</td>
                        <td class="value-cell">90</td>
                        <td class="value-cell">90</td>
                        <td class="value-cell">45</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    
                    <!-- MT-2 Data -->
                    <tr>
                        <td class="sub-header">Penggunaan Lahan</td>
                        <td class="symbol-col"></td>
                        <td class="unit-col">%</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td class="value-cell">50</td>
                        <td class="value-cell">100</td>
                        <td class="value-cell">100</td>
                        <td class="value-cell">100</td>
                        <td class="value-cell">50</td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td class="sub-header">Koef. Tanaman</td>
                        <td class="symbol-col">Kc</td>
                        <td class="unit-col"></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td class="value-cell">1.15</td>
                        <td class="value-cell">1.35</td>
                        <td class="value-cell">1.35</td>
                        <td class="value-cell">1.35</td>
                        <td class="value-cell">1.25</td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td class="sub-header">Penguapan Tanaman</td>
                        <td class="symbol-col">Etc</td>
                        <td class="unit-col">mm</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td class="value-cell">3.12</td>
                        <td class="value-cell">3.12</td>
                        <td class="value-cell">3.12</td>
                        <td class="value-cell">2.80</td>
                        <td class="value-cell">2.84</td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td class="sub-header">Pengolahan Tanah</td>
                        <td class="symbol-col">LP</td>
                        <td class="unit-col">mm</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td class="value-cell">25</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td class="sub-header">Perkolasi/Pencucian</td>
                        <td class="symbol-col">L</td>
                        <td class="unit-col">mm</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td class="value-cell">45</td>
                        <td class="value-cell">90</td>
                        <td class="value-cell">90</td>
                        <td class="value-cell">90</td>
                        <td class="value-cell">45</td>
                        <td></td>
                        <td></td>
                    </tr>
                    
                    <!-- KEBUTUHAN AIR -->
                    <tr><td colspan="15" class="section-divider"></td></tr>
                    <tr>
                        <td class="row-header">Keb. Air Tanaman</td>
                        <td class="symbol-col">CWR</td>
                        <td class="unit-col">mm</td>
                        ${monthKeys.map(m => `<td class="value-cell">${PlantingCalendarData.cropWaterRequirement[m].toFixed(2)}</td>`).join('')}
                        <td class="total-cell"></td>
                    </tr>
                    <tr>
                        <td class="row-header">Penguapan Tanah</td>
                        <td class="symbol-col"></td>
                        <td class="unit-col">mm</td>
                        ${monthKeys.map(m => `<td class="value-cell">${PlantingCalendarData.soilEvaporation[m].toFixed(2)}</td>`).join('')}
                        <td class="total-cell"></td>
                    </tr>
                    <tr>
                        <td class="row-header">Keb. Air Total</td>
                        <td class="symbol-col"></td>
                        <td class="unit-col">mm</td>
                        ${monthKeys.map(m => `<td class="value-cell">${PlantingCalendarData.totalWaterRequirement[m].toFixed(2)}</td>`).join('')}
                        <td class="total-cell"></td>
                    </tr>
                    <tr>
                        <td class="row-header">Selisih</td>
                        <td class="symbol-col"></td>
                        <td class="unit-col">mm</td>
                        ${monthKeys.map(m => {
                            const val = PlantingCalendarData.deficit[m];
                            const cellClass = val >= 0 ? 'deficit-positive' : 'deficit-negative';
                            return `<td class="${cellClass}">${val.toFixed(2)}</td>`;
                        }).join('')}
                        <td class="total-cell"></td>
                    </tr>
                    
                    <!-- IRIGASI & DRAINASE -->
                    <tr><td colspan="15" class="section-divider"></td></tr>
                    <tr>
                        <td class="row-header">Keb. Irigasi</td>
                        <td class="symbol-col">IRR</td>
                        <td class="unit-col">mm</td>
                        ${monthKeys.map(m => `<td class="value-cell">${PlantingCalendarData.irrigationRequirement[m].toFixed(2)}</td>`).join('')}
                        <td class="total-cell">${PlantingCalendarData.irrigationRequirement.total.toFixed(2)}</td>
                    </tr>
                    <tr>
                        <td class="row-header">Kebutuhan Irigasi</td>
                        <td class="symbol-col">IRR</td>
                        <td class="unit-col">l/b/ha</td>
                        ${monthKeys.map(m => `<td class="value-cell">${PlantingCalendarData.irrigationLiters[m].toFixed(3)}</td>`).join('')}
                        <td class="total-cell">${PlantingCalendarData.irrigationLiters.total.toFixed(2)}</td>
                    </tr>
                    <tr>
                        <td class="row-header">Kebutuhan Irigasi</td>
                        <td class="symbol-col">IRR</td>
                        <td class="unit-col">l/s/ha</td>
                        ${monthKeys.map(m => `<td class="value-cell">${(PlantingCalendarData.irrigationLiters[m] * 1000).toFixed(3)}</td>`).join('')}
                        <td class="total-cell">${(PlantingCalendarData.irrigationLiters.total * 1000).toFixed(2)}</td>
                    </tr>
                    <tr>
                        <td class="row-header">Keb. Drainase</td>
                        <td class="symbol-col">DRR</td>
                        <td class="unit-col">mm</td>
                        ${monthKeys.map(m => `<td class="value-cell">${PlantingCalendarData.drainage[m]}</td>`).join('')}
                        <td class="total-cell"></td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
    
    return html;
}
