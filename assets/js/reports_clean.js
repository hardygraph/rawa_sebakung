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
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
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

        `;
    }
};
class ReportsManager {
    constructor() {
        this.charts = {};
        this.reportsData = [];
        this.templates = [];
        this.scheduledReports = [];
        this.init();
    }

    init() {
        this.loadReportsData();
        this.loadTemplates();
        this.loadScheduledReports();
        this.populateRecentDownloads();
        this.populateExportHistory();
        this.setupEventListeners();
        this.initializeCharts();
    }

    loadReportsData() {
        // Sample reports data
        this.reportsData = [
            {
                id: 'RPT001',
                type: 'daily-operations',
                title: 'Laporan Operasional Harian',
                date: new Date(),
                format: 'pdf',
                size: '2.4 MB',
                downloads: 45
            },
            {
                id: 'RPT002', 
                type: 'water-management',
                title: 'Analisis Manajemen Air',
                date: new Date(Date.now() - 24 * 60 * 60 * 1000),
                format: 'excel',
                size: '8.7 MB',
                downloads: 32
            }
            // Add more data as needed
        ];
    }

    loadTemplates() {
        this.templates = [
            {
                id: 'TPL001',
                name: 'Laporan Harian Standar',
                description: 'Template untuk laporan operasional harian',
                category: 'daily',
                usage: 156,
                lastModified: '2 hari lalu'
            },
            {
                id: 'TPL002',
                name: 'Analisis Produktivitas',
                description: 'Template untuk laporan produktivitas bulanan',
                category: 'monthly',
                usage: 42,
                lastModified: '1 minggu lalu'
            },
            {
                id: 'TPL003',
                name: 'Status Infrastruktur',
                description: 'Template untuk laporan kondisi infrastruktur',
                category: 'infrastructure',
                usage: 28,
                lastModified: '3 hari lalu'
            },
            {
                id: 'TPL004',
                name: 'Executive Summary',
                description: 'Template ringkasan eksekutif untuk manajemen',
                category: 'executive',
                usage: 18,
                lastModified: '5 hari lalu'
            }
        ];
    }

    loadScheduledReports() {
        this.scheduledReports = [
            {
                id: 'SCH001',
                name: 'Laporan Harian Otomatis',
                frequency: 'daily',
                time: '06:00',
                format: 'pdf',
                recipients: 'tim-operasional@rawa-sebakung.id',
                status: 'active',
                nextRun: 'Besok 06:00'
            },
            {
                id: 'SCH002',
                name: 'Ringkasan Mingguan',
                frequency: 'weekly',
                time: 'Senin 08:00',
                format: 'pdf',
                recipients: 'manajemen@rawa-sebakung.id',
                status: 'active',
                nextRun: 'Senin 08:00'
            },
            {
                id: 'SCH003',
                name: 'Analisis Bulanan',
                frequency: 'monthly',
                time: 'Tanggal 1, 09:00',
                format: 'excel',
                recipients: 'direktur@rawa-sebakung.id',
                status: 'active',
                nextRun: '1 Nov 2025 09:00'
            }
        ];
    }

    populateRecentDownloads() {
        const container = document.getElementById('recentDownloads');
        if (!container) return;

        const recentDownloads = [
            {
                filename: 'Laporan_Operasional_30_Okt_2025.pdf',
                size: '2.4 MB',
                time: '15 menit lalu',
                type: 'pdf'
            },
            {
                filename: 'Data_Produktivitas_Oktober_2025.xlsx',
                size: '8.7 MB', 
                time: '2 jam lalu',
                type: 'excel'
            },
            {
                filename: 'Status_Infrastruktur_29_Okt_2025.pdf',
                size: '1.9 MB',
                time: '5 jam lalu',
                type: 'pdf'
            },
            {
                filename: 'Analisis_Cuaca_Mingguan.csv',
                size: '456 KB',
                time: '1 hari lalu',
                type: 'csv'
            }
        ];

        container.innerHTML = recentDownloads.map(download => `
            <div class="download-item">
                <div class="download-icon">
                    <i class="fas ${this.getFileIcon(download.type)}"></i>
                </div>
                <div class="download-content">
                    <div class="download-filename">${download.filename}</div>
                    <div class="download-meta">
                        <span class="download-size">${download.size}</span>
                        <span class="download-time">${download.time}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    populateExportHistory() {
        const container = document.getElementById('exportHistory');
        if (!container) return;

        const exportHistory = [
            {
                date: '30 Okt 2025',
                count: 42,
                size: '89.2 MB',
                popular: 'Laporan Operasional'
            },
            {
                date: '29 Okt 2025',
                count: 38,
                size: '76.8 MB',
                popular: 'Data Produktivitas'
            },
            {
                date: '28 Okt 2025',
                count: 51,
                size: '112.4 MB',
                popular: 'Analisis Air'
            },
            {
                date: '27 Okt 2025',
                count: 29,
                size: '58.3 MB',
                popular: 'Status Infrastruktur'
            }
        ];

        container.innerHTML = exportHistory.map(item => `
            <div class="export-history-item">
                <div class="export-date">${item.date}</div>
                <div class="export-stats">
                    <div class="export-count">${item.count} files</div>
                    <div class="export-size">${item.size}</div>
                </div>
                <div class="export-popular">${item.popular}</div>
            </div>
        `).join('');
    }

    setupEventListeners() {
        // Report generator form
        const reportForm = document.getElementById('reportGeneratorForm');
        if (reportForm) {
            reportForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.generateCustomReport();
            });
        }

        // Analytics timeframe filter
        const analyticsTimeframe = document.getElementById('analyticsTimeframe');
        if (analyticsTimeframe) {
            analyticsTimeframe.addEventListener('change', () => {
                this.updateAnalytics();
            });
        }

        // Set default dates
        const startDate = document.getElementById('startDate');
        const endDate = document.getElementById('endDate');
        if (startDate && endDate) {
            const today = new Date();
            const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
            
            startDate.value = lastWeek.toISOString().split('T')[0];
            endDate.value = today.toISOString().split('T')[0];
        }
    }

    initializeCharts() {
        this.initWaterUsageChart();
        this.initProductivityChart();
        this.initMaintenanceCostChart();
        this.initAlertsChart();
        this.initReportStatsChart();
    }

    initWaterUsageChart() {
        const ctx = document.getElementById('waterUsageChart');
        if (!ctx) return;

        this.charts.waterUsage = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['24 Okt', '25 Okt', '26 Okt', '27 Okt', '28 Okt', '29 Okt', '30 Okt'],
                datasets: [{
                    label: 'Penggunaan Air',
                    data: [8420, 8650, 8890, 9120, 8750, 8580, 8920],
                    borderColor: 'var(--info-color)',
                    backgroundColor: 'var(--info-color-light)',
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

    initProductivityChart() {
        const ctx = document.getElementById('productivityChart');
        if (!ctx) return;

        this.charts.productivity = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Sebakung Jaya', 'Rawa Mulia', 'Sri Raharja', 'Sumber Sari', 'Petiku', 'Maruat'],
                datasets: [{
                    label: 'Produktivitas',
                    data: [7.2, 6.8, 6.9, 7.1, 6.5, 6.7],
                    backgroundColor: 'var(--success-color)',
                    borderRadius: 4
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

    initMaintenanceCostChart() {
        const ctx = document.getElementById('maintenanceCostChart');
        if (!ctx) return;

        this.charts.maintenanceCost = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt'],
                datasets: [{
                    label: 'Biaya Maintenance',
                    data: [4.2, 3.8, 4.5, 3.9, 4.1, 3.6, 4.3, 3.7, 4.0, 3.8],
                    borderColor: 'var(--warning-color)',
                    backgroundColor: 'var(--warning-color-light)',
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

    initAlertsChart() {
        const ctx = document.getElementById('alertsChart');
        if (!ctx) return;

        this.charts.alerts = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Kritis', 'Peringatan', 'Info'],
                datasets: [{
                    data: [2, 10, 15],
                    backgroundColor: [
                        'var(--danger-color)',
                        'var(--warning-color)',
                        'var(--info-color)'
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

    initReportStatsChart() {
        const ctx = document.getElementById('reportStatsChart');
        if (!ctx) return;

        this.charts.reportStats = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Harian', 'Mingguan', 'Bulanan'],
                datasets: [{
                    data: [186, 32, 30],
                    backgroundColor: [
                        'var(--primary-color)',
                        'var(--success-color)',
                        'var(--info-color)'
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

    getFileIcon(type) {
        const icons = {
            'pdf': 'fa-file-pdf',
            'excel': 'fa-file-excel',
            'csv': 'fa-file-csv',
            'word': 'fa-file-word'
        };
        return icons[type] || 'fa-file';
    }

    // Action methods
    generateCustomReport() {
        const reportType = document.getElementById('reportType').value;
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;
        const zone = document.getElementById('reportZone').value;
        const format = document.querySelector('input[name="format"]:checked').value;

        console.log('Generating custom report:', {
            type: reportType,
            startDate,
            endDate,
            zone,
            format
        });

        // Show loading state
        this.showGenerationProgress();
        
        // Simulate report generation
        setTimeout(() => {
            this.completeReportGeneration(reportType, format);
        }, 3000);
    }

    showGenerationProgress() {
        // Create and show progress modal/notification
        console.log('Showing report generation progress...');
    }

    completeReportGeneration(type, format) {
        console.log(`Report generated: ${type}.${format}`);
        // Show completion notification and download link
    }

    generateQuickReport(type) {
        console.log(`Generating quick report: ${type}`);
        // Implement quick report generation
    }

    refreshAnalytics() {
        console.log('Refreshing analytics data...');
        // Implement analytics refresh
    }

    updateAnalytics() {
        const timeframe = document.getElementById('analyticsTimeframe').value;
        console.log(`Updating analytics for timeframe: ${timeframe}`);
        // Implement analytics update
    }

    createTemplate() {
        console.log('Creating new report template...');
        // Implement template creation
    }

    addSchedule() {
        console.log('Adding new scheduled report...');
        // Implement schedule addition
    }

    showAllDownloads() {
        console.log('Showing all downloads...');
        // Implement show all downloads
    }
}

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
}

// Download Report Function
function downloadReport(reportType, format) {
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `Rawa_Sebakung_${reportType}_${timestamp}.${format}`;
    
    // Show notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 2px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        font-size: 0.9rem;
        animation: slideIn 0.3s ease-out;
    `;
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i> 
        Report sedang diproses: <strong>${filename}</strong>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
    
    // In real implementation, this would trigger actual file generation
    console.log(`Downloading ${reportType} report as ${format}`);
}

// Export to global scope
window.ReportsPageContent = ReportsPageContent;
window.ReportsManager = new ReportsManager();

// Initialize Reports Page when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const reportsContent = document.getElementById('reports-content');
    if (reportsContent) {
        reportsContent.innerHTML = ReportsPageContent.getHTML();
        
        // Initialize comparison charts
        setTimeout(() => {
            initializeComparisonCharts();
        }, 100);
    }
});

console.log('Reports page module loaded successfully');
