// Agriculture Page Content & Management  
const AgriculturePageContent = {
    getHTML: () => {
        return `
        <!-- Agriculture Overview Cards -->
        <section class="agriculture-overview">
            <div class="overview-grid">
                <div class="overview-card primary">
                    <div class="card-icon">
                        <i class="fas fa-leaf"></i>
                    </div>
                    <div class="card-content">
                        <h3>Total Area Tanam</h3>
                        <div class="metric-value">25,840 <span class="unit">Ha</span></div>
                        <div class="metric-breakdown">
                            <div class="breakdown-item">
                                <span>Padi: 22,156 Ha</span>
                            </div>
                            <div class="breakdown-item">
                                <span>Palawija: 3,684 Ha</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="overview-card success">
                    <div class="card-icon">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <div class="card-content">
                        <h3>NDVI Rata-rata</h3>
                        <div class="metric-value">0.78 <span class="unit">Index</span></div>
                        <div class="metric-breakdown">
                            <div class="breakdown-item">
                                <span>Tinggi (>0.7): 18,230 Ha</span>
                            </div>
                            <div class="breakdown-item">
                                <span>Sedang (0.3-0.7): 7,610 Ha</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="overview-card warning">
                    <div class="card-icon">
                        <i class="fas fa-tint"></i>
                    </div>
                    <div class="card-content">
                        <h3>Kebutuhan Air</h3>
                        <div class="metric-value">127.5 <span class="unit">m³/det</span></div>
                        <div class="metric-breakdown">
                            <div class="breakdown-item">
                                <span>Tersedia: 98.2 m³/det</span>
                            </div>
                            <div class="breakdown-item">
                                <span>Defisit: 29.3 m³/det</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="overview-card info">
                    <div class="card-icon">
                        <i class="fas fa-calendar-check"></i>
                    </div>
                    <div class="card-content">
                        <h3>Estimasi Panen</h3>
                        <div class="metric-value">158,420 <span class="unit">Ton</span></div>
                        <div class="metric-breakdown">
                            <div class="breakdown-item">
                                <span>Padi: 142,380 Ton</span>
                            </div>
                            <div class="breakdown-item">
                                <span>Palawija: 16,040 Ton</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- NDVI Monitoring -->
        <section class="dashboard-card">
            <div class="card-header">
                <h2><i class="fas fa-seedling"></i> Fase Tumbuh dan Keberadaan Air</h2>
                <div class="card-actions">
                    <select id="ndviTimePeriod" class="filter-select">
                        <option value="7">7 Hari Terakhir</option>
                        <option value="30">30 Hari Terakhir</option>
                        <option value="90">3 Bulan Terakhir</option>
                    </select>
                    <button class="btn-icon" onclick="window.agricultureManager.refreshNDVI()">
                        <i class="fas fa-sync-alt"></i>
                    </button>
                </div>
            </div>
            <div class="card-content">
                <!-- NDVI Main Grid: Map | Trend Chart | Weather Impact -->
                <div class="ndvi-main-grid">
                    <!-- Column 1: Map -->
                    <div class="ndvi-left-section">
                        <div id="ndviMap" class="ndvi-map">
                            <!-- NDVI Map will be rendered here -->
                        </div>

                    </div>
                    
                    <!-- Column 2: Trend Chart -->
                    <div class="ndvi-center-section">
                        <div class="ndvi-trend-chart">
                            <h3><i class="fas fa-chart-line"></i> Trend Indeks Fase Tumbuh</h3>
                            <div class="ndvi-trend-chart-container">
                                <canvas id="ndviTrendChart"></canvas>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Column 3: Weather Impact -->
                    <div class="ndvi-right-section">
                        <div class="weather-impact-section">
                            <h3><i class="fas fa-cloud-rain"></i> Analisis Dampak Cuaca</h3>
                            <div class="weather-impact-content">
                                <div class="impact-chart-small">
                                    <canvas id="weatherImpactChart" width="400" height="150"></canvas>
                                </div>
                                <div class="impact-summary">
                                    <div class="impact-item positive">
                                        <div class="impact-icon">
                                            <i class="fas fa-sun"></i>
                                        </div>
                                        <div class="impact-content">
                                            <h4>Cuaca Optimal</h4>
                                            <p>5 hari cerah mendukung pertumbuhan</p>
                                            <div class="impact-value">+8.2% NDVI</div>
                                        </div>
                                    </div>
                                    <div class="impact-item negative">
                                        <div class="impact-icon">
                                            <i class="fas fa-cloud-showers-heavy"></i>
                                        </div>
                                        <div class="impact-content">
                                            <h4>Hujan Lebat</h4>
                                            <p>2 hari hujan intensif zona barat</p>
                                            <div class="impact-value">-2.1% terdampak</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Production Data Table -->
                <div style="margin-top: 2rem; border-top: 1px solid #e5e7eb; padding-top: 1.5rem;">
                    <div class="card-header" style="padding: 0 0 1rem 0;">
                        <h2 style="font-size: 1.1rem;"><i class="fas fa-table"></i> Data Produktivitas per Zona</h2>
                        <div class="card-actions">
                            <div class="table-controls">
                                <select id="filterCropType" class="filter-select">
                                    <option value="">Semua Komoditas</option>
                                    <option value="padi">Padi</option>
                                    <option value="jagung">Jagung</option>
                                    <option value="kedelai">Kedelai</option>
                                    <option value="kacang-tanah">Kacang Tanah</option>
                                </select>
                                <select id="filterSeason" class="filter-select">
                                    <option value="mt2-2025">MT II 2025</option>
                                    <option value="mt1-2025">MT I 2025</option>
                                    <option value="mk-2024">MK 2024</option>
                                </select>
                                <button class="btn-icon" onclick="window.agricultureManager.exportProductionData()">
                                    <i class="fas fa-download"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                    <div class="table-container">
                        <table id="productionTable" class="data-table">
                            <thead>
                                <tr>
                                    <th>Zona</th>
                                    <th>Luas (ha)</th>
                                    <th>NDVI Rata-rata</th>
                                    <th>Jenis Tanaman</th>
                                    <th>Fase Tumbuh</th>
                                    <th>Prediksi Kebutuhan Air</th>
                                    <th>Prediksi Yield (ton/ha)</th>
                                    <th>Prediksi Profit (jt/ha)</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody id="productionTableBody">
                                <!-- Table rows will be populated by JavaScript -->
                            </tbody>
                        </table>
                    </div>
                    <div class="table-pagination">
                        <div class="pagination-info">
                            <span>Menampilkan <span id="prodShowingStart">1</span>-<span id="prodShowingEnd">10</span> dari <span id="prodTotalRows">56</span> zona</span>
                        </div>
                        <div class="pagination-controls">
                            <button id="prodPrevPage" class="btn-pagination" onclick="window.agricultureManager.previousPage()">
                                <i class="fas fa-chevron-left"></i>
                            </button>
                            <span id="prodCurrentPage">1</span> / <span id="prodTotalPages">6</span>
                            <button id="prodNextPage" class="btn-pagination" onclick="window.agricultureManager.nextPage()">
                                <i class="fas fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        `;
    },
    
    init: () => {
        // Initialize Agriculture Manager after DOM is ready
        if (typeof AgricultureManager !== 'undefined') {
            window.agricultureManager = new AgricultureManager();
        }
    }
};

// Agriculture Manager Class
class AgricultureManager {
    constructor() {
        this.currentPage = 1;
        this.itemsPerPage = 10;
        this.productionData = [];
        this.filteredData = [];
        this.charts = {};
        this.ndviLayers = [];
        this.init();
    }

    init() {
        this.loadProductionData();
        this.populateAgricultureAlerts();
        this.populateHarvestTimeline();
        this.populateRecommendations();
        this.setupEventListeners();
        this.renderTable();
        this.initializeCharts();
        this.initializeNDVIMap();
    }

    loadProductionData() {
        // Sample production data based on the reference
        this.productionData = [
            {
                zone: 'Sebakung Jaya A1',
                crop: 'padi',
                area: 2504.8,
                ndvi: 0.82,
                growthStage: 'reproduktif',
                productivity: 6.8,
                estimatedProduction: 17032.6,
                waterNeed: 1.25,
                status: 'optimal'
            },
            {
                zone: 'Sebakung Jaya A2', 
                crop: 'padi',
                area: 1297.5,
                ndvi: 0.79,
                growthStage: 'vegetatif',
                productivity: 6.5,
                estimatedProduction: 8433.8,
                waterNeed: 1.45,
                status: 'baik'
            },
            {
                zone: 'Sebakung Jaya A3',
                crop: 'padi',
                area: 1856.3,
                ndvi: 0.85,
                growthStage: 'pemasakan',
                productivity: 7.1,
                estimatedProduction: 13179.7,
                waterNeed: 0.90,
                status: 'optimal'
            },
            {
                zone: 'Sebakung Jaya A4',
                crop: 'padi',
                area: 1642.0,
                ndvi: 0.77,
                growthStage: 'reproduktif',
                productivity: 6.4,
                estimatedProduction: 10508.8,
                waterNeed: 1.30,
                status: 'baik'
            },
            {
                zone: 'Rawa Mulia B1',
                crop: 'padi',
                area: 1818.2,
                ndvi: 0.76,
                growthStage: 'pemasakan',
                productivity: 6.2,
                estimatedProduction: 11272.8,
                waterNeed: 0.95,
                status: 'perlu-perhatian'
            },
            {
                zone: 'Rawa Mulia B2',
                crop: 'padi',
                area: 2235.6,
                ndvi: 0.80,
                growthStage: 'reproduktif',
                productivity: 6.7,
                estimatedProduction: 14978.5,
                waterNeed: 1.28,
                status: 'baik'
            },
            {
                zone: 'Rawa Mulia B3',
                crop: 'jagung',
                area: 945.2,
                ndvi: 0.73,
                growthStage: 'vegetatif',
                productivity: 5.2,
                estimatedProduction: 4915.0,
                waterNeed: 0.88,
                status: 'baik'
            },
            {
                zone: 'Sri Raharja C1',
                crop: 'jagung',
                area: 801.1,
                ndvi: 0.71,
                growthStage: 'vegetatif',
                productivity: 4.8,
                estimatedProduction: 3845.3,
                waterNeed: 0.85,
                status: 'baik'
            },
            {
                zone: 'Sri Raharja C2',
                crop: 'padi',
                area: 1523.8,
                ndvi: 0.78,
                growthStage: 'reproduktif',
                productivity: 6.5,
                estimatedProduction: 9904.7,
                waterNeed: 1.32,
                status: 'baik'
            },
            {
                zone: 'Sri Raharja C3',
                crop: 'kedelai',
                area: 612.5,
                ndvi: 0.69,
                growthStage: 'pemasakan',
                productivity: 2.8,
                estimatedProduction: 1715.0,
                waterNeed: 0.65,
                status: 'perlu-perhatian'
            },
            {
                zone: 'Petiku D1',
                crop: 'padi',
                area: 1934.7,
                ndvi: 0.65,
                growthStage: 'vegetatif',
                productivity: 5.8,
                estimatedProduction: 11221.3,
                waterNeed: 1.50,
                status: 'perlu-perhatian'
            },
            {
                zone: 'Petiku D2',
                crop: 'padi',
                area: 1456.9,
                ndvi: 0.74,
                growthStage: 'reproduktif',
                productivity: 6.3,
                estimatedProduction: 9178.5,
                waterNeed: 1.35,
                status: 'baik'
            },
            {
                zone: 'Petiku D3',
                crop: 'jagung',
                area: 738.4,
                ndvi: 0.70,
                growthStage: 'vegetatif',
                productivity: 4.9,
                estimatedProduction: 3618.2,
                waterNeed: 0.82,
                status: 'baik'
            },
            {
                zone: 'Sumber Sari E1',
                crop: 'padi',
                area: 2187.3,
                ndvi: 0.83,
                growthStage: 'reproduktif',
                productivity: 6.9,
                estimatedProduction: 15092.4,
                waterNeed: 1.26,
                status: 'optimal'
            },
            {
                zone: 'Sumber Sari E2',
                crop: 'padi',
                area: 1675.8,
                ndvi: 0.81,
                growthStage: 'pemasakan',
                productivity: 6.8,
                estimatedProduction: 11395.4,
                waterNeed: 0.92,
                status: 'optimal'
            },
            {
                zone: 'Sumber Sari E3',
                crop: 'kacang-tanah',
                area: 524.6,
                ndvi: 0.68,
                growthStage: 'pemasakan',
                productivity: 2.5,
                estimatedProduction: 1311.5,
                waterNeed: 0.60,
                status: 'perlu-perhatian'
            },
            {
                zone: 'Maruat F1',
                crop: 'padi',
                area: 2012.4,
                ndvi: 0.84,
                growthStage: 'reproduktif',
                productivity: 7.0,
                estimatedProduction: 14086.8,
                waterNeed: 1.24,
                status: 'optimal'
            },
            {
                zone: 'Maruat F2',
                crop: 'padi',
                area: 1789.5,
                ndvi: 0.75,
                growthStage: 'vegetatif',
                productivity: 6.4,
                estimatedProduction: 11452.8,
                waterNeed: 1.42,
                status: 'baik'
            },
            {
                zone: 'Maruat F3',
                crop: 'jagung',
                area: 867.3,
                ndvi: 0.72,
                growthStage: 'reproduktif',
                productivity: 5.0,
                estimatedProduction: 4336.5,
                waterNeed: 0.90,
                status: 'baik'
            },
            {
                zone: 'Tanjung Harapan G1',
                crop: 'padi',
                area: 1543.2,
                ndvi: 0.80,
                growthStage: 'pemasakan',
                productivity: 6.7,
                estimatedProduction: 10339.4,
                waterNeed: 0.88,
                status: 'baik'
            },
            {
                zone: 'Tanjung Harapan G2',
                crop: 'padi',
                area: 1298.7,
                ndvi: 0.78,
                growthStage: 'reproduktif',
                productivity: 6.6,
                estimatedProduction: 8571.4,
                waterNeed: 1.29,
                status: 'baik'
            },
            {
                zone: 'Tanjung Harapan G3',
                crop: 'kedelai',
                area: 456.8,
                ndvi: 0.70,
                growthStage: 'vegetatif',
                productivity: 2.9,
                estimatedProduction: 1324.7,
                waterNeed: 0.68,
                status: 'baik'
            },
            {
                zone: 'Sebakung Barat H1',
                crop: 'padi',
                area: 1876.4,
                ndvi: 0.81,
                growthStage: 'reproduktif',
                productivity: 6.8,
                estimatedProduction: 12759.5,
                waterNeed: 1.27,
                status: 'optimal'
            },
            {
                zone: 'Sebakung Barat H2',
                crop: 'padi',
                area: 1432.9,
                ndvi: 0.76,
                growthStage: 'vegetatif',
                productivity: 6.3,
                estimatedProduction: 9027.3,
                waterNeed: 1.44,
                status: 'baik'
            },
            {
                zone: 'Sebakung Barat H3',
                crop: 'jagung',
                area: 693.5,
                ndvi: 0.74,
                growthStage: 'reproduktif',
                productivity: 5.1,
                estimatedProduction: 3536.9,
                waterNeed: 0.87,
                status: 'baik'
            },
            {
                zone: 'Tanjung Palas I1',
                crop: 'padi',
                area: 2134.6,
                ndvi: 0.79,
                growthStage: 'pemasakan',
                productivity: 6.6,
                estimatedProduction: 14088.4,
                waterNeed: 0.93,
                status: 'baik'
            },
            {
                zone: 'Tanjung Palas I2',
                crop: 'padi',
                area: 1567.3,
                ndvi: 0.77,
                growthStage: 'reproduktif',
                productivity: 6.5,
                estimatedProduction: 10187.5,
                waterNeed: 1.31,
                status: 'baik'
            },
            {
                zone: 'Tanjung Palas I3',
                crop: 'kacang-tanah',
                area: 512.8,
                ndvi: 0.67,
                growthStage: 'pemasakan',
                productivity: 2.4,
                estimatedProduction: 1230.7,
                waterNeed: 0.58,
                status: 'perlu-perhatian'
            }
        ];
        
        this.filteredData = [...this.productionData];
    }

    populateAgricultureAlerts() {
        const alertsList = document.getElementById('agricultureAlerts');
        if (!alertsList) return;

        const alerts = [
            {
                type: 'Hama Wereng',
                message: 'Terdeteksi serangan wereng di zona Petiku - area 245 Ha',
                time: '30 menit lalu',
                level: 'critical'
            },
            {
                type: 'Defisit Air',
                message: 'Kebutuhan air meningkat 23% - perlu optimasi jadwal irigasi',
                time: '2 jam lalu',
                level: 'warning'
            },
            {
                type: 'NDVI Menurun',
                message: 'Zona Maruat menunjukkan penurunan NDVI -0.12 dalam 7 hari',
                time: '5 jam lalu',
                level: 'warning'
            }
        ];

        alertsList.innerHTML = alerts.map(alert => `
            <div class="alert-item ${alert.level}">
                <div class="alert-icon">
                    <i class="fas ${this.getAlertIcon(alert.level)}"></i>
                </div>
                <div class="alert-content">
                    <h4>${alert.type}</h4>
                    <p>${alert.message}</p>
                    <span class="alert-time">${alert.time}</span>
                </div>
            </div>
        `).join('');
    }

    populateHarvestTimeline() {
        const timeline = document.getElementById('harvestTimeline');
        if (!timeline) return;

        const harvestSchedule = [
            {
                week: 'Minggu 1',
                date: '28 Okt - 3 Nov',
                area: 2840,
                zones: ['Sebakung Jaya A3', 'Rawa Mulia B2'],
                production: 18250
            },
            {
                week: 'Minggu 2',
                date: '4 Nov - 10 Nov',
                area: 1950,
                zones: ['Sri Raharja C2', 'Petiku D1'],
                production: 12480
            },
            {
                week: 'Minggu 3',
                date: '11 Nov - 17 Nov',
                area: 3200,
                zones: ['Sumber Sari E1', 'Maruat F1'],
                production: 20560
            },
            {
                week: 'Minggu 4',
                date: '18 Nov - 24 Nov',
                area: 1640,
                zones: ['Sebakung Jaya A4'],
                production: 10580
            }
        ];

        timeline.innerHTML = harvestSchedule.map(schedule => `
            <div class="harvest-item">
                <div class="harvest-header">
                    <h4>${schedule.week}</h4>
                    <span class="harvest-date">${schedule.date}</span>
                </div>
                <div class="harvest-details">
                    <div class="detail-row">
                        <span>Area: ${schedule.area.toLocaleString('id-ID')} Ha</span>
                    </div>
                    <div class="detail-row">
                        <span>Estimasi: ${schedule.production.toLocaleString('id-ID')} Ton</span>
                    </div>
                    <div class="zones">
                        ${schedule.zones.map(zone => `<span class="zone-tag">${zone}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');
    }

    populateRecommendations() {
        const recommendationList = document.getElementById('recommendationList');
        if (!recommendationList) return;

        const recommendations = [
            {
                type: 'Irigasi',
                title: 'Optimasi Jadwal Irigasi',
                description: 'Sesuaikan jadwal irigasi berdasarkan prediksi cuaca 5 hari ke depan',
                priority: 'high',
                impact: 'Hemat 15% penggunaan air'
            },
            {
                type: 'Pemupukan',
                title: 'Aplikasi Pupuk Tambahan',
                description: 'Zona dengan NDVI < 0.7 memerlukan pemupukan susulan',
                priority: 'medium',
                impact: 'Peningkatan produktivitas 8-12%'
            },
            {
                type: 'Pengendalian Hama',
                title: 'Program IPM Terpadu',
                description: 'Implementasi pengendalian hama terpadu di zona terdeteksi serangan',
                priority: 'urgent',
                impact: 'Mencegah penyebaran ke area lain'
            }
        ];

        recommendationList.innerHTML = recommendations.map(rec => `
            <div class="recommendation-item ${rec.priority}">
                <div class="recommendation-header">
                    <h4>${rec.title}</h4>
                    <span class="recommendation-type">${rec.type}</span>
                </div>
                <div class="recommendation-content">
                    <p>${rec.description}</p>
                    <div class="recommendation-impact">${rec.impact}</div>
                </div>
            </div>
        `).join('');
    }

    getAlertIcon(level) {
        const icons = {
            critical: 'fa-exclamation-triangle',
            warning: 'fa-exclamation',
            info: 'fa-info-circle'
        };
        return icons[level] || 'fa-bell';
    }

    renderTable() {
        const tbody = document.getElementById('productionTableBody');
        if (!tbody) return;

        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const pageData = this.filteredData.slice(startIndex, endIndex);

        tbody.innerHTML = pageData.map(item => {
            const profit = this.calculateProfit(item.crop, item.productivity);
            return `
            <tr>
                <td>${item.zone}</td>
                <td>${item.area.toLocaleString('id-ID', {maximumFractionDigits: 1})}</td>
                <td><span class="ndvi-value ${this.getNDVILevel(item.ndvi)}">${item.ndvi.toFixed(2)}</span></td>
                <td>${this.getCropText(item.crop)}</td>
                <td><span class="growth-stage ${item.growthStage}">${this.getGrowthStageText(item.growthStage)}</span></td>
                <td>${item.waterNeed.toFixed(2)} L/s/ha</td>
                <td>${item.productivity.toFixed(1)}</td>
                <td>${profit.toFixed(2)}</td>
                <td><span class="status-badge ${item.status}">${this.getStatusText(item.status)}</span></td>
            </tr>
            `;
        }).join('');

        this.updatePagination();
    }

    calculateProfit(crop, productivity) {
        // Harga jual per ton (dalam juta rupiah)
        const prices = {
            'padi': 5.5,        // Rp 5.5 juta/ton
            'jagung': 4.2,      // Rp 4.2 juta/ton
            'kedelai': 8.5,     // Rp 8.5 juta/ton
            'kacang-tanah': 12.0 // Rp 12.0 juta/ton
        };
        
        // Biaya produksi per ha (dalam juta rupiah)
        const costs = {
            'padi': 8.5,
            'jagung': 6.0,
            'kedelai': 5.5,
            'kacang-tanah': 7.0
        };
        
        const price = prices[crop] || 5.0;
        const cost = costs[crop] || 6.0;
        const revenue = productivity * price;
        const profit = revenue - cost;
        
        return profit;
    }

    getCropText(crop) {
        const cropMap = {
            'padi': 'Padi',
            'jagung': 'Jagung',
            'kedelai': 'Kedelai',
            'kacang-tanah': 'Kacang Tanah'
        };
        return cropMap[crop] || crop;
    }

    getNDVILevel(ndvi) {
        if (ndvi >= 0.7) return 'high';
        if (ndvi >= 0.3) return 'medium';
        return 'low';
    }

    getGrowthStageText(stage) {
        const stageMap = {
            'vegetatif': 'Vegetatif',
            'reproduktif': 'Reproduktif',
            'pemasakan': 'Pemasakan',
            'siap-panen': 'Siap Panen'
        };
        return stageMap[stage] || stage;
    }

    getStatusText(status) {
        const statusMap = {
            'optimal': 'Optimal',
            'baik': 'Baik',
            'perlu-perhatian': 'Perlu Perhatian',
            'kritis': 'Kritis'
        };
        return statusMap[status] || status;
    }

    setupEventListeners() {
        // Filter event listeners
        const filterCrop = document.getElementById('filterCropType');
        const filterSeason = document.getElementById('filterSeason');
        const ndviTimePeriod = document.getElementById('ndviTimePeriod');

        if (filterCrop) {
            filterCrop.addEventListener('change', () => this.applyFilters());
        }

        if (filterSeason) {
            filterSeason.addEventListener('change', () => this.applyFilters());
        }

        if (ndviTimePeriod) {
            ndviTimePeriod.addEventListener('change', () => this.updateNDVIPeriod());
        }
    }

    applyFilters() {
        const cropFilter = document.getElementById('filterCropType')?.value || '';
        const seasonFilter = document.getElementById('filterSeason')?.value || '';

        this.filteredData = this.productionData.filter(item => {
            const matchesCrop = !cropFilter || item.crop === cropFilter;
            return matchesCrop; // Season filter would need additional logic
        });

        this.currentPage = 1;
        this.renderTable();
    }

    updatePagination() {
        const totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage);
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = Math.min(startIndex + this.itemsPerPage, this.filteredData.length);

        const showingStart = document.getElementById('prodShowingStart');
        const showingEnd = document.getElementById('prodShowingEnd');
        const totalRows = document.getElementById('prodTotalRows');
        const currentPageEl = document.getElementById('prodCurrentPage');
        const totalPagesEl = document.getElementById('prodTotalPages');
        const prevBtn = document.getElementById('prodPrevPage');
        const nextBtn = document.getElementById('prodNextPage');

        if (showingStart) showingStart.textContent = startIndex + 1;
        if (showingEnd) showingEnd.textContent = endIndex;
        if (totalRows) totalRows.textContent = this.filteredData.length;
        if (currentPageEl) currentPageEl.textContent = this.currentPage;
        if (totalPagesEl) totalPagesEl.textContent = totalPages;

        if (prevBtn) prevBtn.disabled = this.currentPage === 1;
        if (nextBtn) nextBtn.disabled = this.currentPage === totalPages;
    }

    initializeCharts() {
        this.initWeatherImpactChart();
        this.initNDVITrendChart();
    }

    initializeNDVIMap() {
        const mapContainer = document.getElementById('ndviMap');
        if (!mapContainer) return;

        // Clear existing content
        mapContainer.innerHTML = '';

        // Initialize Leaflet map with same center/zoom as MultiMapManager
        const center = typeof MultiMapManager !== 'undefined' && MultiMapManager.center ? 
                      MultiMapManager.center : [3.3275, 117.3750];
        const zoom = typeof MultiMapManager !== 'undefined' && MultiMapManager.defaultZoom ? 
                    MultiMapManager.defaultZoom : 11;
        const map = L.map('ndviMap').setView(center, zoom);

        // Add tile layer (OpenStreetMap)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 18,
        }).addTo(map);

        // Load Rawa Sebakung boundary
        this.loadRawaSebakungBoundary(map);

        // Load actual Rawa Sebakung area data - same as index page
        const areaLayers = [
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

        // Load and render actual area polygons with NDVI data
        areaLayers.forEach((layerName, index) => {
            const data = window[`json_${layerName}`];
            if (data && data.features && Array.isArray(data.features)) {
                try {
                    // Simulate NDVI values (0-1 range) - same calculation as index page
                    const ndviValue = 0.2 + (Math.sin(index * 0.5) + 1) * 0.3; // 0.2 - 0.8 range
                    
                    // NDVI color mapping - same as MultiMapManager
                    let ndviColor = '#8b5cf6'; // Default purple
                    if (ndviValue > 0.7) {
                        ndviColor = '#16a34a'; // Healthy green
                    } else if (ndviValue > 0.5) {
                        ndviColor = '#65a30d'; // Light green  
                    } else if (ndviValue > 0.3) {
                        ndviColor = '#eab308'; // Yellow - stress
                    } else {
                        ndviColor = '#dc2626'; // Red - critical
                    }
                    
                    const healthStatus = ndviValue > 0.7 ? 'Sehat' : ndviValue > 0.5 ? 'Baik' : ndviValue > 0.3 ? 'Stress' : 'Kritis';
                    const waterStress = ndviValue > 0.6 ? 'Rendah' : ndviValue > 0.4 ? 'Sedang' : 'Tinggi';
                    const productivityIndex = (ndviValue * 120).toFixed(0);
                    
                    const geoJsonLayer = L.geoJson(data, {
                        // Filter to exclude Point geometries - only show land areas
                        filter: (feature) => {
                            return feature.geometry.type !== 'Point';
                        },
                        style: (feature) => {
                            return {
                                fillColor: ndviColor,
                                weight: 1,
                                opacity: 0.8,
                                color: '#374151',
                                fillOpacity: 0.75,
                                dashArray: ndviValue < 0.3 ? '3,3' : null // Dashed for critical areas
                            };
                        },
                        onEachFeature: (feature, layer) => {
                            const props = feature.properties;
                            const areaName = layerName.replace(/_\d+$/, '').replace(/([A-Z])/g, ' $1').trim();
                            const areaSize = props.luas_layan ? `${parseFloat(props.luas_layan).toFixed(2)} Ha` : 'N/A';
                            const areaType = index < 12 ? 'Zona Primer' : 
                                           index < 32 ? 'Kelompok Tani' : 'Area Perluasan';
                            
                            layer.bindPopup(`
                                <div style="font-family: 'Inter', sans-serif;">
                                    <h4 style="margin: 0 0 8px 0; color: #1e293b;">${areaName}</h4>
                                    <div style="font-size: 12px;">
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">NDVI:</span>
                                            <span style="font-weight: 500;">${ndviValue.toFixed(3)}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Status:</span>
                                            <span style="font-weight: 500; color: ${ndviColor};">${healthStatus}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Stress Air:</span>
                                            <span style="font-weight: 500;">${waterStress}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Tipe Area:</span>
                                            <span style="font-weight: 500;">${areaType}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Luas:</span>
                                            <span style="font-weight: 500;">${areaSize}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between;">
                                            <span style="color: #64748b;">Produktivitas:</span>
                                            <span style="font-weight: 500;">${productivityIndex}%</span>
                                        </div>
                                    </div>
                                </div>
                            `);
                            
                            // Add hover tooltip
                            layer.bindTooltip(areaName, {
                                permanent: false,
                                direction: 'center',
                                className: 'area-tooltip'
                            });
                        }
                    }).addTo(map);
                    
                    // Store layer reference for dynamic updates with proper reference
                    const layerData = {
                        layer: geoJsonLayer,
                        layerName: layerName,
                        index: index,
                        baseNDVI: ndviValue,
                        originalData: data
                    };
                    
                    this.ndviLayers.push(layerData);
                    
                    // Also store in global reference for backup access
                    if (!window.globalNDVILayers) {
                        window.globalNDVILayers = [];
                    }
                    window.globalNDVILayers.push(layerData);
                    
                    console.log(`✓ Added layer ${layerName} with NDVI ${ndviValue.toFixed(3)} (${this.ndviLayers.length} layers total, global: ${window.globalNDVILayers.length})`);
                    
                } catch (error) {
                    console.error(`Error loading area layer ${layerName}:`, error);
                }
            } else {
                console.warn(`Area layer ${layerName} not found or invalid`);
            }
        });

        // Store map instance for later use
        this.ndviMap = map;
        
        // Store area layers for dynamic updates - ensure it's initialized
        if (!this.ndviLayers) {
            this.ndviLayers = [];
        }
        console.log(`🔧 Initializing NDVI layers array, current length: ${this.ndviLayers.length}`);
        
        // Add floating NDVI navigation and legend if available
        if (typeof MultiMapManager !== 'undefined') {
            if (MultiMapManager.addFloatingNDVINav) {
                MultiMapManager.addFloatingNDVINav(map);
                console.log('🌱 Added floating NDVI navigation to agriculture page');
            }
            
            if (MultiMapManager.addNDVILegend) {
                MultiMapManager.addNDVILegend(map);
                console.log('📊 Added NDVI legend to agriculture page');
            }
        }
        
        // Store reference to agriculture manager for NDVI updates
        window.agricultureNDVIManager = this;
        
        // Add custom event listener for NDVI navigation clicks - wait longer for all layers to load
        setTimeout(() => {
            const ndviNavContainer = document.getElementById('ndvi-nav');
            if (ndviNavContainer) {
                console.log('🌱 Found NDVI navigation, adding custom event listeners');
                console.log(`🔍 Current layer count: ${this.ndviLayers ? this.ndviLayers.length : 'undefined'}`);
                
                // Add click listeners to all week buttons
                const weekButtons = ndviNavContainer.querySelectorAll('button[data-week]');
                const self = this; // Store reference to maintain context
                
                weekButtons.forEach(button => {
                    button.addEventListener('click', (e) => {
                        e.stopPropagation();
                        const selectedWeek = parseInt(button.dataset.week);
                        console.log(`🌱 Agriculture: Week ${selectedWeek} button clicked`);
                        console.log(`🔍 Context check - layers available: ${self.ndviLayers ? self.ndviLayers.length : 'undefined'}`);
                        
                        // Call our agriculture-specific update with proper context
                        self.updateAgricultureNDVI(selectedWeek, Array.from(weekButtons));
                    });
                });
                
                console.log(`✓ Added event listeners to ${weekButtons.length} week buttons`);
                
                // Add test function to window for debugging
                window.testAgricultureColors = () => self.testColorChange();
                window.agricultureLayerCount = () => {
                    console.log(`Local layers: ${self.ndviLayers ? self.ndviLayers.length : 'undefined'}`);
                    console.log(`Global layers: ${window.globalNDVILayers ? window.globalNDVILayers.length : 'undefined'}`);
                };
                window.debugAgricultureContext = () => {
                    console.log('Agriculture Debug Info:');
                    console.log('  this.ndviLayers:', self.ndviLayers);
                    console.log('  window.globalNDVILayers:', window.globalNDVILayers);
                    console.log('  Agriculture manager:', self);
                };
                console.log('🎨 Debug functions: window.testAgricultureColors(), window.agricultureLayerCount(), window.debugAgricultureContext()');
            }
        }, 2000); // Wait longer for all layers to load
    }

    getNDVILevelText(ndvi) {
        if (ndvi >= 0.7) return 'Sehat';
        if (ndvi >= 0.5) return 'Baik';
        if (ndvi >= 0.3) return 'Stress';
        return 'Kritis';
    }
    
    getNDVIStatus(ndvi) {
        if (ndvi >= 0.7) return '🌱 Pertumbuhan optimal';
        if (ndvi >= 0.5) return '🌿 Pertumbuhan baik';
        if (ndvi >= 0.3) return '⚠️ Perlu perhatian';
        return '🚨 Memerlukan tindakan';
    }
    
    updateAgricultureNDVI(selectedWeek, buttons) {
        console.log(`🌱 Agriculture: Updating NDVI data for week ${selectedWeek}`);
        
        // Use backup global reference if local layers are empty
        let layersToUpdate = this.ndviLayers;
        if (!layersToUpdate || layersToUpdate.length === 0) {
            console.log(`⚠️ Local layers empty, using global backup`);
            layersToUpdate = window.globalNDVILayers || [];
        }
        
        console.log(`📊 Available layers for update: ${layersToUpdate.length} (local: ${this.ndviLayers ? this.ndviLayers.length : 'undefined'}, global: ${window.globalNDVILayers ? window.globalNDVILayers.length : 'undefined'})`);
        
        // Update button states
        buttons.forEach(btn => {
            const week = parseInt(btn.dataset.week);
            const offset = parseInt(btn.dataset.offset);
            const isActive = week === selectedWeek;
            
            btn.classList.toggle('active', isActive);
            
            if (isActive) {
                // Active state - enhanced glow
                btn.style.transform = 'scale(1.15)';
                btn.style.boxShadow = '0 4px 20px rgba(22,163,74,0.5)';
                btn.style.opacity = '1';
                btn.style.zIndex = '10';
            } else {
                // Return to original state
                btn.style.transform = 'scale(1)';
                btn.style.zIndex = '1';
                
                if (offset === 0) {
                    // Current week
                    btn.style.background = 'linear-gradient(135deg, #16a34a, #15803d)';
                    btn.style.boxShadow = '0 2px 8px rgba(22,163,74,0.3)';
                    btn.style.opacity = '1';
                } else {
                    // Historical weeks
                    btn.style.background = 'linear-gradient(135deg, #6b7280, #4b5563)';
                    btn.style.boxShadow = '0 2px 8px rgba(107,114,128,0.2)';
                    btn.style.opacity = '0.8';
                }
            }
        });
        
        // Calculate seasonal factor for the selected week (more dramatic changes)
        const offset = parseInt(buttons[selectedWeek - 1].dataset.offset);
        
        // Create more varied seasonal progression
        let seasonalFactor;
        if (offset === 0) {
            seasonalFactor = 1.0; // Current week - optimal conditions
        } else if (offset >= -3) {
            seasonalFactor = 0.9 - (Math.abs(offset) * 0.1); // Recent weeks - slight decline
        } else if (offset >= -6) {
            seasonalFactor = 0.7 - (Math.abs(offset - 3) * 0.05); // Mid-range weeks - moderate decline
        } else {
            seasonalFactor = 0.4 - (Math.abs(offset - 6) * 0.03); // Older weeks - significant decline
        }
        
        // Update all NDVI layers with new values
        layersToUpdate.forEach((layerData, layerIndex) => {
            const { layer, layerName, index, baseNDVI } = layerData;
            
            // Create more diverse NDVI distribution
            const areaVariation = Math.sin((layerIndex + offset) * 0.7) * 0.15; // ±15% area-specific variation
            const weatherImpact = Math.cos(offset * Math.PI / 4) * 0.1; // Weather pattern impact
            
            // Calculate adjusted NDVI with more dramatic changes
            let adjustedNDVI = baseNDVI * seasonalFactor + areaVariation + weatherImpact;
            
            // Ensure realistic NDVI range
            adjustedNDVI = Math.max(0.15, Math.min(0.85, adjustedNDVI));
            
            // Add some areas with critical conditions for older weeks
            if (offset <= -8 && layerIndex % 7 === 0) {
                adjustedNDVI = Math.max(0.2, adjustedNDVI * 0.6); // Severe stress for some areas
            }
            
            // Add some areas with good conditions even in bad weeks
            if (offset <= -5 && layerIndex % 5 === 0) {
                adjustedNDVI = Math.min(0.8, adjustedNDVI * 1.3); // Some areas resilient
            }
            
            // Determine new color based on adjusted NDVI with more distinct colors
            let newColor, fillOpacity;
            if (adjustedNDVI >= 0.65) {
                newColor = '#16a34a'; // Dark green - Excellent health
                fillOpacity = 0.8;
            } else if (adjustedNDVI >= 0.5) {
                newColor = '#65a30d'; // Medium green - Good health
                fillOpacity = 0.75;
            } else if (adjustedNDVI >= 0.35) {
                newColor = '#eab308'; // Yellow - Moderate stress
                fillOpacity = 0.7;
            } else if (adjustedNDVI >= 0.25) {
                newColor = '#f97316'; // Orange - High stress
                fillOpacity = 0.65;
            } else {
                newColor = '#dc2626'; // Red - Critical condition
                fillOpacity = 0.6;
            }
            
            // Update layer styling with dynamic opacity and border
            try {
                const newStyle = {
                    fillColor: newColor,
                    weight: adjustedNDVI < 0.3 ? 2 : 1,
                    opacity: 0.9,
                    color: adjustedNDVI < 0.3 ? '#dc2626' : '#374151',
                    fillOpacity: fillOpacity,
                    dashArray: adjustedNDVI < 0.3 ? '3,3' : null
                };
                
                // Update style for each sublayer in the GeoJSON layer
                layer.eachLayer(function(sublayer) {
                    sublayer.setStyle(newStyle);
                });
                
                console.log(`  → Updated ${layerName}: NDVI ${adjustedNDVI.toFixed(3)} → ${newColor}`);
            } catch (error) {
                console.error(`Error updating layer ${layerName}:`, error);
            }
            
            // Update popup content with new values
            const healthStatus = adjustedNDVI > 0.7 ? 'Sehat' : adjustedNDVI > 0.5 ? 'Baik' : adjustedNDVI > 0.3 ? 'Stress' : 'Kritis';
            const waterStress = adjustedNDVI > 0.6 ? 'Rendah' : adjustedNDVI > 0.4 ? 'Sedang' : 'Tinggi';
            const productivityIndex = (adjustedNDVI * 120).toFixed(0);
            
            layer.eachLayer(sublayer => {
                if (sublayer.getPopup) {
                    const areaName = layerName.replace(/_\d+$/, '').replace(/([A-Z])/g, ' $1').trim();
                    const props = sublayer.feature.properties;
                    const areaSize = props.luas_layan ? `${parseFloat(props.luas_layan).toFixed(2)} Ha` : 'N/A';
                    const areaType = index < 12 ? 'Zona Primer' : 
                                   index < 32 ? 'Kelompok Tani' : 'Area Perluasan';
                    
                    const newPopupContent = `
                        <div style="font-family: 'Inter', sans-serif;">
                            <h4 style="margin: 0 0 8px 0; color: #1e293b;">${areaName}</h4>
                            <div style="font-size: 12px;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                    <span style="color: #64748b;">NDVI:</span>
                                    <span style="font-weight: 500;">${adjustedNDVI.toFixed(3)}</span>
                                </div>
                                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                    <span style="color: #64748b;">Status:</span>
                                    <span style="font-weight: 500; color: ${newColor};">${healthStatus}</span>
                                </div>
                                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                    <span style="color: #64748b;">Stress Air:</span>
                                    <span style="font-weight: 500;">${waterStress}</span>
                                </div>
                                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                    <span style="color: #64748b;">Tipe Area:</span>
                                    <span style="font-weight: 500;">${areaType}</span>
                                </div>
                                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                    <span style="color: #64748b;">Luas:</span>
                                    <span style="font-weight: 500;">${areaSize}</span>
                                </div>
                                <div style="display: flex; justify-content: space-between;">
                                    <span style="color: #64748b;">Produktivitas:</span>
                                    <span style="font-weight: 500;">${productivityIndex}%</span>
                                </div>
                            </div>
                        </div>
                    `;
                    
                    sublayer.setPopupContent(newPopupContent);
                }
            });
        });
        
        // Generate week label for logging
        let weekLabel;
        if (offset === 0) {
            weekLabel = 'Minggu Ini';
        } else {
            weekLabel = `${Math.abs(offset)} Minggu Lalu`;
        }
        
        // Calculate statistics for this update
        const ndviValues = layersToUpdate.map((layerData, layerIndex) => {
            const { baseNDVI } = layerData;
            const areaVariation = Math.sin((layerIndex + offset) * 0.7) * 0.15;
            const weatherImpact = Math.cos(offset * Math.PI / 4) * 0.1;
            let adjustedNDVI = baseNDVI * seasonalFactor + areaVariation + weatherImpact;
            adjustedNDVI = Math.max(0.15, Math.min(0.85, adjustedNDVI));
            
            if (offset <= -8 && layerIndex % 7 === 0) {
                adjustedNDVI = Math.max(0.2, adjustedNDVI * 0.6);
            }
            if (offset <= -5 && layerIndex % 5 === 0) {
                adjustedNDVI = Math.min(0.8, adjustedNDVI * 1.3);
            }
            
            return adjustedNDVI;
        });
        
        const avgNDVI = ndviValues.reduce((a, b) => a + b, 0) / ndviValues.length;
        const minNDVI = Math.min(...ndviValues);
        const maxNDVI = Math.max(...ndviValues);
        
        console.log(`🌱 Agriculture NDVI updated for ${weekLabel}:`);
        console.log(`   Seasonal factor: ${seasonalFactor.toFixed(2)}`);
        console.log(`   NDVI range: ${minNDVI.toFixed(3)} - ${maxNDVI.toFixed(3)} (avg: ${avgNDVI.toFixed(3)})`);
        console.log(`   Color distribution: ${ndviValues.filter(v => v >= 0.65).length} green, ${ndviValues.filter(v => v >= 0.35 && v < 0.65).length} yellow, ${ndviValues.filter(v => v < 0.35).length} red`);
        
        // Update chart with new week data
        this.updateTrendChart(offset);
    }
    
    // Update trend chart for selected week
    updateTrendChart(weekOffset) {
        if (!this.charts.ndviTrend) return;
        
        console.log(`📊 Updating trend chart for week offset ${weekOffset}`);
        
        // Generate new data for the selected week
        const chartData = this.generateChartDataForWeek(weekOffset);
        
        // Update chart data
        this.charts.ndviTrend.data.labels = chartData.labels;
        this.charts.ndviTrend.data.datasets[0].data = chartData.ndvi;
        this.charts.ndviTrend.data.datasets[1].data = chartData.ndbi;
        this.charts.ndviTrend.data.datasets[2].data = chartData.mndwi;
        
        // Update chart title
        let weekLabel;
        if (weekOffset === 0) {
            weekLabel = 'Minggu Ini';
        } else {
            weekLabel = `${Math.abs(weekOffset)} Minggu Lalu`;
        }
        
        this.charts.ndviTrend.options.plugins.title.text = `Tren Indeks Fase Tumbuh - ${weekLabel}`;
        
        // Animate chart update
        this.charts.ndviTrend.update('active');
        
        console.log(`📈 Chart updated with NDVI: ${chartData.ndvi[3]}, NDBI: ${chartData.ndbi[3]}, MNDWI: ${chartData.mndwi[3]}`);
    }

    // Update weather impact chart with new week data
    updateWeatherChart(weekOffset) {
        if (!this.charts.weatherImpact) return;
        
        console.log(`🌧️ Updating weather chart for week offset ${weekOffset}`);
        
        // Generate new weather data for the selected week
        const weatherData = this.generateWeatherDataForWeek(weekOffset);
        
        // Update chart data
        this.charts.weatherImpact.data.labels = weatherData.labels;
        this.charts.weatherImpact.data.datasets[0].data = weatherData.ndvi; // NDVI
        this.charts.weatherImpact.data.datasets[1].data = weatherData.mndwi; // MNDWI
        this.charts.weatherImpact.data.datasets[2].data = weatherData.rainfall; // Rainfall
        
        // Update chart title
        let weekLabel;
        if (weekOffset === 0) {
            weekLabel = 'Minggu Ini';
        } else {
            weekLabel = `${Math.abs(weekOffset)} Minggu Lalu`;
        }
        
        this.charts.weatherImpact.options.plugins.title.text = `Analisis Dampak Cuaca - ${weekLabel}`;
        
        // Animate chart update
        this.charts.weatherImpact.update('active');
        
        console.log(`🌦️ Weather chart updated - Avg rainfall: ${(weatherData.rainfall.reduce((a,b) => a+b, 0)/7).toFixed(1)}mm, Avg NDVI: ${(weatherData.ndvi.reduce((a,b) => a+b, 0)/7).toFixed(3)}, Avg MNDWI: ${(weatherData.mndwi.reduce((a,b) => a+b, 0)/7).toFixed(3)}`);
    }

    // Load Rawa Sebakung boundary for agriculture page
    async loadRawaSebakungBoundary(map) {
        try {
            console.log('🗺️ Loading Rawa Sebakung boundary to agriculture map...');
            
            const response = await fetch('data/batas_rawa.geojson');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const boundaryData = await response.json();
            
            // Add boundary as a line (stroke only, no fill)
            const boundaryLayer = L.geoJSON(boundaryData, {
                style: {
                    color: '#dc2626', // Red color for boundary
                    weight: 3,
                    opacity: 0.8,
                    fillOpacity: 0, // No fill
                    fill: false,
                    dashArray: '10, 5', // Dashed line
                    lineCap: 'round',
                    lineJoin: 'round'
                },
                onEachFeature: function(feature, layer) {
                    if (feature.properties) {
                        const popupContent = `
                            <div style="font-family: 'Inter', sans-serif; padding: 8px;">
                                <h4 style="margin: 0 0 8px 0; color: #dc2626; font-size: 14px;">
                                    🗺️ Batas Rawa Sebakung
                                </h4>
                                <p style="margin: 0; font-size: 12px; color: #374151;">
                                    Batas administratif daerah irigasi Rawa Sebakung
                                </p>
                            </div>
                        `;
                        layer.bindPopup(popupContent);
                    }
                }
            }).addTo(map);
            
            // Store boundary layer for potential later use
            if (!map.boundaryLayer) {
                map.boundaryLayer = boundaryLayer;
            }
            
            console.log('✅ Rawa Sebakung boundary loaded successfully to agriculture map');
            
        } catch (error) {
            console.error('❌ Error loading Rawa Sebakung boundary to agriculture map:', error);
        }
    }
    
    // Test function for dramatic color changes
    testColorChange() {
        console.log('🎨 Testing dramatic color changes...');
        
        const layersToTest = this.ndviLayers && this.ndviLayers.length > 0 ? this.ndviLayers : (window.globalNDVILayers || []);
        console.log(`🔍 Testing with ${layersToTest.length} layers`);
        
        layersToTest.forEach((layerData, index) => {
            const { layer, layerName } = layerData;
            
            // Use completely different colors for testing
            const testColors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
            const testColor = testColors[index % testColors.length];
            
            try {
                layer.eachLayer(function(sublayer) {
                    sublayer.setStyle({
                        fillColor: testColor,
                        weight: 3,
                        opacity: 1.0,
                        color: '#000000',
                        fillOpacity: 0.8
                    });
                });
                
                console.log(`  → Test color applied to ${layerName}: ${testColor}`);
            } catch (error) {
                console.error(`Error in test color for ${layerName}:`, error);
            }
        });
    }
    
    // Generate chart data for specific week with NDVI, NDBI, and MNDWI indices
    generateChartDataForWeek(weekOffset) {
        // Generate 7-day period labels around the selected week
        const currentDate = new Date('2025-11-02');
        const weekDate = new Date(currentDate);
        weekDate.setDate(currentDate.getDate() + (weekOffset * 7));
        
        const labels = [];
        const ndvi = [];
        const ndbi = [];
        const mndwi = [];
        
        // Generate 7 days of data
        for (let day = -3; day <= 3; day++) {
            const dayDate = new Date(weekDate);
            dayDate.setDate(weekDate.getDate() + day);
            
            const dayLabel = dayDate.toLocaleDateString('id-ID', { 
                day: 'numeric', 
                month: 'short' 
            });
            labels.push(dayLabel);
            
            // Calculate seasonal factor for the week
            let seasonalFactor;
            if (weekOffset === 0) {
                seasonalFactor = 1.0;
            } else if (weekOffset >= -3) {
                seasonalFactor = 0.9 - (Math.abs(weekOffset) * 0.1);
            } else if (weekOffset >= -6) {
                seasonalFactor = 0.7 - (Math.abs(weekOffset - 3) * 0.05);
            } else {
                seasonalFactor = 0.4 - (Math.abs(weekOffset - 6) * 0.03);
            }
            
            // Add daily variation
            const dailyVariation = Math.sin(day * Math.PI / 3) * 0.05;
            
            // NDVI (Normalized Difference Vegetation Index) - vegetasi
            // Range: -1 to 1, typical vegetation: 0.2-0.8
            const baseNDVI = 0.65;
            const ndviValue = Math.max(0.1, Math.min(0.85, 
                (baseNDVI * seasonalFactor) + dailyVariation + (Math.random() * 0.1 - 0.05)
            ));
            ndvi.push(parseFloat(ndviValue.toFixed(3)));
            
            // NDBI (Normalized Difference Built-up Index) - lahan terbangun
            // Range: -1 to 1, built-up areas: 0.1-0.5
            const baseNDBI = 0.25;
            const ndbiValue = Math.max(-0.2, Math.min(0.6, 
                (baseNDBI + (weekOffset * -0.01)) - dailyVariation + (Math.random() * 0.05 - 0.025)
            ));
            ndbi.push(parseFloat(ndbiValue.toFixed(3)));
            
            // MNDWI (Modified Normalized Difference Water Index) - badan air
            // Range: -1 to 1, water bodies: 0.3-1.0
            const baseMNDWI = 0.45;
            // Water index increases during rainy seasons (older weeks)
            const waterSeasonality = weekOffset <= -4 ? 0.1 + (Math.abs(weekOffset) * 0.02) : 0;
            const mndwiValue = Math.max(-0.1, Math.min(0.9, 
                (baseMNDWI + waterSeasonality) + (dailyVariation * 0.5) + (Math.random() * 0.08 - 0.04)
            ));
            mndwi.push(parseFloat(mndwiValue.toFixed(3)));
        }
        
        return {
            labels: labels,
            ndvi: ndvi,
            ndbi: ndbi,
            mndwi: mndwi
        };
    }

    // Generate weather impact data with rainfall and indices
    generateWeatherDataForWeek(weekOffset) {
        const currentDate = new Date('2025-11-02');
        const weekDate = new Date(currentDate);
        weekDate.setDate(currentDate.getDate() + (weekOffset * 7));
        
        const labels = [];
        const rainfallData = [];
        const ndviData = [];
        const ndbiData = [];
        const mndwiData = [];
        
        // Generate 7 days of data
        for (let day = -3; day <= 3; day++) {
            const dayDate = new Date(weekDate);
            dayDate.setDate(weekDate.getDate() + day);
            
            const dayLabel = dayDate.toLocaleDateString('id-ID', { 
                day: 'numeric', 
                month: 'short' 
            });
            labels.push(dayLabel);
            
            // Generate rainfall data with weather patterns
            let rainfall = 0;
            const rainSeed = (weekOffset * 7 + day) * 1.5;
            const rainChance = Math.sin(rainSeed * Math.PI / 4) + Math.cos(rainSeed * Math.PI / 6);
            
            if (rainChance > 0.8) {
                rainfall = 25 + Math.random() * 25; // Heavy rain 25-50mm
            } else if (rainChance > 0.3) {
                rainfall = 2 + Math.random() * 18; // Light-moderate rain 2-20mm
            } else if (rainChance > -0.2) {
                rainfall = Math.random() * 5; // Drizzle 0-5mm
            }
            // Else no rain (0mm)
            
            rainfallData.push(parseFloat(rainfall.toFixed(1)));
            
            // Calculate seasonal factor
            let seasonalFactor;
            if (weekOffset === 0) {
                seasonalFactor = 1.0;
            } else if (weekOffset >= -3) {
                seasonalFactor = 0.9 - (Math.abs(weekOffset) * 0.1);
            } else if (weekOffset >= -6) {
                seasonalFactor = 0.7 - (Math.abs(weekOffset - 3) * 0.05);
            } else {
                seasonalFactor = 0.4 - (Math.abs(weekOffset - 6) * 0.03);
            }
            
            // NDVI affected by rainfall (good for vegetation but too much hurts)
            let ndvi = 0.65 * seasonalFactor;
            if (rainfall > 30) {
                ndvi *= 0.85; // Heavy rain reduces NDVI
            } else if (rainfall > 5) {
                ndvi *= 1.1; // Moderate rain helps vegetation
            } else if (rainfall < 2) {
                ndvi *= 0.9; // Drought stress
            }
            ndvi += (Math.random() * 0.1 - 0.05); // Random variation
            ndviData.push(parseFloat(Math.max(0.1, Math.min(0.85, ndvi)).toFixed(3)));
            
            // NDBI (built-up index - slightly higher when dry)
            let ndbi = 0.25 + (weekOffset * -0.01);
            if (rainfall < 2) {
                ndbi += 0.05; // Dry conditions show more built-up areas
            } else if (rainfall > 20) {
                ndbi -= 0.03; // Wet conditions reduce built-up signature
            }
            ndbi += (Math.random() * 0.04 - 0.02);
            ndbiData.push(parseFloat(Math.max(-0.2, Math.min(0.6, ndbi)).toFixed(3)));
            
            // MNDWI (water index - increases with rainfall)
            let mndwi = 0.4 * seasonalFactor;
            if (rainfall > 20) {
                mndwi += 0.15; // High rainfall increases water signature
            } else if (rainfall > 5) {
                mndwi += 0.08;
            }
            mndwi += (Math.random() * 0.06 - 0.03);
            mndwiData.push(parseFloat(Math.max(-0.1, Math.min(0.9, mndwi)).toFixed(3)));
        }
        
        return {
            labels: labels,
            rainfall: rainfallData,
            ndvi: ndviData,
            ndbi: ndbiData,
            mndwi: mndwiData
        };
    }

    initNDVITrendChart() {
        const ctx = document.getElementById('ndviTrendChart');
        if (!ctx) return;

        // Initialize with current week data (week 0)
        const chartData = this.generateChartDataForWeek(0);

        this.charts.ndviTrend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: chartData.labels,
                datasets: [
                    {
                        label: 'NDVI (Vegetasi)',
                        data: chartData.ndvi,
                        borderColor: '#16a34a',
                        backgroundColor: 'rgba(22, 163, 74, 0.1)',
                        borderWidth: 3,
                        tension: 0.4,
                        fill: false,
                        pointRadius: 5,
                        pointHoverRadius: 7,
                        pointBackgroundColor: '#16a34a',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2
                    },
                    {
                        label: 'NDBI (Lahan Terbangun)',
                        data: chartData.ndbi,
                        borderColor: '#dc2626',
                        backgroundColor: 'rgba(220, 38, 38, 0.1)',
                        borderWidth: 3,
                        tension: 0.4,
                        fill: false,
                        pointRadius: 5,
                        pointHoverRadius: 7,
                        pointBackgroundColor: '#dc2626',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2
                    },
                    {
                        label: 'MNDWI (Badan Air)',
                        data: chartData.mndwi,
                        borderColor: '#0ea5e9',
                        backgroundColor: 'rgba(14, 165, 233, 0.1)',
                        borderWidth: 3,
                        tension: 0.4,
                        fill: false,
                        pointRadius: 5,
                        pointHoverRadius: 7,
                        pointBackgroundColor: '#0ea5e9',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 1000,
                    easing: 'easeInOutQuart'
                },
                plugins: {
                    title: {
                        display: true,
                        text: 'Tren Indeks Fase Tumbuh - Minggu Ini',
                        font: {
                            size: 12,
                            weight: 'bold'
                        },
                        color: '#1e3a8a',
                        padding: 10
                    },
                    legend: {
                        display: true,
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 12,
                            font: {
                                size: 10,
                                weight: '500'
                            },
                            boxWidth: 8,
                            boxHeight: 8
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(0, 0, 0, 0.9)',
                        padding: 12,
                        borderColor: '#1e3a8a',
                        borderWidth: 2,
                        bodyFont: {
                            size: 11
                        },
                        titleFont: {
                            size: 12,
                            weight: 'bold'
                        },
                        callbacks: {
                            label: function(context) {
                                const label = context.dataset.label;
                                const value = context.parsed.y.toFixed(3);
                                let interpretation = '';
                                
                                if (label.includes('NDVI')) {
                                    if (value >= 0.6) interpretation = ' (Sehat)';
                                    else if (value >= 0.4) interpretation = ' (Sedang)';
                                    else interpretation = ' (Stress)';
                                } else if (label.includes('NDBI')) {
                                    if (value >= 0.3) interpretation = ' (Padat)';
                                    else if (value >= 0.1) interpretation = ' (Sedang)';
                                    else interpretation = ' (Rendah)';
                                } else if (label.includes('MNDWI')) {
                                    if (value >= 0.5) interpretation = ' (Banyak Air)';
                                    else if (value >= 0.2) interpretation = ' (Cukup Air)';
                                    else interpretation = ' (Kering)';
                                }
                                
                                return `${label}: ${value}${interpretation}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: -0.2,
                        max: 1.0,
                        title: {
                            display: true,
                            text: 'Nilai Indeks',
                            font: {
                                size: 10,
                                weight: 'bold'
                            },
                            color: '#374151'
                        },
                        ticks: {
                            stepSize: 0.2,
                            font: {
                                size: 9
                            },
                            callback: function(value) {
                                return value.toFixed(1);
                            }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.08)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Hari dalam Minggu',
                            font: {
                                size: 10,
                                weight: 'bold'
                            },
                            color: '#374151'
                        },
                        ticks: {
                            font: {
                                size: 9
                            },
                            maxRotation: 0,
                            callback: function(value, index) {
                                const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
                                return days[index] || '';
                            }
                        },
                        grid: {
                            display: false
                        }
                    }
                },
                interaction: {
                    mode: 'nearest',
                    axis: 'x',
                    intersect: false
                }
            }
        });
    }

    initWeatherImpactChart() {
        const ctx = document.getElementById('weatherImpactChart');
        if (!ctx) return;

        // Initialize with current week data (week 0)
        const weatherData = this.generateWeatherDataForWeek(0);

        this.charts.weatherImpact = new Chart(ctx, {
            type: 'line',
            data: {
                labels: weatherData.labels,
                datasets: [
                    {
                        label: 'NDVI (Vegetasi)',
                        data: weatherData.ndvi,
                        borderColor: '#16a34a',
                        backgroundColor: 'rgba(22, 163, 74, 0.1)',
                        tension: 0.4,
                        borderWidth: 2,
                        pointRadius: 3,
                        pointBackgroundColor: '#16a34a'
                    },
                    {
                        label: 'MNDWI (Badan Air)',
                        data: weatherData.mndwi,
                        borderColor: '#2563eb',
                        backgroundColor: 'rgba(37, 99, 235, 0.1)',
                        tension: 0.4,
                        borderWidth: 2,
                        pointRadius: 3,
                        pointBackgroundColor: '#2563eb'
                    },
                    {
                        label: 'Curah Hujan (mm)',
                        data: weatherData.rainfall,
                        type: 'bar',
                        yAxisID: 'y1',
                        backgroundColor: 'rgba(59, 130, 246, 0.6)',
                        borderColor: '#3b82f6',
                        borderWidth: 1
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 800,
                    easing: 'easeInOutQuart'
                },
                plugins: {
                    title: {
                        display: true,
                        text: 'Analisis Dampak Cuaca - Minggu Ini',
                        font: {
                            size: 12,
                            weight: 'bold'
                        },
                        color: '#1e3a8a',
                        padding: 8
                    },
                    legend: {
                        display: true,
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 10,
                            font: {
                                size: 9,
                                weight: '500'
                            },
                            boxWidth: 6,
                            boxHeight: 6
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(0, 0, 0, 0.9)',
                        padding: 10,
                        borderColor: '#1e3a8a',
                        borderWidth: 1,
                        bodyFont: {
                            size: 10
                        },
                        titleFont: {
                            size: 11,
                            weight: 'bold'
                        },
                        callbacks: {
                            label: function(context) {
                                const label = context.dataset.label;
                                const value = context.parsed.y;
                                
                                if (label.includes('Curah Hujan')) {
                                    return `${label}: ${value.toFixed(1)} mm`;
                                }
                                
                                const fixedValue = value.toFixed(3);
                                let interpretation = '';
                                
                                if (label.includes('NDVI')) {
                                    if (value >= 0.6) interpretation = ' (Sehat)';
                                    else if (value >= 0.4) interpretation = ' (Sedang)';
                                    else interpretation = ' (Stress)';
                                } else if (label.includes('MNDWI')) {
                                    if (value >= 0.5) interpretation = ' (Banyak Air)';
                                    else if (value >= 0.2) interpretation = ' (Cukup Air)';
                                    else interpretation = ' (Kering)';
                                }
                                
                                return `${label}: ${fixedValue}${interpretation}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Nilai Indeks',
                            font: {
                                size: 10,
                                weight: 'bold'
                            },
                            color: '#374151'
                        },
                        min: -0.2,
                        max: 1.0,
                        ticks: {
                            stepSize: 0.2,
                            font: {
                                size: 9
                            },
                            callback: function(value) {
                                return value.toFixed(1);
                            }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.08)'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Curah Hujan (mm)',
                            font: {
                                size: 10,
                                weight: 'bold'
                            },
                            color: '#374151'
                        },
                        min: 0,
                        max: 60,
                        ticks: {
                            stepSize: 10,
                            font: {
                                size: 9
                            }
                        },
                        grid: {
                            drawOnChartArea: false
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Tanggal',
                            font: {
                                size: 10,
                                weight: 'bold'
                            },
                            color: '#374151'
                        },
                        ticks: {
                            font: {
                                size: 9
                            },
                            maxRotation: 45
                        },
                        grid: {
                            display: false
                        }
                    }
                },
                interaction: {
                    mode: 'nearest',
                    axis: 'x',
                    intersect: false
                }
            }
        });
    }

    initGrowthStageChart() {
        const ctx = document.getElementById('growthStageChart');
        if (!ctx) return;

        this.charts.growthStage = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Vegetatif', 'Reproduktif', 'Pemasakan', 'Siap Panen'],
                datasets: [{
                    data: [8240, 12180, 4850, 570],
                    backgroundColor: [
                        'var(--success-color)',
                        'var(--warning-color)',
                        'var(--info-color)',
                        'var(--primary-color)'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    initProductivityTrendChart() {
        const ctx = document.getElementById('productivityTrendChart');
        if (!ctx) return;

        this.charts.productivityTrend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['MT I 2023', 'MK 2023', 'MT II 2023', 'MT I 2024', 'MK 2024', 'MT II 2024', 'MT I 2025', 'MT II 2025'],
                datasets: [{
                    label: 'Produktivitas (Ton/Ha)',
                    data: [5.8, 6.1, 6.0, 6.3, 6.5, 6.4, 6.7, 6.8],
                    borderColor: 'var(--primary-color)',
                    backgroundColor: 'var(--primary-color-light)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    // Navigation methods
    previousPage() {
        if (this.currentPage > 1) {
            this.currentPage--;
            this.renderTable();
        }
    }

    nextPage() {
        const totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage);
        if (this.currentPage < totalPages) {
            this.currentPage++;
            this.renderTable();
        }
    }

    // Action methods
    refreshNDVI() {
        console.log('Refreshing NDVI data...');
        
        // Re-initialize NDVI map and chart
        this.initializeNDVIMap();
        if (this.charts.ndviTrend) {
            this.charts.ndviTrend.destroy();
        }
        this.initNDVITrendChart();
        
        // Show visual feedback
        const btn = event?.target?.closest('.btn-icon');
        if (btn) {
            const icon = btn.querySelector('i');
            if (icon) {
                icon.classList.add('fa-spin');
                setTimeout(() => {
                    icon.classList.remove('fa-spin');
                }, 1000);
            }
        }
        
        console.log('🌱 NDVI data refreshed successfully');
    }

    updateNDVIPeriod() {
        const period = document.getElementById('ndviTimePeriod')?.value;
        console.log(`Updating NDVI period to ${period} days`);
        // Re-render chart with new period data
        if (this.charts.ndviTrend) {
            this.charts.ndviTrend.destroy();
        }
        this.initNDVITrendChart();
    }

    exportProductionData() {
        console.log('Exporting production data...');
        // Implement data export logic
    }

    viewDetail(zone) {
        console.log(`Viewing detail for zone ${zone}`);
        // Implement detail view logic
    }

    showChart(zone) {
        console.log(`Showing chart for zone ${zone}`);
        // Implement chart display logic
    }

    showPestControl() {
        console.log('Showing pest control program...');
        // Implement pest control display logic
    }

    showAllRecommendations() {
        console.log('Showing all recommendations...');
        // Implement show all recommendations logic
    }
}

// Export to global scope
window.AgriculturePageContent = AgriculturePageContent;
window.AgricultureManager = AgricultureManager;

// Initialize agriculture manager when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('agriculture.html')) {
        console.log('🌾 Initializing Agriculture Manager...');
        window.agricultureManager = new AgricultureManager();
        window.agricultureManager.init();
        console.log('✅ Agriculture Manager initialized successfully');
    }
});

console.log('Agriculture page module loaded successfully');