// Reports Page Content & Management
const ReportsPageContent = {
    getHTML: () => {
        return `
        <!-- Reports Overview Cards -->
        <section class="reports-overview">
            <div class="overview-grid">
                <div class="overview-card primary">
                    <div class="card-icon">
                        <i class="fas fa-calendar-alt"></i>
                    </div>
                    <div class="card-content">
                        <h3>Periode Laporan</h3>
                        <div class="metric-value">2024-2025 <span class="unit">Tahunan</span></div>
                    </div>
                </div>

                <div class="overview-card success">
                    <div class="card-icon">
                        <i class="fas fa-arrow-up"></i>
                    </div>
                    <div class="card-content">
                        <h3>Peningkatan Efisiensi</h3>
                        <div class="metric-value">+12.4% <span class="unit">YoY</span></div>
                    </div>
                </div>

                <div class="overview-card info">
                    <div class="card-icon">
                        <i class="fas fa-tint"></i>
                    </div>
                    <div class="card-content">
                        <h3>Penghematan Air</h3>
                        <div class="metric-value">18.2% <span class="unit">2025</span></div>
                    </div>
                </div>

                <div class="overview-card warning">
                    <div class="card-icon">
                        <i class="fas fa-seedling"></i>
                    </div>
                    <div class="card-content">
                        <h3>Produktivitas</h3>
                        <div class="metric-value">6.8 ton/ha <span class="unit">Avg</span></div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Main Comparison Report -->
        <section class="dashboard-card" style="margin-bottom: 1.5rem;">
            <div class="card-header">
                <h2><i class="fas fa-chart-bar"></i> Resume Perbandingan Kinerja Tahun 2024 vs 2025</h2>
                <div class="card-actions">
                    <button class="btn-icon" onclick="downloadReport('comparison', 'pdf')">
                        <i class="fas fa-file-pdf"></i>
                    </button>
                    <button class="btn-icon" onclick="downloadReport('comparison', 'excel')">
                        <i class="fas fa-file-excel"></i>
                    </button>
                </div>
            </div>
            <div class="card-content">
                
                <!-- Executive Summary -->
                <div style="background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%); padding: 1.5rem; border-radius: 2px; margin-bottom: 1.5rem; border-left: 4px solid #3b82f6;">
                    <h3 style="color: #1e3a8a; font-size: 1.1rem; margin: 0 0 1rem 0; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-bullseye"></i> Ringkasan Eksekutif
                    </h3>
                    <p style="color: #1e40af; font-size: 0.9rem; line-height: 1.6; margin: 0 0 1rem 0;">
                        Sistem Rawa Sebakung menunjukkan peningkatan signifikan pada tahun 2025 dengan efisiensi irigasi meningkat <strong>12.4%</strong>, 
                        produktivitas pertanian naik <strong>8.7%</strong>, dan optimalisasi penggunaan air mencapai <strong>18.2%</strong> penghematan. 
                        Akurasi prediksi NDVI meningkat dari 82.3% menjadi <strong>94.1%</strong>, mengindikasikan peningkatan kualitas monitoring tanaman.
                    </p>
                    
                    <!-- Main Metrics -->
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.25rem;">
                        <div style="background: white; padding: 0.75rem; border-radius: 2px; text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: 700; color: #16a34a;">94.1%</div>
                            <div style="font-size: 0.75rem; color: #6b7280;">Akurasi NDVI</div>
                        </div>
                        <div style="background: white; padding: 0.75rem; border-radius: 2px; text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: 700; color: #3b82f6;">6.8 ton/ha</div>
                            <div style="font-size: 0.75rem; color: #6b7280;">Produktivitas</div>
                        </div>
                        <div style="background: white; padding: 0.75rem; border-radius: 2px; text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: 700; color: #f59e0b;">2.8x</div>
                            <div style="font-size: 0.75rem; color: #6b7280;">Musim Tanam</div>
                        </div>
                    </div>

                    <!-- Strategi 608 Kementerian PU Metrics -->
                    <div style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); padding: 1rem; border-radius: 2px; border-left: 3px solid #16a34a;">
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem;">
                            <i class="fas fa-award" style="color: #16a34a;"></i>
                            <h4 style="color: #166534; font-size: 0.95rem; margin: 0;">Pencapaian Strategi 608 Kementerian PU</h4>
                        </div>
                        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
                            <div style="background: white; padding: 0.75rem; border-radius: 2px; border: 1px solid #bbf7d0;">
                                <div style="font-size: 0.7rem; color: #166534; font-weight: 600; margin-bottom: 0.25rem; text-transform: uppercase;">6 - Efisiensi Investasi</div>
                                <div style="font-size: 1.3rem; font-weight: 700; color: #16a34a; margin-bottom: 0.25rem;">92.8%</div>
                                <div style="font-size: 0.7rem; color: #6b7280;">Akurasi Prediksi</div>
                                <div style="font-size: 0.75rem; color: #166534; margin-top: 0.5rem; font-weight: 600;">-16.6%</div>
                                <div style="font-size: 0.65rem; color: #6b7280;">Penghematan Biaya</div>
                            </div>
                            <div style="background: white; padding: 0.75rem; border-radius: 2px; border: 1px solid #bbf7d0;">
                                <div style="font-size: 0.7rem; color: #166534; font-weight: 600; margin-bottom: 0.25rem; text-transform: uppercase;">0 - Pengentasan Kemiskinan</div>
                                <div style="font-size: 1.3rem; font-weight: 700; color: #16a34a; margin-bottom: 0.25rem;">88.5%</div>
                                <div style="font-size: 0.7rem; color: #6b7280;">Akurasi Prediksi</div>
                                <div style="font-size: 0.75rem; color: #166534; margin-top: 0.5rem; font-weight: 600;">5,485</div>
                                <div style="font-size: 0.65rem; color: #6b7280;">Peluang Kerja</div>
                            </div>
                            <div style="background: white; padding: 0.75rem; border-radius: 2px; border: 1px solid #bbf7d0;">
                                <div style="font-size: 0.7rem; color: #166534; font-weight: 600; margin-bottom: 0.25rem; text-transform: uppercase;">8 - Pertumbuhan Ekonomi</div>
                                <div style="font-size: 1.3rem; font-weight: 700; color: #16a34a; margin-bottom: 0.25rem;">92.7%</div>
                                <div style="font-size: 0.7rem; color: #6b7280;">Akurasi Prediksi</div>
                                <div style="font-size: 0.75rem; color: #166534; margin-top: 0.5rem; font-weight: 600;">+47.4%</div>
                                <div style="font-size: 0.65rem; color: #6b7280;">Pendapatan Petani</div>
                            </div>
                        </div>
                        <div style="margin-top: 0.75rem; padding: 0.5rem; background: white; border-radius: 2px; text-align: center; border: 1px solid #bbf7d0;">
                            <span style="font-size: 0.75rem; color: #6b7280;">Total Akurasi Strategi 608:</span>
                            <span style="font-size: 1rem; font-weight: 700; color: #16a34a; margin-left: 0.5rem;">91.3%</span>
                        </div>
                    </div>
                </div>

                <!-- 1. Efisiensi Irigasi -->
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: #1e3a8a; font-size: 1rem; margin: 0 0 1rem 0; padding-bottom: 0.5rem; border-bottom: 2px solid #e5e7eb; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-tint" style="color: #3b82f6;"></i> 1. Efisiensi Irigasi
                    </h3>
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem;">
                            <thead>
                                <tr style="background: #f3f4f6;">
                                    <th style="padding: 0.75rem; text-align: left; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Indikator</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2024</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2024</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2025</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2025</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Δ (%)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Debit Air (m³/det)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">8.5</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">7.8</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">8.2</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">8.4</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+7.7%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Efisiensi Distribusi (%)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">78%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">72%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">85%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">87.2%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+21.1%</td>
                                </tr>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Kebocoran Saluran (%)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">18%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">22%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">12%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">9.8%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">-55.5%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Waktu Operasi (jam/hari)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">16</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">14.5</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">18</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">19.2</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+32.4%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p style="font-size: 0.8rem; color: #6b7280; margin-top: 0.75rem; font-style: italic;">
                        <i class="fas fa-info-circle"></i> Efisiensi irigasi meningkat signifikan pada 2025 melalui perbaikan infrastruktur saluran dan otomasi sistem pintu air.
                    </p>
                </div>

                <!-- 2. Kinerja Saluran -->
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: #1e3a8a; font-size: 1rem; margin: 0 0 1rem 0; padding-bottom: 0.5rem; border-bottom: 2px solid #e5e7eb; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-water" style="color: #0ea5e9;"></i> 2. Kinerja Saluran Irigasi
                    </h3>
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem;">
                            <thead>
                                <tr style="background: #f3f4f6;">
                                    <th style="padding: 0.75rem; text-align: left; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Parameter</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2024</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2024</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2025</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2025</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Δ (%)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Kapasitas Aliran (m³/s)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">12.5</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">11.8</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">14.2</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">14.6</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+23.7%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Jangkauan Area (Ha)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">2,450</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">2,280</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">2,620</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">2,685</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+17.8%</td>
                                </tr>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Frekuensi Pemeliharaan (kali/tahun)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">6</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">8</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">4</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">3</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">-62.5%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Downtime (hari/tahun)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">15</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">22</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">10</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">6</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">-72.7%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p style="font-size: 0.8rem; color: #6b7280; margin-top: 0.75rem; font-style: italic;">
                        <i class="fas fa-info-circle"></i> Kinerja saluran meningkat drastis dengan program rehabilitasi dan monitoring real-time menggunakan sensor IoT.
                    </p>
                </div>

                <!-- 3. Optimalisasi Penggunaan Air -->
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: #1e3a8a; font-size: 1rem; margin: 0 0 1rem 0; padding-bottom: 0.5rem; border-bottom: 2px solid #e5e7eb; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-droplet" style="color: #06b6d4;"></i> 3. Optimalisasi Penggunaan Air
                    </h3>
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem;">
                            <thead>
                                <tr style="background: #f3f4f6;">
                                    <th style="padding: 0.75rem; text-align: left; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Aspek</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2024</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2024</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2025</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2025</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Δ (%)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Konsumsi Air (m³/Ha)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">18,500</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">19,200</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">16,800</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">15,700</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">-18.2%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Water Productivity (kg/m³)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">0.32</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">0.28</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">0.38</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">0.43</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+53.6%</td>
                                </tr>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Irrigation Efficiency (%)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">68%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">63%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">78%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">82.5%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+31.0%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Penghematan Biaya (Juta Rp)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">450</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">380</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">580</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">685</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+80.3%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p style="font-size: 0.8rem; color: #6b7280; margin-top: 0.75rem; font-style: italic;">
                        <i class="fas fa-info-circle"></i> Penerapan teknologi irigasi presisi dan sistem scheduling otomatis berkontribusi pada penghematan air yang signifikan.
                    </p>
                </div>

                <!-- 4. Maksimalisasi Musim Tanam -->
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: #1e3a8a; font-size: 1rem; margin: 0 0 1rem 0; padding-bottom: 0.5rem; border-bottom: 2px solid #e5e7eb; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-calendar-check" style="color: #16a34a;"></i> 4. Maksimalisasi Musim Tanam
                    </h3>
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem;">
                            <thead>
                                <tr style="background: #f3f4f6;">
                                    <th style="padding: 0.75rem; text-align: left; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Metrik</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2024</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2024</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2025</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2025</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Δ (%)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Indeks Pertanaman</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">2.4</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">2.2</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">2.7</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">2.8</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+27.3%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Area Tanam (Ha)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">2,380</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">2,185</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">2,550</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">2,650</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+21.3%</td>
                                </tr>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Produktivitas (ton/Ha)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">6.2</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">5.9</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">6.6</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">6.8</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+15.3%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Total Produksi (ton)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">14,756</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">12,892</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">16,830</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">18,020</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+39.8%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p style="font-size: 0.8rem; color: #6b7280; margin-top: 0.75rem; font-style: italic;">
                        <i class="fas fa-info-circle"></i> Peningkatan indeks pertanaman menjadi 2.8 memungkinkan petani melakukan hampir 3 kali tanam per tahun dengan hasil optimal.
                    </p>
                </div>

                <!-- 5. Akurasi NDVI -->
                <div style="margin-bottom: 1.5rem;">
                    <h3 style="color: #1e3a8a; font-size: 1rem; margin: 0 0 1rem 0; padding-bottom: 0.5rem; border-bottom: 2px solid #e5e7eb; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-satellite" style="color: #8b5cf6;"></i> 5. Akurasi Prediksi NDVI
                    </h3>
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem;">
                            <thead>
                                <tr style="background: #f3f4f6;">
                                    <th style="padding: 0.75rem; text-align: left; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Kategori</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2024</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2024</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2025</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2025</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Δ (%)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Akurasi Prediksi (%)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">85%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">82.3%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">92%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">94.1%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+14.3%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">RMSE (Root Mean Square Error)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">0.12</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">0.15</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">0.08</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">0.06</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">-60.0%</td>
                                </tr>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Deteksi Dini Stres (%)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">72%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">68%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">88%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">91.5%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+34.6%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Coverage Area (%)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">88%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">85%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">95%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">97.2%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+14.4%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p style="font-size: 0.8rem; color: #6b7280; margin-top: 0.75rem; font-style: italic;">
                        <i class="fas fa-info-circle"></i> Peningkatan akurasi NDVI didukung oleh satelit resolusi tinggi dan machine learning untuk analisis citra multispektral.
                    </p>
                </div>

                <!-- Key Insights & Recommendations -->
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 2rem;">
                    
                    <!-- Key Insights -->
                    <div style="background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%); padding: 1.25rem; border-radius: 2px; border-left: 4px solid #16a34a;">
                        <h3 style="color: #166534; font-size: 1rem; margin: 0 0 1rem 0; display: flex; align-items: center; gap: 0.5rem;">
                            <i class="fas fa-lightbulb"></i> Key Insights
                        </h3>
                        <ul style="margin: 0; padding-left: 1.25rem; color: #166534; font-size: 0.85rem; line-height: 1.8;">
                            <li>Efisiensi irigasi meningkat <strong>21.1%</strong> melalui rehabilitasi saluran</li>
                            <li>Penghematan air mencapai <strong>18.2%</strong> dengan sistem presisi</li>
                            <li>Produktivitas naik <strong>15.3%</strong> per hektar dibanding 2024</li>
                            <li>Indeks pertanaman meningkat menjadi <strong>2.8x</strong> per tahun</li>
                            <li>Akurasi NDVI mencapai <strong>94.1%</strong> dengan RMSE hanya 0.06</li>
                            <li>Total produksi meningkat <strong>39.8%</strong> menjadi 18,020 ton</li>
                        </ul>
                    </div>
                    
                    <!-- Recommendations -->
                    <div style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); padding: 1.25rem; border-radius: 2px; border-left: 4px solid #f59e0b;">
                        <h3 style="color: #92400e; font-size: 1rem; margin: 0 0 1rem 0; display: flex; align-items: center; gap: 0.5rem;">
                            <i class="fas fa-clipboard-list"></i> Rekomendasi 2026
                        </h3>
                        <ul style="margin: 0; padding-left: 1.25rem; color: #92400e; font-size: 0.85rem; line-height: 1.8;">
                            <li>Ekspansi sistem IoT untuk 100% coverage area</li>
                            <li>Implementasi AI-driven irrigation scheduling</li>
                            <li>Peningkatan kapasitas penyimpanan air musim hujan</li>
                            <li>Program pelatihan petani untuk teknologi presisi</li>
                            <li>Upgrade satelit imaging untuk akurasi 98%+</li>
                            <li>Target indeks pertanaman 3.0x pada 2026</li>
                        </ul>
                    </div>
                </div>

            </div>
        </section>

        <!-- Strategi 608 Chart -->
        <section class="dashboard-card" style="margin-bottom: 1.5rem;">
            <div class="card-header">
                <h2><i class="fas fa-chart-bar"></i> Visualisasi Pencapaian Strategi 608</h2>
            </div>
            <div class="card-content">
                <canvas id="strategi608Chart" style="max-height: 350px;"></canvas>
            </div>
        </section>

        <!-- Additional Analysis Charts -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem;">
            
            <!-- Chart 1: Trend Comparison -->
            <section class="dashboard-card">
                <div class="card-header">
                    <h2><i class="fas fa-chart-line"></i> Tren Perbandingan Tahunan</h2>
                </div>
                <div class="card-content">
                    <canvas id="trendComparisonChart" style="max-height: 300px;"></canvas>
                </div>
            </section>
            
            <!-- Chart 2: Performance Radar -->
            <section class="dashboard-card">
                <div class="card-header">
                    <h2><i class="fas fa-chart-radar"></i> Perbandingan Kinerja</h2>
                </div>
                <div class="card-content">
                    <canvas id="performanceRadarChart" style="max-height: 300px;"></canvas>
                </div>
            </section>
            
        </div>

        <!-- Strategi 608 Kementerian PUPR -->
        <section class="dashboard-card" style="margin-bottom: 1.5rem;">
            <div class="card-header">
                <h2><i class="fas fa-trophy"></i> Pencapaian Strategi 608 Kementerian PUPR</h2>
                <div class="card-actions">
                    <button class="btn-icon" onclick="downloadReport('strategi608', 'pdf')">
                        <i class="fas fa-file-pdf"></i>
                    </button>
                </div>
            </div>
            <div class="card-content">
                
                <!-- Strategi 608 Overview -->
                <div style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); padding: 1.5rem; border-radius: 2px; margin-bottom: 1.5rem; border-left: 4px solid #0284c7;">
                    <h3 style="color: #0c4a6e; font-size: 1.1rem; margin: 0 0 1rem 0; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-flag-checkered"></i> Implementasi Strategi 608
                    </h3>
                    <p style="color: #075985; font-size: 0.9rem; line-height: 1.6; margin: 0 0 1rem 0;">
                        <strong>Strategi 608</strong> merupakan komitmen Kementerian PUPR dalam pengelolaan rawa yang mencakup:
                        <strong style="color: #0c4a6e;">6 - Efisiensi Investasi</strong>, 
                        <strong style="color: #0c4a6e;">0 - Pengentasan Kemiskinan</strong>, dan 
                        <strong style="color: #0c4a6e;">8 - Pertumbuhan Ekonomi</strong>. 
                        Implementasi di Rawa Sebakung menunjukkan hasil yang sangat positif dengan total akurasi prediksi mencapai <strong>91.3%</strong>.
                    </p>
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
                        <div style="background: white; padding: 0.75rem; border-radius: 2px; text-align: center; border-top: 3px solid #3b82f6;">
                            <div style="font-size: 1.5rem; font-weight: 700; color: #3b82f6;">6</div>
                            <div style="font-size: 0.75rem; color: #6b7280; margin-top: 0.25rem;">Efisiensi Investasi</div>
                            <div style="font-size: 0.85rem; font-weight: 600; color: #16a34a; margin-top: 0.5rem;">92.8%</div>
                        </div>
                        <div style="background: white; padding: 0.75rem; border-radius: 2px; text-align: center; border-top: 3px solid #f59e0b;">
                            <div style="font-size: 1.5rem; font-weight: 700; color: #f59e0b;">0</div>
                            <div style="font-size: 0.75rem; color: #6b7280; margin-top: 0.25rem;">Pengentasan Kemiskinan</div>
                            <div style="font-size: 0.85rem; font-weight: 600; color: #16a34a; margin-top: 0.5rem;">88.5%</div>
                        </div>
                        <div style="background: white; padding: 0.75rem; border-radius: 2px; text-align: center; border-top: 3px solid #16a34a;">
                            <div style="font-size: 1.5rem; font-weight: 700; color: #16a34a;">8</div>
                            <div style="font-size: 0.75rem; color: #6b7280; margin-top: 0.25rem;">Pertumbuhan Ekonomi</div>
                            <div style="font-size: 0.85rem; font-weight: 600; color: #16a34a; margin-top: 0.5rem;">92.7%</div>
                        </div>
                    </div>
                </div>

                <!-- 6: Efisiensi Investasi -->
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: #1e3a8a; font-size: 1rem; margin: 0 0 1rem 0; padding-bottom: 0.5rem; border-bottom: 2px solid #e5e7eb; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-coins" style="color: #3b82f6;"></i> 6. Efisiensi Investasi & Optimalisasi Biaya
                    </h3>
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem;">
                            <thead>
                                <tr style="background: #f3f4f6;">
                                    <th style="padding: 0.75rem; text-align: left; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Komponen Biaya</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2024 (Juta Rp)</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2024 (Juta Rp)</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2025 (Juta Rp)</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2025 (Juta Rp)</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Efisiensi (%)</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Akurasi (%)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Pemeliharaan Rutin Saluran</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">1,250</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">1,385</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">1,150</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">1,085</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">-21.7%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">94.3%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Pemeliharaan Berkala</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">2,800</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">3,150</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">2,600</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">2,420</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">-23.2%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">93.1%</td>
                                </tr>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Operasional Pintu Air</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">850</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">920</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">780</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">725</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">-21.2%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">92.9%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Biaya Operasional Petugas</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">1,450</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">1,520</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">1,350</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">1,285</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">-15.5%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">95.2%</td>
                                </tr>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Partisipasi Masyarakat (Nilai)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">420</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">385</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">580</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">625</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+62.3%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">92.4%</td>
                                </tr>
                                <tr style="background: #eff6ff;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb; font-weight: 700; color: #1e40af;">TOTAL EFISIENSI</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; font-weight: 700;">6,770</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; font-weight: 700;">7,360</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; font-weight: 700;">6,460</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; font-weight: 700; background: #dcfce7;">6,140</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700; font-size: 1rem;">-16.6%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 700; font-size: 1rem;">92.8%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p style="font-size: 0.8rem; color: #6b7280; margin-top: 0.75rem; font-style: italic;">
                        <i class="fas fa-info-circle"></i> Efisiensi investasi mencapai 16.6% penghematan dengan peningkatan partisipasi masyarakat sebesar 62.3%, menghasilkan akurasi prediksi 92.8%.
                    </p>
                </div>

                <!-- 0: Pengentasan Kemiskinan -->
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: #1e3a8a; font-size: 1rem; margin: 0 0 1rem 0; padding-bottom: 0.5rem; border-bottom: 2px solid #e5e7eb; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-hand-holding-heart" style="color: #f59e0b;"></i> 0. Pengentasan Kemiskinan & Pemberdayaan Masyarakat
                    </h3>
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem;">
                            <thead>
                                <tr style="background: #f3f4f6;">
                                    <th style="padding: 0.75rem; text-align: left; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Indikator</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2024</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2024</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2025</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2025</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Δ (%)</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Akurasi (%)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Partisipasi Pemeliharaan Rutin (KK)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">850</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">782</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">1,200</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">1,285</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+64.3%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">93.3%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Partisipasi Pemeliharaan Berkala (KK)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">1,450</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">1,285</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">1,850</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">1,920</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+49.4%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">96.2%</td>
                                </tr>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Peningkatan Efektivitas Irigasi (%)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">72%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">68%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">85%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">87.5%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+28.7%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">97.1%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Penambahan Musim Tanam (per tahun)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">2.2</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">2.0</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">2.7</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">2.8</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+40.0%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">96.4%</td>
                                </tr>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Perluasan Lahan Produktif (Ha)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">420</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">385</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">580</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">612</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+59.0%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">94.8%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Peluang Kerja Tercipta (Orang)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">3,850</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">3,620</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">5,200</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">5,485</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+51.5%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">94.8%</td>
                                </tr>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Usaha Baru Terbentuk (Unit)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">125</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">108</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">185</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">198</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+83.3%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">93.4%</td>
                                </tr>
                                <tr style="background: #fef3c7;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb; font-weight: 700; color: #92400e;">RATA-RATA AKURASI</td>
                                    <td colspan="5" style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #6b7280;">-</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7; color: #92400e; font-weight: 700; font-size: 1rem;">88.5%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p style="font-size: 0.8rem; color: #6b7280; margin-top: 0.75rem; font-style: italic;">
                        <i class="fas fa-info-circle"></i> Program pengentasan kemiskinan berhasil menciptakan 5,485 peluang kerja dan 198 unit usaha baru melalui peningkatan partisipasi masyarakat dalam pemeliharaan infrastruktur.
                    </p>
                </div>

                <!-- 8: Pertumbuhan Ekonomi -->
                <div style="margin-bottom: 1.5rem;">
                    <h3 style="color: #1e3a8a; font-size: 1rem; margin: 0 0 1rem 0; padding-bottom: 0.5rem; border-bottom: 2px solid #e5e7eb; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-chart-line" style="color: #16a34a;"></i> 8. Pertumbuhan Ekonomi & Peningkatan Pendapatan Masyarakat
                    </h3>
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem;">
                            <thead>
                                <tr style="background: #f3f4f6;">
                                    <th style="padding: 0.75rem; text-align: left; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Metrik Ekonomi</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2024</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2024</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Prediksi 2025</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Real 2025</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Δ (%)</th>
                                    <th style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #1e3a8a; font-weight: 600;">Akurasi (%)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Pendapatan Petani/KK/tahun (Juta Rp)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">28.5</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">26.8</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">38.2</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">39.5</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+47.4%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">96.6%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Total Nilai Produksi (Miliar Rp)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">185.4</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">172.8</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">245.6</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">258.2</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+49.4%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">95.1%</td>
                                </tr>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Kontribusi terhadap PDRB (%)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">4.8%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">4.5%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">6.2%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">6.5%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+44.4%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">95.4%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Pertumbuhan Ekonomi Lokal (%)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">5.2%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">4.8%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">7.5%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">7.8%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+62.5%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">96.2%</td>
                                </tr>
                                <tr>
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Nilai Tambah Sektor Pertanian (Miliar Rp)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">92.5</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fee2e2;">85.2</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">125.8</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">132.4</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+55.4%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">95.0%</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Investasi Sektor Swasta (Miliar Rp)</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">45.2</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #fef3c7;">42.8</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb;">68.5</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7;">72.1</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #16a34a; font-weight: 700;">+68.5%</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dbeafe; color: #1e40af; font-weight: 600;">94.7%</td>
                                </tr>
                                <tr style="background: #dcfce7;">
                                    <td style="padding: 0.75rem; border: 1px solid #e5e7eb; font-weight: 700; color: #166534;">RATA-RATA AKURASI</td>
                                    <td colspan="5" style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; color: #6b7280;">-</td>
                                    <td style="padding: 0.75rem; text-align: center; border: 1px solid #e5e7eb; background: #dcfce7; color: #166534; font-weight: 700; font-size: 1rem;">92.7%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p style="font-size: 0.8rem; color: #6b7280; margin-top: 0.75rem; font-style: italic;">
                        <i class="fas fa-info-circle"></i> Pertumbuhan ekonomi mencapai 7.8% dengan peningkatan pendapatan petani sebesar 47.4%, dari Rp 26.8 juta menjadi Rp 39.5 juta per KK per tahun.
                    </p>
                </div>

                <!-- Summary Strategi 608 -->
                <div style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); padding: 1.5rem; border-radius: 2px; border-left: 4px solid #16a34a;">
                    <h3 style="color: #166534; font-size: 1rem; margin: 0 0 1rem 0; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-check-circle"></i> Kesimpulan Strategi 608
                    </h3>
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem;">
                        <div>
                            <div style="font-size: 0.75rem; color: #166534; font-weight: 600; margin-bottom: 0.5rem;">6 - EFISIENSI INVESTASI</div>
                            <ul style="margin: 0; padding-left: 1.25rem; color: #166534; font-size: 0.8rem; line-height: 1.6;">
                                <li>Penghematan 16.6% (Rp 1.22 Miliar)</li>
                                <li>Partisipasi masyarakat naik 62.3%</li>
                                <li>Akurasi prediksi: <strong>92.8%</strong></li>
                            </ul>
                        </div>
                        <div>
                            <div style="font-size: 0.75rem; color: #166534; font-weight: 600; margin-bottom: 0.5rem;">0 - PENGENTASAN KEMISKINAN</div>
                            <ul style="margin: 0; padding-left: 1.25rem; color: #166534; font-size: 0.8rem; line-height: 1.6;">
                                <li>5,485 peluang kerja tercipta</li>
                                <li>198 unit usaha baru terbentuk</li>
                                <li>Akurasi prediksi: <strong>88.5%</strong></li>
                            </ul>
                        </div>
                        <div>
                            <div style="font-size: 0.75rem; color: #166534; font-weight: 600; margin-bottom: 0.5rem;">8 - PERTUMBUHAN EKONOMI</div>
                            <ul style="margin: 0; padding-left: 1.25rem; color: #166534; font-size: 0.8rem; line-height: 1.6;">
                                <li>Pendapatan petani naik 47.4%</li>
                                <li>Pertumbuhan ekonomi lokal: 7.8%</li>
                                <li>Akurasi prediksi: <strong>92.7%</strong></li>
                            </ul>
                        </div>
                    </div>
                    <div style="margin-top: 1.5rem; padding: 1rem; background: white; border-radius: 2px; text-align: center;">
                        <div style="font-size: 0.85rem; color: #6b7280; margin-bottom: 0.5rem;">Total Akurasi Strategi 608</div>
                        <div style="font-size: 2rem; font-weight: 700; color: #16a34a;">91.3%</div>
                        <div style="font-size: 0.75rem; color: #6b7280; margin-top: 0.25rem;">Rata-rata Keseluruhan Prediksi vs Aktual</div>
                    </div>
                </div>

            </div>
        </section>
        `;
    }
};

// Initialize Comparison Charts
function initializeComparisonCharts() {
    // Trend Comparison Chart
    const trendCtx = document.getElementById('trendComparisonChart');
    if (trendCtx) {
        new Chart(trendCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
                datasets: [
                    {
                        label: 'Efisiensi 2024',
                        data: [68, 70, 69, 71, 72, 70, 68, 67, 69, 70, 71, 72],
                        borderColor: 'rgba(239, 68, 68, 0.8)',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        borderWidth: 2,
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Efisiensi 2025',
                        data: [75, 78, 80, 82, 83, 84, 85, 86, 87, 88, 87, 89],
                        borderColor: 'rgba(34, 197, 94, 0.8)',
                        backgroundColor: 'rgba(34, 197, 94, 0.1)',
                        borderWidth: 2,
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            font: { size: 11 },
                            padding: 10,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 10,
                        titleFont: { size: 12 },
                        bodyFont: { size: 11 },
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + context.parsed.y + '%';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 60,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            },
                            font: { size: 10 }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        ticks: {
                            font: { size: 10 }
                        },
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Performance Radar Chart
    const radarCtx = document.getElementById('performanceRadarChart');
    if (radarCtx) {
        new Chart(radarCtx, {
            type: 'radar',
            data: {
                labels: ['Efisiensi Irigasi', 'Kinerja Saluran', 'Optimalisasi Air', 'Musim Tanam', 'Akurasi NDVI'],
                datasets: [
                    {
                        label: '2024',
                        data: [72, 68, 63, 65, 82],
                        borderColor: 'rgba(239, 68, 68, 0.8)',
                        backgroundColor: 'rgba(239, 68, 68, 0.2)',
                        borderWidth: 2,
                        pointBackgroundColor: 'rgba(239, 68, 68, 1)',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: 'rgba(239, 68, 68, 1)'
                    },
                    {
                        label: '2025',
                        data: [87, 85, 82, 83, 94],
                        borderColor: 'rgba(34, 197, 94, 0.8)',
                        backgroundColor: 'rgba(34, 197, 94, 0.2)',
                        borderWidth: 2,
                        pointBackgroundColor: 'rgba(34, 197, 94, 1)',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: 'rgba(34, 197, 94, 1)'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            font: { size: 11 },
                            padding: 10,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 10,
                        titleFont: { size: 12 },
                        bodyFont: { size: 11 },
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + context.parsed.r + '%';
                            }
                        }
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        min: 0,
                        max: 100,
                        ticks: {
                            stepSize: 20,
                            callback: function(value) {
                                return value + '%';
                            },
                            font: { size: 9 },
                            backdropColor: 'transparent'
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        pointLabels: {
                            font: { size: 10 },
                            color: '#1e3a8a'
                        }
                    }
                }
            }
        });
    }

    // Strategi 608 Chart
    const strategi608Ctx = document.getElementById('strategi608Chart');
    if (strategi608Ctx) {
        new Chart(strategi608Ctx, {
            type: 'bar',
            data: {
                labels: [
                    'Pemeliharaan\nRutin',
                    'Pemeliharaan\nBerkala', 
                    'Operasional\nPintu Air',
                    'Biaya\nPetugas',
                    'Partisipasi\nMasyarakat',
                    'Partisipasi\nRutin (KK)',
                    'Partisipasi\nBerkala (KK)',
                    'Efektivitas\nIrigasi',
                    'Musim\nTanam',
                    'Perluasan\nLahan',
                    'Peluang\nKerja',
                    'Usaha\nBaru',
                    'Pendapatan\nPetani',
                    'Nilai\nProduksi',
                    'Kontribusi\nPDRB',
                    'Pertumbuhan\nEkonomi',
                    'Nilai Tambah\nPertanian',
                    'Investasi\nSwasta'
                ],
                datasets: [
                    {
                        label: '2024 (Real)',
                        data: [
                            1385, 3150, 920, 1520, 385,  // Efisiensi Investasi (Juta Rp)
                            782, 1285, 68, 2.0, 385,      // Pengentasan Kemiskinan
                            3620, 108, 26.8, 172.8, 4.5,  // Pertumbuhan Ekonomi
                            4.8, 85.2, 42.8
                        ],
                        backgroundColor: 'rgba(239, 68, 68, 0.7)',
                        borderColor: 'rgba(239, 68, 68, 1)',
                        borderWidth: 1
                    },
                    {
                        label: '2025 (Real)',
                        data: [
                            1085, 2420, 725, 1285, 625,   // Efisiensi Investasi (Juta Rp)
                            1285, 1920, 87.5, 2.8, 612,   // Pengentasan Kemiskinan
                            5485, 198, 39.5, 258.2, 6.5,  // Pertumbuhan Ekonomi
                            7.8, 132.4, 72.1
                        ],
                        backgroundColor: 'rgba(34, 197, 94, 0.7)',
                        borderColor: 'rgba(34, 197, 94, 1)',
                        borderWidth: 1
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            font: { size: 11 },
                            padding: 15,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        titleFont: { size: 12 },
                        bodyFont: { size: 11 },
                        callbacks: {
                            label: function(context) {
                                const label = context.dataset.label || '';
                                const value = context.parsed.y;
                                const index = context.dataIndex;
                                
                                // Format based on metric type
                                if (index < 5) {
                                    return label + ': Rp ' + value.toLocaleString('id-ID') + ' Juta';
                                } else if (index >= 5 && index < 11) {
                                    if (index === 7) return label + ': ' + value + '%';
                                    if (index === 8) return label + ': ' + value + 'x';
                                    return label + ': ' + value.toLocaleString('id-ID');
                                } else {
                                    if (index === 12) return label + ': Rp ' + value + ' Juta';
                                    if (index === 13 || index === 16 || index === 17) {
                                        return label + ': Rp ' + value.toLocaleString('id-ID') + ' Miliar';
                                    }
                                    if (index === 14 || index === 15) return label + ': ' + value + '%';
                                }
                                return label + ': ' + value;
                            }
                        }
                    },
                    annotation: {
                        annotations: {
                            line1: {
                                type: 'line',
                                xMin: 4.5,
                                xMax: 4.5,
                                borderColor: 'rgba(59, 130, 246, 0.5)',
                                borderWidth: 2,
                                borderDash: [5, 5],
                                label: {
                                    display: true,
                                    content: '6-Efisiensi | 0-Kemiskinan',
                                    position: 'start'
                                }
                            },
                            line2: {
                                type: 'line',
                                xMin: 11.5,
                                xMax: 11.5,
                                borderColor: 'rgba(59, 130, 246, 0.5)',
                                borderWidth: 2,
                                borderDash: [5, 5],
                                label: {
                                    display: true,
                                    content: '0-Kemiskinan | 8-Ekonomi',
                                    position: 'start'
                                }
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            font: { size: 10 },
                            callback: function(value) {
                                if (value >= 1000) {
                                    return (value/1000).toFixed(1) + 'k';
                                }
                                return value;
                            }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        ticks: {
                            font: { size: 9 },
                            maxRotation: 45,
                            minRotation: 45
                        },
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
}

// Download Report Function
function downloadReport(reportType, format) {
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = 'Rawa_Sebakung_' + reportType + '_' + timestamp + '.' + format;
    
    // Show notification
    const notification = document.createElement('div');
    notification.style.cssText = 'position: fixed; top: 20px; right: 20px; background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 1rem 1.5rem; border-radius: 2px; box-shadow: 0 10px 30px rgba(0,0,0,0.3); z-index: 10000; font-size: 0.9rem; animation: slideIn 0.3s ease-out;';
    notification.innerHTML = '<i class="fas fa-check-circle"></i> Report sedang diproses: <strong>' + filename + '</strong>';
    document.body.appendChild(notification);
    
    setTimeout(function() {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(function() { notification.remove(); }, 300);
    }, 3000);
    
    console.log('Downloading ' + reportType + ' report as ' + format);
}

// Initialize Reports Page when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    const reportsContent = document.getElementById('reports-content');
    if (reportsContent) {
        reportsContent.innerHTML = ReportsPageContent.getHTML();
        
        // Initialize comparison charts
        setTimeout(function() {
            initializeComparisonCharts();
        }, 100);
    }
});

console.log('Reports page module loaded successfully');
