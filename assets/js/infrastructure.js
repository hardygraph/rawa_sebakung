// Infrastructure Page Content & Management
const InfrastructurePageContent = {
    getHTML: () => {
        return `
        <!-- Infrastructure Analysis -->
        <section class="dashboard-card analysis-card">
            <div class="card-header">
                <h2><i class="fas fa-chart-line"></i> Analisis Efisiensi Investasi 2024 vs 2025</h2>
                <button class="btn-icon" onclick="InfrastructureManager.exportAnalysis()">
                    <i class="fas fa-download"></i>
                </button>
            </div>
            <div class="card-content">
                <!-- Overall Impact Summary -->
                <div class="impact-summary">
                    <div class="impact-main">
                        <div class="impact-icon">
                            <i class="fas fa-rocket"></i>
                        </div>
                        <div class="impact-text">
                            <h3>Transformasi Infrastruktur Rawa Sebakung</h3>
                            <p>Peningkatan efisiensi sistem tata air dari kondisi kritis ke optimal dalam 1 tahun</p>
                        </div>
                    </div>
                    <div class="impact-stats">
                        <div class="stat-item success">
                            <div class="stat-value">+48.2%</div>
                            <div class="stat-label">Efisiensi Total</div>
                        </div>
                        <div class="stat-item primary">
                            <div class="stat-value">405%</div>
                            <div class="stat-label">Kapasitas Aktual</div>
                        </div>
                        <div class="stat-item warning">
                            <div class="stat-value">533</div>
                            <div class="stat-label">Unit Diperbaiki</div>
                        </div>
                        <div class="stat-item info">
                            <div class="stat-value">284%</div>
                            <div class="stat-label">ROI Investasi</div>
                        </div>
                        <div class="stat-item primary">
                            <div class="stat-value">358.6</div>
                            <div class="stat-label">Total Panjang Saluran (km)</div>
                        </div>
                        <div class="stat-item success">
                            <div class="stat-value">486</div>
                            <div class="stat-label">Total Pintu Air</div>
                        </div>
                        <div class="stat-item info">
                            <div class="stat-value">94.2%</div>
                            <div class="stat-label">Tingkat Operasional</div>
                        </div>
                    </div>
                </div>

                <!-- Comparison Cards Grid -->
                <div class="comparison-cards">
                    
                    <!-- Row 1: Saluran Primer, Sekunder, Tersier -->
                    <div class="channels-row">
                        
                        <!-- Saluran Primer Card -->
                        <div class="infra-comparison-card">
                            <div class="card-icon-header primer">
                                <i class="fas fa-road"></i>
                                <span>Saluran Primer</span>
                            </div>
                        <div class="comparison-body">
                            <div class="year-column year-2024">
                                <div class="year-badge bad">2024</div>
                                <div class="metric-row">
                                    <span class="label">Jumlah</span>
                                    <span class="value">18 unit</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Panjang</span>
                                    <span class="value">200.9 km</span>
                                </div>
                                <div class="metric-row highlight-bad">
                                    <span class="label">Rusak</span>
                                    <span class="value">61% (122.5km)</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Kapasitas Rencana</span>
                                    <span class="value">2,850 m³/s</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Kapasitas Aktual</span>
                                    <span class="value">1,283 m³/s</span>
                                </div>
                                <div class="metric-row highlight-bad">
                                    <span class="label">Efisiensi</span>
                                    <span class="value bold">45.0%</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Sedimentasi</span>
                                    <span class="value">68%</span>
                                </div>
                            </div>
                            
                            <div class="divider-arrow">
                                <i class="fas fa-arrow-right"></i>
                            </div>
                            
                            <div class="year-column year-2025">
                                <div class="year-badge good">2025</div>
                                <div class="metric-row">
                                    <span class="label">Jumlah</span>
                                    <span class="value">18 unit</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Panjang</span>
                                    <span class="value">200.9 km</span>
                                </div>
                                <div class="metric-row highlight-good">
                                    <span class="label">Rusak</span>
                                    <span class="value">17% (34.2km)</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Kapasitas Rencana</span>
                                    <span class="value">2,850 m³/s</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Kapasitas Aktual</span>
                                    <span class="value">2,223 m³/s</span>
                                </div>
                                <div class="metric-row highlight-good">
                                    <span class="label">Efisiensi</span>
                                    <span class="value bold">78.0%</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Sedimentasi</span>
                                    <span class="value">15%</span>
                                </div>
                            </div>
                        </div>
                        <div class="improvement-footer">
                            <i class="fas fa-arrow-up"></i>
                            <span>Efisiensi +33% | Kapasitas +940 m³/s | Perbaikan 88.3 km</span>
                        </div>
                    </div>

                    <!-- Saluran Sekunder Card -->
                    <div class="infra-comparison-card">
                        <div class="card-icon-header sekunder">
                            <i class="fas fa-stream"></i>
                            <span>Saluran Sekunder</span>
                        </div>
                        <div class="comparison-body">
                            <div class="year-column year-2024">
                                <div class="year-badge bad">2024</div>
                                <div class="metric-row">
                                    <span class="label">Jumlah</span>
                                    <span class="value">42 unit</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Panjang</span>
                                    <span class="value">157.7 km</span>
                                </div>
                                <div class="metric-row highlight-bad">
                                    <span class="label">Rusak</span>
                                    <span class="value">69% (108.8km)</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Kapasitas Rencana</span>
                                    <span class="value">1,620 m³/s</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Kapasitas Aktual</span>
                                    <span class="value">567 m³/s</span>
                                </div>
                                <div class="metric-row highlight-bad">
                                    <span class="label">Efisiensi</span>
                                    <span class="value bold">35.0%</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Sedimentasi</span>
                                    <span class="value">72%</span>
                                </div>
                            </div>
                            
                            <div class="divider-arrow">
                                <i class="fas fa-arrow-right"></i>
                            </div>
                            
                            <div class="year-column year-2025">
                                <div class="year-badge good">2025</div>
                                <div class="metric-row">
                                    <span class="label">Jumlah</span>
                                    <span class="value">52 unit</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Panjang</span>
                                    <span class="value">198.5 km</span>
                                </div>
                                <div class="metric-row highlight-good">
                                    <span class="label">Rusak</span>
                                    <span class="value">10% (19.9km)</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Kapasitas Rencana</span>
                                    <span class="value">2,040 m³/s</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Kapasitas Aktual</span>
                                    <span class="value">1,673 m³/s</span>
                                </div>
                                <div class="metric-row highlight-good">
                                    <span class="label">Efisiensi</span>
                                    <span class="value bold">82.0%</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Sedimentasi</span>
                                    <span class="value">12%</span>
                                </div>
                            </div>
                        </div>
                        <div class="improvement-footer">
                            <i class="fas fa-arrow-up"></i>
                            <span>Efisiensi +47% | Kapasitas +1,106 m³/s | +10 unit baru</span>
                        </div>
                    </div>

                    <!-- Saluran Tersier Card -->
                    <div class="infra-comparison-card">
                        <div class="card-icon-header tersier">
                            <i class="fas fa-water"></i>
                            <span>Saluran Tersier</span>
                        </div>
                        <div class="comparison-body">
                            <div class="year-column year-2024">
                                <div class="year-badge bad">2024</div>
                                <div class="metric-row">
                                    <span class="label">Jumlah</span>
                                    <span class="value">86 unit</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Panjang</span>
                                    <span class="value">245.3 km</span>
                                </div>
                                <div class="metric-row highlight-bad">
                                    <span class="label">Rusak</span>
                                    <span class="value">67% (164.4km)</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Kapasitas Rencana</span>
                                    <span class="value">980 m³/s</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Kapasitas Aktual</span>
                                    <span class="value">323 m³/s</span>
                                </div>
                                <div class="metric-row highlight-bad">
                                    <span class="label">Efisiensi</span>
                                    <span class="value bold">33.0%</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Sedimentasi</span>
                                    <span class="value">75%</span>
                                </div>
                            </div>
                            
                            <div class="divider-arrow">
                                <i class="fas fa-arrow-right"></i>
                            </div>
                            
                            <div class="year-column year-2025">
                                <div class="year-badge good">2025</div>
                                <div class="metric-row">
                                    <span class="label">Jumlah</span>
                                    <span class="value">124 unit</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Panjang</span>
                                    <span class="value">358.6 km</span>
                                </div>
                                <div class="metric-row highlight-good">
                                    <span class="label">Rusak</span>
                                    <span class="value">12% (43.0km)</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Kapasitas Rencana</span>
                                    <span class="value">1,435 m³/s</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Kapasitas Aktual</span>
                                    <span class="value">1,147 m³/s</span>
                                </div>
                                <div class="metric-row highlight-good">
                                    <span class="label">Efisiensi</span>
                                    <span class="value bold">79.9%</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Sedimentasi</span>
                                    <span class="value">18%</span>
                                </div>
                            </div>
                        </div>
                        <div class="improvement-footer">
                            <i class="fas fa-arrow-up"></i>
                            <span>Efisiensi +46.9% | Kapasitas +824 m³/s | +38 unit baru</span>
                        </div>
                    </div>
                    
                    </div>
                    <!-- End channels-row -->

                    <!-- Row 2: Pintu Air -->
                    <div class="gates-row">
                    
                    <!-- Pintu Air Card -->
                    <div class="infra-comparison-card">
                        <div class="card-icon-header pintu">
                            <i class="fas fa-dungeon"></i>
                            <span>Pintu Air & Sistem Kontrol</span>
                        </div>
                        <div class="comparison-body">
                            <div class="year-column year-2024">
                                <div class="year-badge bad">2024</div>
                                <div class="metric-row">
                                    <span class="label">Total Unit</span>
                                    <span class="value">297 unit</span>
                                </div>
                                <div class="metric-row highlight-bad">
                                    <span class="label">Rusak</span>
                                    <span class="value">187 unit (63%)</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Operasional</span>
                                    <span class="value">110 unit (37%)</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Manual</span>
                                    <span class="value">297 unit (100%)</span>
                                </div>
                                <div class="metric-row highlight-bad">
                                    <span class="label">Otomatis</span>
                                    <span class="value bold">0 unit (0%)</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Waktu Respon</span>
                                    <span class="value">45-120 mnt</span>
                                </div>
                                <div class="metric-row highlight-bad">
                                    <span class="label">Efisiensi</span>
                                    <span class="value bold">37.0%</span>
                                </div>
                            </div>
                            
                            <div class="divider-arrow">
                                <i class="fas fa-arrow-right"></i>
                            </div>
                            
                            <div class="year-column year-2025">
                                <div class="year-badge good">2025</div>
                                <div class="metric-row">
                                    <span class="label">Total Unit</span>
                                    <span class="value">486 unit</span>
                                </div>
                                <div class="metric-row highlight-good">
                                    <span class="label">Rusak</span>
                                    <span class="value">29 unit (6%)</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Operasional</span>
                                    <span class="value">457 unit (94%)</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Manual</span>
                                    <span class="value">291 unit (60%)</span>
                                </div>
                                <div class="metric-row highlight-good">
                                    <span class="label">Otomatis</span>
                                    <span class="value bold">195 unit (40%)</span>
                                </div>
                                <div class="metric-row">
                                    <span class="label">Waktu Respon</span>
                                    <span class="value">5-15 mnt</span>
                                </div>
                                <div class="metric-row highlight-good">
                                    <span class="label">Efisiensi</span>
                                    <span class="value bold">94.0%</span>
                                </div>
                            </div>
                        </div>
                        <div class="improvement-footer">
                            <i class="fas fa-arrow-up"></i>
                            <span>Efisiensi +57% | +189 unit baru | Modernisasi otomatis 40%</span>
                        </div>
                    </div>
                    
                    </div>
                    <!-- End gates-row -->
                    
                </div>
                <!-- End comparison-cards -->

            </div>
        </section>

        <!-- Infrastructure Table -->
        <section class="dashboard-card table-card">
            <div class="card-header">
                <h2><i class="fas fa-table"></i> Detail Infrastruktur Saluran</h2>
                <div class="card-actions">
                    <button class="btn-icon" onclick="InfrastructureManager.exportData()">
                        <i class="fas fa-download"></i>
                    </button>
                </div>
            </div>
            <div class="card-content">
                <!-- Tab Navigation -->
                <div class="infra-tabs">
                    <button class="infra-tab active" data-tab="primer">
                        <i class="fas fa-road"></i>
                        <span>Saluran Primer</span>
                        <span class="tab-count">18</span>
                    </button>
                    <button class="infra-tab" data-tab="sekunder">
                        <i class="fas fa-stream"></i>
                        <span>Saluran Sekunder</span>
                        <span class="tab-count">52</span>
                    </button>
                    <button class="infra-tab" data-tab="tersier">
                        <i class="fas fa-water"></i>
                        <span>Saluran Tersier</span>
                        <span class="tab-count">124</span>
                    </button>
                    <button class="infra-tab" data-tab="pintu">
                        <i class="fas fa-door-open"></i>
                        <span>Pintu Air</span>
                        <span class="tab-count">486</span>
                    </button>
                </div>

                <!-- Filter Controls -->
                <div class="table-filters">
                    <div class="filter-group">
                        <label>Zona:</label>
                        <select id="filterZone" class="filter-select">
                            <option value="">Semua Zona</option>
                            <option value="sebakung-jaya">Sebakung Jaya</option>
                            <option value="rawa-mulia">Rawa Mulia</option>
                            <option value="sri-raharja">Sri Raharja</option>
                            <option value="sumber-sari">Sumber Sari</option>
                            <option value="sebakung-makmur">Sebakung Makmur</option>
                            <option value="petiku">Petiku</option>
                            <option value="maruat">Maruat</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Status:</label>
                        <select id="filterStatus" class="filter-select">
                            <option value="">Semua Status</option>
                            <option value="operasional">Operasional</option>
                            <option value="maintenance">Maintenance</option>
                            <option value="perlu-perhatian">Perlu Perhatian</option>
                            <option value="kritis">Kritis</option>
                        </select>
                    </div>
                </div>

                <div class="table-container">
                    <table id="infrastructureTable" class="data-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nama</th>
                                <th>Zona</th>
                                <th>Panjang (m)</th>
                                <th>Status</th>
                                <th>Kapasitas (m³)</th>
                                <th>Debit (L/s)</th>
                                <th>Kondisi</th>
                                <th>Sedimentasi</th>
                                <th>Update Terakhir</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="infrastructureTableBody">
                            <!-- Table rows will be populated by JavaScript -->
                        </tbody>
                    </table>
                </div>
                <div class="table-pagination">
                    <div class="pagination-info">
                        <span>Menampilkan <span id="showingStart">1</span>-<span id="showingEnd">10</span> dari <span id="totalRows">211</span> item</span>
                    </div>
                    <div class="pagination-controls">
                        <button id="prevPage" class="btn-pagination">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <span id="currentPage">1</span> / <span id="totalPages">22</span>
                        <button id="nextPage" class="btn-pagination">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                    </div>
                </div>
            </div>
        </section>
        `;
    }
};

// Infrastructure Manager Class
class InfrastructureManager {
    constructor() {
        this.currentPage = 1;
        this.itemsPerPage = 10;
        this.currentTab = 'primer'; // Default tab
        this.infrastructureData = [];
        this.filteredData = [];
        this.init();
    }

    init() {
        console.log('Initializing InfrastructureManager...');
        this.loadInfrastructureData();
        
        // Use setTimeout to ensure DOM is fully ready
        setTimeout(() => {
            this.updateTabCounts();
            this.populateMaintenanceSchedule();
            this.populateGateControls();
            this.populateInfrastructureAlerts();
            this.renderTable();
            
            // Setup event listeners after DOM elements are ready
            setTimeout(() => {
                this.setupEventListeners();
            }, 100);
        }, 50);
    }

    switchTab(tabName) {
        console.log(`Switching to tab: ${tabName}`);
        this.currentTab = tabName;
        this.currentPage = 1;
        
        // Update active tab styling
        document.querySelectorAll('.infra-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        const activeTab = document.querySelector(`.infra-tab[data-tab="${tabName}"]`);
        if (activeTab) {
            activeTab.classList.add('active');
            console.log(`Tab "${tabName}" set as active`);
        } else {
            console.warn(`Tab element for "${tabName}" not found`);
        }
        
        // Apply filters and re-render table
        this.applyFilters();
    }

    loadInfrastructureData() {
        // Comprehensive infrastructure data from Saluran.html
        this.infrastructureData = [
            // === SALURAN PRIMER ===
            // Sebakung Jaya - Saluran Primer
            {
                id: 'SP4-SJ',
                name: 'Saluran Primer SP4',
                zone: 'sebakung-jaya',
                length: 2504.8,
                status: 'operasional',
                capacity: 2650,
                flow: 130,
                condition: 'baik-sekali',
                sedimentation: 8,
                lastUpdate: '1 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP5-SJ',
                name: 'Saluran Primer SP5',
                zone: 'sebakung-jaya',
                length: 1297.5,
                status: 'operasional',
                capacity: 2180,
                flow: 108,
                condition: 'baik-sekali',
                sedimentation: 14,
                lastUpdate: '3 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP6-SJ',
                name: 'Saluran Primer SP6',
                zone: 'sebakung-jaya',
                length: 1338.1,
                status: 'operasional',
                capacity: 2250,
                flow: 112,
                condition: 'baik-sekali',
                sedimentation: 12,
                lastUpdate: '2 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP3-SJ',
                name: 'Saluran Primer SP3',
                zone: 'sebakung-jaya',
                length: 1875.2,
                status: 'operasional',
                capacity: 2350,
                flow: 121,
                condition: 'baik',
                sedimentation: 19,
                lastUpdate: '4 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP2-SJ',
                name: 'Saluran Primer SP2',
                zone: 'sebakung-jaya',
                length: 1818.2,
                status: 'maintenance',
                capacity: 1850,
                flow: 95,
                condition: 'perlu-perhatian',
                sedimentation: 32,
                lastUpdate: 'Sedang berlangsung',
                type: 'primer'
            },
            {
                id: 'SP1-SJ',
                name: 'Saluran Primer SP1',
                zone: 'sebakung-jaya',
                length: 1801.5,
                status: 'operasional',
                capacity: 2890,
                flow: 145,
                condition: 'baik-sekali',
                sedimentation: 9,
                lastUpdate: '1 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP7-SJ',
                name: 'Saluran Primer SP7',
                zone: 'sebakung-jaya',
                length: 1362.3,
                status: 'operasional',
                capacity: 2150,
                flow: 118,
                condition: 'baik',
                sedimentation: 22,
                lastUpdate: '5 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP8-SJ',
                name: 'Saluran Primer SP8',
                zone: 'sebakung-jaya',
                length: 1209.6,
                status: 'operasional',
                capacity: 2750,
                flow: 138,
                condition: 'baik-sekali',
                sedimentation: 10,
                lastUpdate: '1 hari lalu',
                type: 'primer'
            },
            
            // Rawa Mulia - Saluran Primer
            {
                id: 'SP1-RM',
                name: 'Saluran Primer SP1',
                zone: 'rawa-mulia',
                length: 2862.8,
                status: 'operasional',
                capacity: 3120,
                flow: 148,
                condition: 'baik-sekali',
                sedimentation: 7,
                lastUpdate: '1 hari lalu',
                type: 'primer'
            },
            {
                id: 'SIC-RM',
                name: 'Saluran Induk Utama',
                zone: 'rawa-mulia',
                length: 2544.6,
                status: 'operasional',
                capacity: 3850,
                flow: 165,
                condition: 'baik-sekali',
                sedimentation: 5,
                lastUpdate: '12 jam lalu',
                type: 'primer'
            },
            {
                id: 'SP2-RM',
                name: 'Saluran Primer SP2',
                zone: 'rawa-mulia',
                length: 2809.8,
                status: 'operasional',
                capacity: 3050,
                flow: 142,
                condition: 'baik-sekali',
                sedimentation: 9,
                lastUpdate: '2 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP5-RM',
                name: 'Saluran Primer SP5',
                zone: 'rawa-mulia',
                length: 1756.8,
                status: 'operasional',
                capacity: 2180,
                flow: 118,
                condition: 'baik',
                sedimentation: 14,
                lastUpdate: '2 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP6-RM',
                name: 'Saluran Primer SP6',
                zone: 'rawa-mulia',
                length: 1642.1,
                status: 'operasional',
                capacity: 2080,
                flow: 115,
                condition: 'baik',
                sedimentation: 23,
                lastUpdate: '3 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP4-RM',
                name: 'Saluran Primer SP4',
                zone: 'rawa-mulia',
                length: 1332.2,
                status: 'maintenance',
                capacity: 1750,
                flow: 82,
                condition: 'perlu-perhatian',
                sedimentation: 29,
                lastUpdate: 'Sedang berlangsung',
                type: 'primer'
            },
            {
                id: 'SIA-RM',
                name: 'Saluran Induk A',
                zone: 'rawa-mulia',
                length: 2249.7,
                status: 'operasional',
                capacity: 3420,
                flow: 155,
                condition: 'baik-sekali',
                sedimentation: 6,
                lastUpdate: '1 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP3-RM',
                name: 'Saluran Primer SP3',
                zone: 'rawa-mulia',
                length: 1175.8,
                status: 'operasional',
                capacity: 1890,
                flow: 105,
                condition: 'baik',
                sedimentation: 17,
                lastUpdate: '2 hari lalu',
                type: 'primer'
            },
            
            // Sri Raharja - Saluran Primer
            {
                id: 'SP3-SR',
                name: 'Saluran Primer SP3',
                zone: 'sri-raharja',
                length: 3001.7,
                status: 'operasional',
                capacity: 3280,
                flow: 158,
                condition: 'baik-sekali',
                sedimentation: 6,
                lastUpdate: '12 jam lalu',
                type: 'primer'
            },
            {
                id: 'SP7-SR',
                name: 'Saluran Primer SP7',
                zone: 'sri-raharja',
                length: 1170.9,
                status: 'operasional',
                capacity: 1850,
                flow: 102,
                condition: 'baik',
                sedimentation: 16,
                lastUpdate: '3 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP2-SR',
                name: 'Saluran Primer SP2',
                zone: 'sri-raharja',
                length: 1847.9,
                status: 'operasional',
                capacity: 2280,
                flow: 125,
                condition: 'baik',
                sedimentation: 22,
                lastUpdate: '2 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP4-SR',
                name: 'Saluran Primer SP4',
                zone: 'sri-raharja',
                length: 2308.2,
                status: 'operasional',
                capacity: 2650,
                flow: 138,
                condition: 'baik-sekali',
                sedimentation: 8,
                lastUpdate: '1 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP6-SR',
                name: 'Saluran Primer SP6',
                zone: 'sri-raharja',
                length: 1152.1,
                status: 'operasional',
                capacity: 1750,
                flow: 98,
                condition: 'baik',
                sedimentation: 15,
                lastUpdate: '4 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP1-SR',
                name: 'Saluran Primer SP1',
                zone: 'sri-raharja',
                length: 1854.2,
                status: 'operasional',
                capacity: 2120,
                flow: 112,
                condition: 'baik',
                sedimentation: 19,
                lastUpdate: '2 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP5-SR',
                name: 'Saluran Primer SP5',
                zone: 'sri-raharja',
                length: 3580.5,
                status: 'operasional',
                capacity: 3850,
                flow: 172,
                condition: 'baik-sekali',
                sedimentation: 4,
                lastUpdate: '12 jam lalu',
                type: 'primer'
            },
            
            // Sumber Sari - Saluran Primer
            {
                id: 'SP1-SS',
                name: 'Saluran Primer SP1',
                zone: 'sumber-sari',
                length: 2812.5,
                status: 'operasional',
                capacity: 3150,
                flow: 152,
                condition: 'baik-sekali',
                sedimentation: 7,
                lastUpdate: '1 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP2-SS',
                name: 'Saluran Primer SP2',
                zone: 'sumber-sari',
                length: 3199.7,
                status: 'operasional',
                capacity: 3420,
                flow: 165,
                condition: 'baik-sekali',
                sedimentation: 5,
                lastUpdate: '12 jam lalu',
                type: 'primer'
            },
            {
                id: 'SP3-SS',
                name: 'Saluran Primer SP3',
                zone: 'sumber-sari',
                length: 3199.9,
                status: 'operasional',
                capacity: 3380,
                flow: 163,
                condition: 'baik-sekali',
                sedimentation: 6,
                lastUpdate: '1 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP4-SS',
                name: 'Saluran Primer SP4',
                zone: 'sumber-sari',
                length: 3199.2,
                status: 'operasional',
                capacity: 3350,
                flow: 160,
                condition: 'baik-sekali',
                sedimentation: 8,
                lastUpdate: '2 hari lalu',
                type: 'primer'
            },
            {
                id: 'SP5-SS',
                name: 'Saluran Primer SP5',
                zone: 'sumber-sari',
                length: 4007.3,
                status: 'operasional',
                capacity: 4200,
                flow: 182,
                condition: 'baik-sekali',
                sedimentation: 3,
                lastUpdate: '8 jam lalu',
                type: 'primer'
            },
            
            // Sebakung Makmur - Saluran Primer
            {
                id: 'SP5-SM',
                name: 'Saluran Primer SP5',
                zone: 'sebakung-makmur',
                length: 2419.7,
                status: 'operasional',
                capacity: 2850,
                flow: 142,
                condition: 'baik-sekali',
                sedimentation: 9,
                lastUpdate: '6 jam lalu',
                type: 'primer'
            },
            {
                id: 'SP7-SM',
                name: 'Saluran Primer SP7',
                zone: 'sebakung-makmur',
                length: 2870.9,
                status: 'operasional',
                capacity: 3100,
                flow: 158,
                condition: 'baik-sekali',
                sedimentation: 4,
                lastUpdate: '4 jam lalu',
                type: 'primer'
            },
            {
                id: 'SP10-SM',
                name: 'Saluran Primer SP10',
                zone: 'sebakung-makmur',
                length: 2495.1,
                status: 'operasional',
                capacity: 2920,
                flow: 148,
                condition: 'baik-sekali',
                sedimentation: 6,
                lastUpdate: '3 jam lalu',
                type: 'primer'
            },
            {
                id: 'SP6-SM',
                name: 'Saluran Primer SP6',
                zone: 'sebakung-makmur',
                length: 2410.0,
                status: 'operasional',
                capacity: 2800,
                flow: 140,
                condition: 'baik-sekali',
                sedimentation: 7,
                lastUpdate: '5 jam lalu',
                type: 'primer'
            },
            
            // === SALURAN SEKUNDER ===
            // Sebakung Jaya - Saluran Sekunder
            {
                id: 'SS5-SJ',
                name: 'Saluran Sekunder SS5',
                zone: 'sebakung-jaya',
                length: 892.9,
                status: 'operasional',
                capacity: 1450,
                flow: 87,
                condition: 'baik',
                sedimentation: 16,
                lastUpdate: '2 hari lalu',
                type: 'sekunder'
            },
            {
                id: 'SS2-SJ',
                name: 'Saluran Sekunder SS2',
                zone: 'sebakung-jaya',
                length: 1683.9,
                status: 'operasional',
                capacity: 1280,
                flow: 82,
                condition: 'baik',
                sedimentation: 13,
                lastUpdate: '3 hari lalu',
                type: 'sekunder'
            },
            {
                id: 'SS4-SJ',
                name: 'Saluran Sekunder SS4',
                zone: 'sebakung-jaya',
                length: 801.1,
                status: 'perlu-perhatian',
                capacity: 1120,
                flow: 68,
                condition: 'perlu-pembersihan',
                sedimentation: 58,
                lastUpdate: '1 minggu lalu',
                type: 'sekunder'
            },
            {
                id: 'SS6-SJ',
                name: 'Saluran Sekunder SS6',
                zone: 'sebakung-jaya',
                length: 436.5,
                status: 'operasional',
                capacity: 1350,
                flow: 84,
                condition: 'baik',
                sedimentation: 17,
                lastUpdate: '2 hari lalu',
                type: 'sekunder'
            },
            {
                id: 'SS1-SJ',
                name: 'Saluran Sekunder SS1',
                zone: 'sebakung-jaya',
                length: 803.5,
                status: 'operasional',
                capacity: 1580,
                flow: 92,
                condition: 'baik',
                sedimentation: 12,
                lastUpdate: '1 hari lalu',
                type: 'sekunder'
            },
            {
                id: 'SS3-SJ',
                name: 'Saluran Sekunder SS3',
                zone: 'sebakung-jaya',
                length: 792.2,
                status: 'operasional',
                capacity: 1420,
                flow: 89,
                condition: 'baik',
                sedimentation: 24,
                lastUpdate: '3 hari lalu',
                type: 'sekunder'
            },
            {
                id: 'SS7-SJ',
                name: 'Saluran Sekunder SS7',
                zone: 'sebakung-jaya',
                length: 437.3,
                status: 'operasional',
                capacity: 1380,
                flow: 86,
                condition: 'baik',
                sedimentation: 15,
                lastUpdate: '2 hari lalu',
                type: 'sekunder'
            },
            
            // Rawa Mulia - Saluran Sekunder
            {
                id: 'SS4-RM',
                name: 'Saluran Sekunder SS4',
                zone: 'rawa-mulia',
                length: 937.2,
                status: 'operasional',
                capacity: 1680,
                flow: 95,
                condition: 'baik',
                sedimentation: 18,
                lastUpdate: '3 hari lalu',
                type: 'sekunder'
            },
            {
                id: 'SS3-RM',
                name: 'Saluran Sekunder SS3',
                zone: 'rawa-mulia',
                length: 779.8,
                status: 'operasional',
                capacity: 1420,
                flow: 88,
                condition: 'baik',
                sedimentation: 21,
                lastUpdate: '4 hari lalu',
                type: 'sekunder'
            },
            {
                id: 'SS5-RM',
                name: 'Saluran Sekunder SS5',
                zone: 'rawa-mulia',
                length: 1964.0,
                status: 'operasional',
                capacity: 1950,
                flow: 108,
                condition: 'baik',
                sedimentation: 16,
                lastUpdate: '1 hari lalu',
                type: 'sekunder'
            },
            {
                id: 'SS2-RM',
                name: 'Saluran Sekunder SS2',
                zone: 'rawa-mulia',
                length: 785.0,
                status: 'perlu-perhatian',
                capacity: 1280,
                flow: 65,
                condition: 'perlu-pembersihan',
                sedimentation: 52,
                lastUpdate: '1 minggu lalu',
                type: 'sekunder'
            },
            {
                id: 'SS1-RM',
                name: 'Saluran Sekunder SS1',
                zone: 'rawa-mulia',
                length: 924.6,
                status: 'operasional',
                capacity: 1520,
                flow: 91,
                condition: 'baik',
                sedimentation: 19,
                lastUpdate: '2 hari lalu',
                type: 'sekunder'
            },
            {
                id: 'SS6-RM',
                name: 'Saluran Sekunder SS6',
                zone: 'rawa-mulia',
                length: 940.0,
                status: 'operasional',
                capacity: 1580,
                flow: 94,
                condition: 'baik',
                sedimentation: 25,
                lastUpdate: '3 hari lalu',
                type: 'sekunder'
            },
            
            // Sri Raharja - Saluran Sekunder
            {
                id: 'SS2-SR',
                name: 'Saluran Sekunder SS2',
                zone: 'sri-raharja',
                length: 716.9,
                status: 'operasional',
                capacity: 1380,
                flow: 85,
                condition: 'baik',
                sedimentation: 18,
                lastUpdate: '2 hari lalu',
                type: 'sekunder'
            },
            {
                id: 'SS4-SR',
                name: 'Saluran Sekunder SS4',
                zone: 'sri-raharja',
                length: 717.0,
                status: 'operasional',
                capacity: 1350,
                flow: 83,
                condition: 'baik',
                sedimentation: 26,
                lastUpdate: '3 hari lalu',
                type: 'sekunder'
            },
            {
                id: 'SS1-SR',
                name: 'Saluran Sekunder SS1',
                zone: 'sri-raharja',
                length: 856.7,
                status: 'operasional',
                capacity: 1480,
                flow: 90,
                condition: 'baik',
                sedimentation: 17,
                lastUpdate: '3 hari lalu',
                type: 'sekunder'
            },
            {
                id: 'SS3-SR',
                name: 'Saluran Sekunder SS3',
                zone: 'sri-raharja',
                length: 759.9,
                status: 'perlu-perhatian',
                capacity: 1250,
                flow: 72,
                condition: 'perlu-pembersihan',
                sedimentation: 48,
                lastUpdate: '1 minggu lalu',
                type: 'sekunder'
            },
            {
                id: 'SS7-SR',
                name: 'Saluran Sekunder SS7',
                zone: 'sri-raharja',
                length: 830.3,
                status: 'maintenance',
                capacity: 1180,
                flow: 75,
                condition: 'perlu-perhatian',
                sedimentation: 31,
                lastUpdate: 'Sedang berlangsung',
                type: 'sekunder'
            },
            {
                id: 'SS5-SR',
                name: 'Saluran Sekunder SS5',
                zone: 'sri-raharja',
                length: 754.5,
                status: 'operasional',
                capacity: 1320,
                flow: 86,
                condition: 'baik',
                sedimentation: 23,
                lastUpdate: '2 hari lalu',
                type: 'sekunder'
            },
            
            // Sumber Sari - Saluran Sekunder
            {
                id: 'SS3-SS',
                name: 'Saluran Sekunder SS3',
                zone: 'sumber-sari',
                length: 706.4,
                status: 'operasional',
                capacity: 1320,
                flow: 81,
                condition: 'baik',
                sedimentation: 19,
                lastUpdate: '3 hari lalu',
                type: 'sekunder'
            },
            {
                id: 'SS2-SS',
                name: 'Saluran Sekunder SS2',
                zone: 'sumber-sari',
                length: 818.6,
                status: 'operasional',
                capacity: 1480,
                flow: 92,
                condition: 'baik',
                sedimentation: 16,
                lastUpdate: '2 hari lalu',
                type: 'sekunder'
            },
            {
                id: 'SS4-SS',
                name: 'Saluran Sekunder SS4',
                zone: 'sumber-sari',
                length: 721.7,
                status: 'perlu-perhatian',
                capacity: 1180,
                flow: 68,
                condition: 'perlu-pembersihan',
                sedimentation: 51,
                lastUpdate: '1 minggu lalu',
                type: 'sekunder'
            },
            
            // Sebakung Makmur - Saluran Sekunder
            {
                id: 'SS1-SM',
                name: 'Saluran Sekunder SS1',
                zone: 'sebakung-makmur',
                length: 829.8,
                status: 'operasional',
                capacity: 1420,
                flow: 78,
                condition: 'baik',
                sedimentation: 32,
                lastUpdate: '2 hari lalu',
                type: 'sekunder'
            },
            
            // === SALURAN TERSIER (Sample data for demonstration) ===
            {
                id: 'ST-01',
                name: 'Saluran Tersier ST1',
                zone: 'sebakung-jaya',
                length: 425,
                status: 'operasional',
                capacity: 450,
                flow: 280,
                condition: 'baik',
                sedimentation: 18,
                lastUpdate: '2 hari lalu',
                type: 'tersier'
            },
            {
                id: 'ST-02',
                name: 'Saluran Tersier ST2',
                zone: 'petiku',
                length: 312,
                status: 'operasional',
                capacity: 380,
                flow: 250,
                condition: 'baik-sekali',
                sedimentation: 12,
                lastUpdate: '1 hari lalu',
                type: 'tersier'
            },
            {
                id: 'ST-03',
                name: 'Saluran Tersier ST3',
                zone: 'maruat',
                length: 558,
                status: 'kritis',
                capacity: 520,
                flow: 180,
                condition: 'rusak',
                sedimentation: 72,
                lastUpdate: '2 minggu lalu',
                type: 'tersier'
            },
            
            // === PINTU AIR (Sample data for demonstration) ===
            {
                id: 'PA-01',
                name: 'Pintu Air PA-01 (Otomatis)',
                zone: 'sebakung-jaya',
                length: 0,
                status: 'operasional',
                capacity: 850,
                flow: 720,
                condition: 'baik-sekali',
                sedimentation: 5,
                lastUpdate: '12 jam lalu',
                type: 'pintu'
            },
            {
                id: 'PA-02',
                name: 'Pintu Air PA-02 (Manual)',
                zone: 'rawa-mulia',
                length: 0,
                status: 'operasional',
                capacity: 650,
                flow: 580,
                condition: 'baik',
                sedimentation: 8,
                lastUpdate: '1 hari lalu',
                type: 'pintu'
            },
            {
                id: 'PA-03',
                name: 'Pintu Air PA-03 (Otomatis)',
                zone: 'sri-raharja',
                length: 0,
                status: 'maintenance',
                capacity: 750,
                flow: 0,
                condition: 'perlu-perhatian',
                sedimentation: 22,
                lastUpdate: 'Sedang perbaikan',
                type: 'pintu'
            },
            {
                id: 'PA-04',
                name: 'Pintu Air PA-04 (Manual)',
                zone: 'sumber-sari',
                length: 0,
                status: 'operasional',
                capacity: 550,
                flow: 480,
                condition: 'baik',
                sedimentation: 11,
                lastUpdate: '6 jam lalu',
                type: 'pintu'
            }
        ];
        
        // Debug: Log some sample data
        console.log(`Loaded ${this.infrastructureData.length} infrastructure items`);
        if (this.infrastructureData.length > 0) {
            console.log('First item:', this.infrastructureData[0]);
            console.log('Types found:', [...new Set(this.infrastructureData.map(item => item.type))]);
        }
        
        // Initialize with primer data
        this.applyFilters();
    }

    updateTabCounts() {
        const counts = {
            primer: this.infrastructureData.filter(item => item.type === 'primer').length,
            sekunder: this.infrastructureData.filter(item => item.type === 'sekunder').length,
            tersier: this.infrastructureData.filter(item => item.type === 'tersier').length,
            pintu: this.infrastructureData.filter(item => item.type === 'pintu').length
        };

        console.log('Tab counts:', counts);

        const tabElements = document.querySelectorAll('.infra-tab .tab-count');
        console.log(`Found ${tabElements.length} tab count elements`);
        
        if (tabElements.length >= 4) {
            tabElements[0].textContent = counts.primer;   // Primer
            tabElements[1].textContent = counts.sekunder; // Sekunder
            tabElements[2].textContent = counts.tersier;  // Tersier
            tabElements[3].textContent = counts.pintu;    // Pintu Air
            console.log('Tab counts updated successfully');
        } else {
            console.warn('Not enough tab count elements found, retrying in 200ms...');
            setTimeout(() => this.updateTabCounts(), 200);
        }
    }

    populateMaintenanceSchedule() {
        const maintenanceList = document.getElementById('maintenanceList');
        if (!maintenanceList) return;

        const schedules = [
            {
                date: '31 Okt',
                title: 'Pembersihan Sedimen',
                location: 'Saluran Primer A1 Km 12.5 - 15.2',
                priority: 'urgent'
            },
            {
                date: '2 Nov',
                title: 'Kalibrasi Pintu Otomatis',
                location: 'PA-08 Stasiun Pemompaan 2',
                priority: 'scheduled'
            },
            {
                date: '4 Nov',
                title: 'Inspeksi Rutin Pintu Manual',
                location: 'Zona C 15 Lokasi',
                priority: 'scheduled'
            }
        ];

        maintenanceList.innerHTML = schedules.map(schedule => `
            <div class="maintenance-item ${schedule.priority}">
                <div class="maintenance-date">${schedule.date}</div>
                <div class="maintenance-content">
                    <h4>${schedule.title}</h4>
                    <p>${schedule.location}</p>
                </div>
                <div class="maintenance-priority ${schedule.priority}">
                    ${schedule.priority === 'urgent' ? 'URGENT' : 'TERJADWAL'}
                </div>
            </div>
        `).join('');
    }

    populateGateControls() {
        const gateControls = document.getElementById('gateControls');
        if (!gateControls) return;

        const gates = [
            {
                id: 'PA-01',
                name: 'Pintu Air Utama PA-01',
                location: 'Saluran Primer A - Km 12.5',
                position: 75
            },
            {
                id: 'PA-08',
                name: 'Pintu Air PA-08',
                location: 'Saluran Sekunder B1 - Km 8.2',
                position: 45
            },
            {
                id: 'PA-15',
                name: 'Pintu Air PA-15',
                location: 'Saluran Tersier C2 - Km 4.1',
                position: 0,
                status: 'maintenance'
            }
        ];

        gateControls.innerHTML = gates.map(gate => `
            <div class="gate-control-item ${gate.status || 'operational'}">
                <div class="gate-info">
                    <h4>${gate.name}</h4>
                    <p>${gate.location}</p>
                    ${gate.status === 'maintenance' ? 
                        '<div class="maintenance-notice">Maintenance<br><small>Estimasi selesai: 2 jam</small></div>' :
                        `<div class="gate-position">Posisi: ${gate.position}%</div>`
                    }
                </div>
                <div class="gate-controls-actions">
                    ${gate.status !== 'maintenance' ? `
                        <div class="position-slider">
                            <input type="range" min="0" max="100" value="${gate.position}" 
                                   onchange="InfrastructureManager.updateGatePosition('${gate.id}', this.value)">
                        </div>
                    ` : ''}
                </div>
            </div>
        `).join('');
    }

    populateInfrastructureAlerts() {
        const alertsList = document.getElementById('infrastructureAlerts');
        if (!alertsList) return;

        const alerts = [
            {
                type: 'Sedimentasi Tinggi',
                message: 'Saluran B2 mencapai 67% - perlu pembersihan segera',
                time: '15 menit lalu',
                level: 'critical'
            },
            {
                type: 'Maintenance Scheduled',
                message: 'Pintu Air PA-08 dijadwalkan maintenance besok',
                time: '2 jam lalu',
                level: 'warning'
            },
            {
                type: 'Kalibrasi Selesai',
                message: 'Sensor tinggi air zona A berhasil dikalibrasi',
                time: '4 jam lalu',
                level: 'info'
            },
            {
                type: 'Cuaca Alert',
                message: 'Prediksi hujan lebat 2 hari ke depan',
                time: '6 jam lalu',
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

    getAlertIcon(level) {
        const icons = {
            critical: 'fa-exclamation-triangle',
            warning: 'fa-exclamation',
            info: 'fa-info-circle'
        };
        return icons[level] || 'fa-bell';
    }

    renderTable() {
        const tbody = document.getElementById('infrastructureTableBody');
        if (!tbody) {
            console.warn('Table body element not found, retrying in 100ms...');
            setTimeout(() => this.renderTable(), 100);
            return;
        }

        console.log(`Current tab: ${this.currentTab}`);
        console.log(`Total filtered data: ${this.filteredData.length}`);
        
        if (this.filteredData.length === 0) {
            console.warn('No filtered data available');
            tbody.innerHTML = '<tr><td colspan="11" style="text-align: center; padding: 2rem;">Tidak ada data yang tersedia</td></tr>';
            this.updatePagination();
            return;
        }

        console.log(`Rendering table with ${this.filteredData.length} filtered items (current tab: ${this.currentTab})`);
        
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const pageData = this.filteredData.slice(startIndex, endIndex);

        // Group data by zone for better organization
        const groupedData = this.groupDataByZone(pageData);
        
        let tableHTML = '';
        Object.keys(groupedData).forEach(zoneName => {
            const zoneItems = groupedData[zoneName];
            
            // Calculate zone statistics
            const zoneStats = this.calculateZoneStats(zoneItems);
            
            // Add zone header row
            tableHTML += `
                <tr class="zone-header">
                    <td colspan="11" class="zone-header-cell">
                        <i class="fas fa-map-marker-alt"></i>
                        <strong>${this.getZoneDisplayName(zoneName)}</strong>
                        <span class="zone-stats">
                            ${zoneItems.length} ${this.getInfrastructureTypeText()} | 
                            Operasional: ${zoneStats.operational} | 
                            Maintenance: ${zoneStats.maintenance} | 
                            Perlu Perhatian: ${zoneStats.needsAttention}
                        </span>
                    </td>
                </tr>
            `;
            
            // Add items for this zone
            zoneItems.forEach(item => {
                tableHTML += `
                    <tr class="status-${this.getStatusClass(item.status)}">
                        <td>${item.id}</td>
                        <td>${item.name}</td>
                        <td><span class="location-badge ${item.zone}">${this.getZoneDisplayName(item.zone)}</span></td>
                        <td>${item.length.toLocaleString('id-ID')}</td>
                        <td><span class="status-badge ${item.status}">${this.getStatusText(item.status)}</span></td>
                        <td>${item.capacity.toLocaleString('id-ID')}</td>
                        <td>${item.flow}</td>
                        <td><span class="condition ${this.getConditionClass(item.condition)}">${this.getConditionText(item.condition)}</span></td>
                        <td><span class="sediment ${this.getSedimentationClass(item.sedimentation)}">${this.getSedimentationText(item.sedimentation)}</span></td>
                        <td>${item.lastUpdate}</td>
                        <td>
                            <div class="action-buttons">
                                <button class="btn-action view" title="Lihat Detail" data-action="view" data-id="${item.id}">
                                    <i class="fas fa-eye"></i>
                                </button>
                                <button class="btn-action edit" title="Edit" data-action="edit" data-id="${item.id}">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button class="btn-action maintenance ${item.status === 'maintenance' ? 'active' : ''}" title="${item.status === 'maintenance' ? 'Maintenance Active' : 'Schedule Maintenance'}" data-action="maintenance" data-id="${item.id}">
                                    <i class="fas fa-tools"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `;
            });
        });
        
        tbody.innerHTML = tableHTML;

        this.updatePagination();
        
        // Re-setup action button listeners for newly rendered content
        this.setupActionButtonListeners();
    }

    getStatusText(status) {
        const statusMap = {
            'operasional': 'Operasional',
            'maintenance': 'Maintenance',
            'perlu-perhatian': 'Perlu Perhatian',
            'kritis': 'Kritis'
        };
        return statusMap[status] || status;
    }

    getConditionText(condition) {
        const conditionMap = {
            'baik-sekali': 'Baik Sekali',
            'baik': 'Baik',
            'perlu-perhatian': 'Perlu Perhatian',
            'perlu-pembersihan': 'Perlu Pembersihan'
        };
        return conditionMap[condition] || condition;
    }

    getSedimentationLevel(percentage) {
        if (percentage < 15) return 'low';
        if (percentage < 30) return 'medium';
        return 'high';
    }

    getZoneDisplayName(zone) {
        const zoneMap = {
            'sebakung-jaya': 'Sebakung Jaya',
            'rawa-mulia': 'Rawa Mulia',
            'sri-raharja': 'Sri Raharja',
            'sumber-sari': 'Sumber Sari',
            'sebakung-makmur': 'Sebakung Makmur',
            'petiku': 'Petiku',
            'maruat': 'Maruat'
        };
        return zoneMap[zone] || zone;
    }

    getStatusClass(status) {
        const statusClassMap = {
            'operasional': 'good',
            'maintenance': 'maintenance',
            'perlu-perhatian': 'warning',
            'kritis': 'critical'
        };
        return statusClassMap[status] || 'unknown';
    }

    getConditionClass(condition) {
        const conditionClassMap = {
            'baik-sekali': 'excellent',
            'baik': 'good',
            'perlu-perhatian': 'warning',
            'perlu-pembersihan': 'warning'
        };
        return conditionClassMap[condition] || 'unknown';
    }

    getSedimentationClass(percentage) {
        if (percentage < 15) return 'low';
        if (percentage < 35) return 'medium';
        return 'high';
    }

    getSedimentationText(percentage) {
        let level = 'Rendah';
        if (percentage >= 35) level = 'Tinggi';
        else if (percentage >= 15) level = 'Sedang';
        
        return `${level} (${percentage}%)`;
    }

    groupDataByZone(data) {
        const grouped = {};
        data.forEach(item => {
            if (!grouped[item.zone]) {
                grouped[item.zone] = [];
            }
            grouped[item.zone].push(item);
        });
        
        // Sort zones alphabetically
        const sortedGrouped = {};
        Object.keys(grouped).sort().forEach(zone => {
            sortedGrouped[zone] = grouped[zone];
        });
        
        return sortedGrouped;
    }

    getInfrastructureTypeText() {
        const typeMap = {
            'primer': 'Saluran Primer',
            'sekunder': 'Saluran Sekunder', 
            'tersier': 'Saluran Tersier',
            'pintu': 'Pintu Air'
        };
        return typeMap[this.currentTab] || this.currentTab;
    }

    calculateZoneStats(zoneItems) {
        return {
            operational: zoneItems.filter(item => item.status === 'operasional').length,
            maintenance: zoneItems.filter(item => item.status === 'maintenance').length,
            needsAttention: zoneItems.filter(item => item.status === 'perlu-perhatian').length,
            critical: zoneItems.filter(item => item.status === 'kritis').length
        };
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Setup tab click handlers
        const tabButtons = document.querySelectorAll('.infra-tab');
        tabButtons.forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                const tabName = tab.getAttribute('data-tab');
                console.log(`Tab clicked: ${tabName}`);
                this.switchTab(tabName);
            });
        });
        
        // Setup filter change handlers
        const zoneFilter = document.getElementById('filterZone');
        const statusFilter = document.getElementById('filterStatus');
        
        if (zoneFilter) {
            zoneFilter.addEventListener('change', () => {
                console.log('Zone filter changed');
                this.applyFilters();
            });
        }
        
        if (statusFilter) {
            statusFilter.addEventListener('change', () => {
                console.log('Status filter changed');
                this.applyFilters();
            });
        }
        
        // Setup pagination handlers
        const prevBtn = document.getElementById('prevPage');
        const nextBtn = document.getElementById('nextPage');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Previous page clicked');
                this.previousPage();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Next page clicked');
                this.nextPage();
            });
        }
        
        // Setup action button handlers (using event delegation)
        const tableContainer = document.querySelector('.table-container');
        if (tableContainer) {
            tableContainer.addEventListener('click', (e) => {
                const actionBtn = e.target.closest('.btn-action');
                if (actionBtn) {
                    e.preventDefault();
                    const action = actionBtn.getAttribute('data-action');
                    const itemId = actionBtn.getAttribute('data-id');
                    
                    console.log(`Action clicked: ${action} for item ${itemId}`);
                    
                    switch (action) {
                        case 'view':
                            this.viewDetail(itemId);
                            break;
                        case 'edit':
                            this.editItem(itemId);
                            break;
                        case 'maintenance':
                            this.scheduleMaintenance(itemId);
                            break;
                    }
                }
            });
        }
        
        console.log('Event listeners setup complete');
    }

    setupActionButtonListeners() {
        // This method is called after each table render to ensure action buttons work
        // Event delegation is already setup in setupEventListeners(), so this is just for logging
        console.log('Action button listeners ready');
    }

    applyFilters() {
        const zoneFilter = document.getElementById('filterZone')?.value || '';
        const statusFilter = document.getElementById('filterStatus')?.value || '';

        console.log(`Applying filters - Tab: ${this.currentTab}, Zone: ${zoneFilter}, Status: ${statusFilter}`);
        console.log(`Total infrastructure data: ${this.infrastructureData.length}`);

        // Debug: Show data types available
        const dataTypes = this.infrastructureData.reduce((acc, item) => {
            if (!acc[item.type]) acc[item.type] = 0;
            acc[item.type]++;
            return acc;
        }, {});
        console.log('Available data types:', dataTypes);

        this.filteredData = this.infrastructureData.filter(item => {
            // Filter by tab (infrastructure type) using the type field
            const typeMatch = item.type === this.currentTab;
            
            const matchesZone = !zoneFilter || item.zone === zoneFilter;
            const matchesStatus = !statusFilter || item.status === statusFilter;
            
            const matches = typeMatch && matchesZone && matchesStatus;
            
            // Debug log for first few items
            if (this.infrastructureData.indexOf(item) < 3) {
                console.log(`Item ${item.id}: type=${item.type}, matches=${matches}, typeMatch=${typeMatch}`);
            }
            
            return matches;
        });

        console.log(`Filtered data result: ${this.filteredData.length} items for tab "${this.currentTab}"`);
        
        // Group and sort filtered data by zone for better organization
        this.filteredData.sort((a, b) => {
            // First sort by zone
            if (a.zone !== b.zone) {
                return a.zone.localeCompare(b.zone);
            }
            // Then sort by ID
            return a.id.localeCompare(b.id);
        });
        
        this.currentPage = 1;
        this.renderTable();
    }

    updatePagination() {
        const totalPages = Math.max(1, Math.ceil(this.filteredData.length / this.itemsPerPage));
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = Math.min(startIndex + this.itemsPerPage, this.filteredData.length);

        console.log(`Updating pagination - Page ${this.currentPage}/${totalPages}, Items ${startIndex + 1}-${endIndex}/${this.filteredData.length}`);

        const showingStart = document.getElementById('showingStart');
        const showingEnd = document.getElementById('showingEnd');
        const totalRows = document.getElementById('totalRows');
        const currentPageEl = document.getElementById('currentPage');
        const totalPagesEl = document.getElementById('totalPages');
        const prevBtn = document.getElementById('prevPage');
        const nextBtn = document.getElementById('nextPage');

        if (showingStart) showingStart.textContent = this.filteredData.length > 0 ? startIndex + 1 : 0;
        if (showingEnd) showingEnd.textContent = endIndex;
        if (totalRows) totalRows.textContent = this.filteredData.length;
        if (currentPageEl) currentPageEl.textContent = this.currentPage;
        if (totalPagesEl) totalPagesEl.textContent = totalPages;

        if (prevBtn) {
            prevBtn.disabled = this.currentPage === 1;
            prevBtn.style.opacity = prevBtn.disabled ? '0.5' : '1';
        }
        if (nextBtn) {
            nextBtn.disabled = this.currentPage >= totalPages;
            nextBtn.style.opacity = nextBtn.disabled ? '0.5' : '1';
        }
    }

    // Navigation methods
    previousPage() {
        console.log(`Previous page requested - Current: ${this.currentPage}`);
        if (this.currentPage > 1) {
            this.currentPage--;
            console.log(`Moving to page ${this.currentPage}`);
            this.renderTable();
        } else {
            console.log('Already at first page');
        }
    }

    nextPage() {
        const totalPages = Math.max(1, Math.ceil(this.filteredData.length / this.itemsPerPage));
        console.log(`Next page requested - Current: ${this.currentPage}, Total: ${totalPages}`);
        if (this.currentPage < totalPages) {
            this.currentPage++;
            console.log(`Moving to page ${this.currentPage}`);
            this.renderTable();
        } else {
            console.log('Already at last page');
        }
    }

    // Action methods
    refreshPerformance() {
        console.log('Refreshing performance data...');
        // Implement performance refresh logic
    }

    emergencyDrainage() {
        console.log('Emergency drainage activated...');
        // Implement emergency drainage logic
    }

    showSchedule() {
        console.log('Showing maintenance schedule...');
        // Implement schedule display logic
    }

    downloadReport() {
        console.log('Downloading infrastructure report...');
        // Implement download logic
    }

    runAutomaticScenario() {
        console.log('Running automatic scenario...');
        // Implement automatic scenario logic
    }

    emergencyStop() {
        console.log('Emergency stop activated...');
        // Implement emergency stop logic
    }

    updateGatePosition(gateId, position) {
        console.log(`Updating gate ${gateId} to position ${position}%`);
        // Implement gate position update logic
    }

    exportData() {
        console.log('Exporting infrastructure data...');
        // Implement data export logic
    }

    viewDetail(id) {
        console.log(`Viewing detail for ${id}`);
        // Implement detail view logic
    }

    editItem(id) {
        console.log(`Editing item ${id}`);
        // Implement edit logic
    }

    scheduleMaintenance(id) {
        console.log(`Scheduling maintenance for ${id}`);
        // Implement maintenance scheduling logic
    }

    showAllAlerts() {
        console.log('Showing all alerts...');
        // Implement show all alerts logic
    }
}

// Export to global scope
window.InfrastructurePageContent = InfrastructurePageContent;
window.InfrastructureManager = null; // Will be initialized when DOM is ready

// Initialize function to be called when DOM is ready
window.initializeInfrastructureManager = function() {
    if (!window.InfrastructureManager) {
        window.InfrastructureManager = new InfrastructureManager();
        console.log('Infrastructure Manager initialized successfully');
    }
};

// Debug function to manually refresh data
window.refreshInfrastructureData = function() {
    if (window.InfrastructureManager) {
        console.log('Manually refreshing infrastructure data...');
        window.InfrastructureManager.applyFilters();
    } else {
        console.error('InfrastructureManager not initialized');
    }
};

// Debug function to check data
window.checkInfrastructureData = function() {
    if (window.InfrastructureManager) {
        console.log('Infrastructure data:', window.InfrastructureManager.infrastructureData);
        console.log('Filtered data:', window.InfrastructureManager.filteredData);
        console.log('Current tab:', window.InfrastructureManager.currentTab);
        
        // Show data breakdown by type
        const breakdown = {};
        window.InfrastructureManager.infrastructureData.forEach(item => {
            if (!breakdown[item.type]) breakdown[item.type] = 0;
            breakdown[item.type]++;
        });
        console.log('Data breakdown by type:', breakdown);
    } else {
        console.error('InfrastructureManager not initialized');
    }
};

// Debug function to manually switch tab
window.switchToTab = function(tabName) {
    if (window.InfrastructureManager) {
        console.log(`Manually switching to tab: ${tabName}`);
        window.InfrastructureManager.switchTab(tabName);
    } else {
        console.error('InfrastructureManager not initialized');
    }
};

// Debug function to test pagination
window.testPagination = function() {
    if (window.InfrastructureManager) {
        console.log('Testing pagination...');
        console.log('Current page:', window.InfrastructureManager.currentPage);
        console.log('Total filtered items:', window.InfrastructureManager.filteredData.length);
        console.log('Items per page:', window.InfrastructureManager.itemsPerPage);
        window.InfrastructureManager.nextPage();
    } else {
        console.error('InfrastructureManager not initialized');
    }
};

// Debug function to test filters
window.testFilters = function(zone, status) {
    if (window.InfrastructureManager) {
        console.log(`Testing filters - Zone: ${zone}, Status: ${status}`);
        const zoneSelect = document.getElementById('filterZone');
        const statusSelect = document.getElementById('filterStatus');
        
        if (zoneSelect && zone) zoneSelect.value = zone;
        if (statusSelect && status) statusSelect.value = status;
        
        window.InfrastructureManager.applyFilters();
    } else {
        console.error('InfrastructureManager not initialized');
    }
};

console.log('Infrastructure page module loaded successfully');