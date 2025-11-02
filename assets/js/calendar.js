// Calendar Page Content & Management
const CalendarPageContent = {
    getHTML: () => {
        return `
        <!-- Calendar Overview Cards -->
        <section class="calendar-overview">
            <div class="overview-grid">
                <div class="overview-card primary">
                    <div class="card-icon">
                        <i class="fas fa-calendar-week"></i>
                    </div>
                    <div class="card-content">
                        <h3>Total Evapotranspirasi</h3>
                        <div class="metric-value">894.35 <span class="unit">mm/tahun</span></div>
                    </div>
                </div>

                <div class="overview-card success">
                    <div class="card-icon">
                        <i class="fas fa-tint"></i>
                    </div>
                    <div class="card-content">
                        <h3>Keb. Irigasi Total</h3>
                        <div class="metric-value">694.72 <span class="unit">mm/tahun</span></div>
                    </div>
                </div>

                <div class="overview-card warning">
                    <div class="card-icon">
                        <i class="fas fa-seedling"></i>
                    </div>
                    <div class="card-content">
                        <h3>Pola Tanam</h3>
                        <div class="metric-value">Padi-Padi <span class="unit">2x/tahun</span></div>
                    </div>
                </div>

                <div class="overview-card info">
                    <div class="card-icon">
                        <i class="fas fa-water"></i>
                    </div>
                    <div class="card-content">
                        <h3>Debit Irigasi</h3>
                        <div class="metric-value">2.63 <span class="unit">l/s/ha</span></div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Kalender Tanam Table -->
        <section class="dashboard-card" style="margin-bottom: 1.5rem;">
            <div class="card-header">
                <h2><i class="fas fa-table"></i> Kalender Tanam Rawa Sebakung</h2>
                <div class="card-subtitle">Pola Tanam Padi Unggul - MT I & MT II</div>
            </div>
            <div class="card-content" style="padding: 0;">
                ${typeof renderPlantingCalendar !== 'undefined' ? renderPlantingCalendar() : '<p>Loading calendar data...</p>'}
            </div>
        </section>

        <!-- 2 Column Layout for Additional Information -->
        <div class="info-grid" style="display: grid; grid-template-columns: 1.5fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem;">
            
            <!-- Left Column - Monitoring Pertumbuhan Tanaman -->
            <div class="left-info-column">
                <section class="dashboard-card">
                    <div class="card-header">
                        <h2><i class="fas fa-chart-line"></i> Monitoring Pertumbuhan Tanaman</h2>
                        <div class="card-actions">
                            <button class="btn-icon" onclick="refreshCropData()">
                                <i class="fas fa-sync-alt"></i>
                            </button>
                        </div>
                    </div>
                    <div class="card-content" style="padding: 1rem 1.5rem;">
                        <!-- Crop Monitoring Sectors -->
                        <div class="crop-monitoring" style="display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem;">
                            <!-- Sector A -->
                            <div class="crop-sector active" style="background: #f0fdf4; padding: 0.6rem; border-radius: 2px; border-left: 3px solid #16a34a;">
                                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.4rem;">
                                    <h4 style="margin: 0; font-size: 0.85rem; color: #1e3a8a; font-weight: 700;">Sektor A - IR64</h4>
                                    <span style="background: #fef3c7; color: #92400e; padding: 0.15rem 0.5rem; border-radius: 2px; font-size: 0.65rem; font-weight: 600;">
                                        Berbunga
                                    </span>
                                </div>
                                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.4rem; margin-bottom: 0.4rem;">
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">Umur Tanaman</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #1e3a8a;">68 HST</div>
                                    </div>
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">Tinggi Rata-rata</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #1e3a8a;">95 cm</div>
                                    </div>
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">NDVI</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #16a34a;">0.72</div>
                                    </div>
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">Kesehatan</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #16a34a;">Baik</div>
                                    </div>
                                </div>
                                <div>
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
                                        <span style="font-size: 0.65rem; color: #166534;">Progress Musim Tanam</span>
                                        <span style="font-size: 0.65rem; font-weight: 700; color: #166534;">75%</span>
                                    </div>
                                    <div style="background: #dcfce7; height: 6px; border-radius: 3px; overflow: hidden;">
                                        <div style="background: #16a34a; height: 100%; width: 75%;"></div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Sector B -->
                            <div class="crop-sector active" style="background: #eff6ff; padding: 0.6rem; border-radius: 2px; border-left: 3px solid #3b82f6;">
                                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.4rem;">
                                    <h4 style="margin: 0; font-size: 0.85rem; color: #1e3a8a; font-weight: 700;">Sektor B - Ciherang</h4>
                                    <span style="background: #dcfce7; color: #166534; padding: 0.15rem 0.5rem; border-radius: 2px; font-size: 0.65rem; font-weight: 600;">
                                        Pengisian Bulir
                                    </span>
                                </div>
                                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.4rem; margin-bottom: 0.4rem;">
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">Umur Tanaman</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #1e3a8a;">82 HST</div>
                                    </div>
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">Tinggi Rata-rata</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #1e3a8a;">102 cm</div>
                                    </div>
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">NDVI</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #16a34a;">0.78</div>
                                    </div>
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">Kesehatan</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #16a34a;">Sangat Baik</div>
                                    </div>
                                </div>
                                <div>
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
                                        <span style="font-size: 0.65rem; color: #1e40af;">Progress Musim Tanam</span>
                                        <span style="font-size: 0.65rem; font-weight: 700; color: #1e40af;">89%</span>
                                    </div>
                                    <div style="background: #dbeafe; height: 6px; border-radius: 3px; overflow: hidden;">
                                        <div style="background: #3b82f6; height: 100%; width: 89%;"></div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Sector C -->
                            <div class="crop-sector warning" style="background: #fef3c7; padding: 0.6rem; border-radius: 2px; border-left: 3px solid #f59e0b;">
                                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.4rem;">
                                    <h4 style="margin: 0; font-size: 0.85rem; color: #1e3a8a; font-weight: 700;">Sektor C - Inpari</h4>
                                    <span style="background: #eff6ff; color: #1e40af; padding: 0.15rem 0.5rem; border-radius: 2px; font-size: 0.65rem; font-weight: 600;">
                                        Vegetatif
                                    </span>
                                </div>
                                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.4rem; margin-bottom: 0.4rem;">
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">Umur Tanaman</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #1e3a8a;">45 HST</div>
                                    </div>
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">Tinggi Rata-rata</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #1e3a8a;">72 cm</div>
                                    </div>
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">NDVI</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #f59e0b;">0.58</div>
                                    </div>
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">Kesehatan</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #f59e0b;">Sedang</div>
                                    </div>
                                </div>
                                <div>
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
                                        <span style="font-size: 0.65rem; color: #92400e;">Progress Musim Tanam</span>
                                        <span style="font-size: 0.65rem; font-weight: 700; color: #92400e;">52%</span>
                                    </div>
                                    <div style="background: #fef3c7; height: 6px; border-radius: 3px; overflow: hidden;">
                                        <div style="background: #f59e0b; height: 100%; width: 52%;"></div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Sector D -->
                            <div class="crop-sector preparation" style="background: #f3f4f6; padding: 0.6rem; border-radius: 2px; border-left: 3px solid #6b7280;">
                                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.4rem;">
                                    <h4 style="margin: 0; font-size: 0.85rem; color: #1e3a8a; font-weight: 700;">Sektor D</h4>
                                    <span style="background: #e5e7eb; color: #374151; padding: 0.15rem 0.5rem; border-radius: 2px; font-size: 0.65rem; font-weight: 600;">
                                        Persiapan Tanam
                                    </span>
                                </div>
                                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.4rem; margin-bottom: 0.4rem;">
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">Status Lahan</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #1e3a8a;">Pengolahan</div>
                                    </div>
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">Target Tanam</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #1e3a8a;">15 Nov 2025</div>
                                    </div>
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">Varietas</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #1e3a8a;">IR64</div>
                                    </div>
                                    <div style="background: white; padding: 0.4rem; border-radius: 2px;">
                                        <div style="font-size: 0.65rem; color: #6b7280; margin-bottom: 0.15rem;">Luas</div>
                                        <div style="font-size: 0.85rem; font-weight: 700; color: #1e3a8a;">25.8 Ha</div>
                                    </div>
                                </div>
                                <div>
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
                                        <span style="font-size: 0.65rem; color: #4b5563;">Persiapan Lahan</span>
                                        <span style="font-size: 0.65rem; font-weight: 700; color: #4b5563;">35%</span>
                                    </div>
                                    <div style="background: #e5e7eb; height: 6px; border-radius: 3px; overflow: hidden;">
                                        <div style="background: #6b7280; height: 100%; width: 35%;"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Next Activities -->
                        <div class="next-activities" style="margin-top: 1rem; padding-top: 0.75rem; border-top: 1px solid #e5e7eb;">
                            <h4 style="font-size: 0.85rem; color: #1e3a8a; margin-bottom: 0.5rem;">
                                <i class="fas fa-tasks"></i> Kegiatan Mendatang
                            </h4>
                            <div class="activity-timeline" style="display: flex; flex-direction: column; gap: 0.4rem;">
                                <div class="activity-item" style="display: flex; gap: 0.75rem; padding: 0.5rem; background: #eff6ff; border-radius: 2px;">
                                    <div style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; background: #3b82f6; color: white; border-radius: 2px; flex-shrink: 0;">
                                        <div style="text-align: center; font-size: 0.65rem; line-height: 1.2;">
                                            <div style="font-weight: 700;">15</div>
                                            <div>Nov</div>
                                        </div>
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="font-size: 0.8rem; font-weight: 600; color: #1e3a8a; margin-bottom: 0.15rem;">Pemupukan Susulan I</div>
                                        <div style="font-size: 0.7rem; color: #6b7280;">Urea 100 kg/ha + NPK 50 kg/ha - Sektor A, B</div>
                                    </div>
                                </div>
                                
                                <div class="activity-item" style="display: flex; gap: 0.75rem; padding: 0.5rem; background: #fef3c7; border-radius: 2px;">
                                    <div style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; background: #f59e0b; color: white; border-radius: 2px; flex-shrink: 0;">
                                        <div style="text-align: center; font-size: 0.65rem; line-height: 1.2;">
                                            <div style="font-weight: 700;">22</div>
                                            <div>Nov</div>
                                        </div>
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="font-size: 0.8rem; font-weight: 600; color: #1e3a8a; margin-bottom: 0.15rem;">Pengendalian HPT</div>
                                        <div style="font-size: 0.7rem; color: #6b7280;">Aplikasi pestisida organik - Sektor C</div>
                                    </div>
                                </div>
                                
                                <div class="activity-item" style="display: flex; gap: 0.75rem; padding: 0.5rem; background: #f0fdf4; border-radius: 2px;">
                                    <div style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; background: #16a34a; color: white; border-radius: 2px; flex-shrink: 0;">
                                        <div style="text-align: center; font-size: 0.65rem; line-height: 1.2;">
                                            <div style="font-weight: 700;">05</div>
                                            <div>Des</div>
                                        </div>
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="font-size: 0.8rem; font-weight: 600; color: #1e3a8a; margin-bottom: 0.15rem;">Pemupukan Susulan II</div>
                                        <div style="font-size: 0.7rem; color: #6b7280;">KCl 75 kg/ha + ZA 50 kg/ha - Sektor B</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            
            <!-- Right Column - Peringatan Cuaca & Ringkasan Jadwal -->
            <div class="right-info-column">
                
                <!-- Peringatan Cuaca -->
                <section class="dashboard-card" style="margin-bottom: 1.5rem;">
                    <div class="card-header">
                        <h2><i class="fas fa-exclamation-triangle"></i> Peringatan Cuaca</h2>
                        <div class="card-subtitle">Alert & Notifikasi</div>
                    </div>
                    <div class="card-content">
                        <div class="weather-alerts" style="display: flex; flex-direction: column; gap: 0.75rem;">
                            <!-- Alert 1 - Warning -->
                            <div class="alert-card warning" style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); padding: 0.75rem; border-radius: 2px; border-left: 4px solid #f59e0b;">
                                <div style="display: flex; gap: 0.75rem;">
                                    <div style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; background: rgba(245, 158, 11, 0.2); border-radius: 50%; flex-shrink: 0;">
                                        <i class="fas fa-cloud-rain" style="color: #f59e0b; font-size: 1.25rem;"></i>
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.25rem;">
                                            <h4 style="margin: 0; font-size: 0.85rem; font-weight: 700; color: #92400e;">Hujan Lebat</h4>
                                            <span style="font-size: 0.65rem; color: #92400e; opacity: 0.8;">2-3 Nov</span>
                                        </div>
                                        <p style="margin: 0; font-size: 0.75rem; color: #92400e; line-height: 1.4;">
                                            Prakiraan hujan lebat 150-200mm. Tunda pemupukan dan siapkan drainase tambahan.
                                        </p>
                                        <div style="margin-top: 0.5rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
                                            <span style="background: rgba(245, 158, 11, 0.2); padding: 0.15rem 0.5rem; border-radius: 2px; font-size: 0.65rem; color: #92400e; font-weight: 600;">
                                                <i class="fas fa-tint"></i> 180mm
                                            </span>
                                            <span style="background: rgba(245, 158, 11, 0.2); padding: 0.15rem 0.5rem; border-radius: 2px; font-size: 0.65rem; color: #92400e; font-weight: 600;">
                                                <i class="fas fa-wind"></i> 25 km/h
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Alert 2 - Info -->
                            <div class="alert-card info" style="background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%); padding: 0.75rem; border-radius: 2px; border-left: 4px solid #3b82f6;">
                                <div style="display: flex; gap: 0.75rem;">
                                    <div style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; background: rgba(59, 130, 246, 0.2); border-radius: 50%; flex-shrink: 0;">
                                        <i class="fas fa-sun" style="color: #3b82f6; font-size: 1.25rem;"></i>
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.25rem;">
                                            <h4 style="margin: 0; font-size: 0.85rem; font-weight: 700; color: #1e3a8a;">Cuaca Cerah</h4>
                                            <span style="font-size: 0.65rem; color: #1e3a8a; opacity: 0.8;">4-7 Nov</span>
                                        </div>
                                        <p style="margin: 0; font-size: 0.75rem; color: #1e3a8a; line-height: 1.4;">
                                            Kondisi optimal untuk pemupukan dan penyemprotan. Pastikan ketersediaan air irigasi.
                                        </p>
                                        <div style="margin-top: 0.5rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
                                            <span style="background: rgba(59, 130, 246, 0.2); padding: 0.15rem 0.5rem; border-radius: 2px; font-size: 0.65rem; color: #1e3a8a; font-weight: 600;">
                                                <i class="fas fa-temperature-high"></i> 28-32°C
                                            </span>
                                            <span style="background: rgba(59, 130, 246, 0.2); padding: 0.15rem 0.5rem; border-radius: 2px; font-size: 0.65rem; color: #1e3a8a; font-weight: 600;">
                                                <i class="fas fa-droplet"></i> 65% RH
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Alert 3 - Success -->
                            <div class="alert-card success" style="background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%); padding: 0.75rem; border-radius: 2px; border-left: 4px solid #16a34a;">
                                <div style="display: flex; gap: 0.75rem;">
                                    <div style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; background: rgba(22, 163, 74, 0.2); border-radius: 50%; flex-shrink: 0;">
                                        <i class="fas fa-check-circle" style="color: #16a34a; font-size: 1.25rem;"></i>
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.25rem;">
                                            <h4 style="margin: 0; font-size: 0.85rem; font-weight: 700; color: #166534;">Kondisi Ideal</h4>
                                            <span style="font-size: 0.65rem; color: #166534; opacity: 0.8;">Minggu Ini</span>
                                        </div>
                                        <p style="margin: 0; font-size: 0.75rem; color: #166534; line-height: 1.4;">
                                            Kelembaban dan suhu optimal untuk pertumbuhan vegetatif. Tingkatkan monitoring HPT.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                
                <!-- Ringkasan Jadwal Tanam -->
                <section class="dashboard-card">
                    <div class="card-header">
                        <h2><i class="fas fa-calendar-check"></i> Ringkasan Jadwal Tanam</h2>
                        <div class="card-subtitle">November 2025</div>
                    </div>
                    <div class="card-content">
                        <!-- Calendar Summary Stats -->
                        <div class="summary-stats" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem; margin-bottom: 1rem;">
                            <div style="background: #eff6ff; padding: 0.65rem; border-radius: 2px; text-align: center;">
                                <div style="font-size: 1.5rem; font-weight: 700; color: #3b82f6;">8</div>
                                <div style="font-size: 0.7rem; color: #1e3a8a;">Total Kegiatan</div>
                            </div>
                            <div style="background: #dcfce7; padding: 0.65rem; border-radius: 2px; text-align: center;">
                                <div style="font-size: 1.5rem; font-weight: 700; color: #16a34a;">5</div>
                                <div style="font-size: 0.7rem; color: #166534;">Selesai</div>
                            </div>
                            <div style="background: #fef3c7; padding: 0.65rem; border-radius: 2px; text-align: center;">
                                <div style="font-size: 1.5rem; font-weight: 700; color: #f59e0b;">2</div>
                                <div style="font-size: 0.7rem; color: #92400e;">Dalam Proses</div>
                            </div>
                            <div style="background: #fee2e2; padding: 0.65rem; border-radius: 2px; text-align: center;">
                                <div style="font-size: 1.5rem; font-weight: 700; color: #ef4444;">1</div>
                                <div style="font-size: 0.7rem; color: #991b1b;">Menunggu</div>
                            </div>
                        </div>
                        
                        <!-- Schedule List -->
                        <div class="schedule-list">
                            <h4 style="font-size: 0.85rem; color: #1e3a8a; margin-bottom: 0.75rem; border-bottom: 2px solid #e5e7eb; padding-bottom: 0.5rem;">
                                Jadwal Minggu Ini
                            </h4>
                            
                            <div class="schedule-items" style="display: flex; flex-direction: column; gap: 0.5rem;">
                                <div class="schedule-item completed" style="display: flex; gap: 0.5rem; padding: 0.5rem; background: #f9fafb; border-radius: 2px; border-left: 3px solid #16a34a;">
                                    <div style="display: flex; align-items: center;">
                                        <i class="fas fa-check-circle" style="color: #16a34a; font-size: 1rem;"></i>
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="font-size: 0.75rem; font-weight: 600; color: #1e3a8a;">Pengairan Fase Vegetatif</div>
                                        <div style="font-size: 0.65rem; color: #6b7280;">
                                            <i class="fas fa-calendar"></i> 1 Nov • 
                                            <i class="fas fa-map-marker-alt"></i> Zona A-D
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="schedule-item in-progress" style="display: flex; gap: 0.5rem; padding: 0.5rem; background: #fef3c7; border-radius: 2px; border-left: 3px solid #f59e0b;">
                                    <div style="display: flex; align-items: center;">
                                        <i class="fas fa-spinner fa-spin" style="color: #f59e0b; font-size: 1rem;"></i>
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="font-size: 0.75rem; font-weight: 600; color: #1e3a8a;">Monitoring Hama & Penyakit</div>
                                        <div style="font-size: 0.65rem; color: #6b7280;">
                                            <i class="fas fa-calendar"></i> 1-3 Nov • 
                                            <i class="fas fa-map-marker-alt"></i> Semua Zona
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="schedule-item pending" style="display: flex; gap: 0.5rem; padding: 0.5rem; background: #f9fafb; border-radius: 2px; border-left: 3px solid #3b82f6;">
                                    <div style="display: flex; align-items: center;">
                                        <i class="fas fa-clock" style="color: #3b82f6; font-size: 1rem;"></i>
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="font-size: 0.75rem; font-weight: 600; color: #1e3a8a;">Penyiangan Gulma</div>
                                        <div style="font-size: 0.65rem; color: #6b7280;">
                                            <i class="fas fa-calendar"></i> 4-5 Nov • 
                                            <i class="fas fa-map-marker-alt"></i> Zona B, E
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="schedule-item pending" style="display: flex; gap: 0.5rem; padding: 0.5rem; background: #f9fafb; border-radius: 2px; border-left: 3px solid #3b82f6;">
                                    <div style="display: flex; align-items: center;">
                                        <i class="fas fa-clock" style="color: #3b82f6; font-size: 1rem;"></i>
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="font-size: 0.75rem; font-weight: 600; color: #1e3a8a;">Pengaturan Tinggi Air</div>
                                        <div style="font-size: 0.65rem; color: #6b7280;">
                                            <i class="fas fa-calendar"></i> 6-7 Nov • 
                                            <i class="fas fa-map-marker-alt"></i> Semua Zona
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Upcoming Important Dates -->
                        <div class="important-dates" style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #e5e7eb;">
                            <h4 style="font-size: 0.85rem; color: #1e3a8a; margin-bottom: 0.75rem;">
                                <i class="fas fa-star"></i> Tanggal Penting
                            </h4>
                            <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.4rem; background: #eff6ff; border-radius: 2px;">
                                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                                        <i class="fas fa-leaf" style="color: #3b82f6;"></i>
                                        <span style="font-size: 0.75rem; color: #1e3a8a;">Pemupukan Susulan I</span>
                                    </div>
                                    <span style="font-size: 0.7rem; font-weight: 600; color: #3b82f6;">15 Nov</span>
                                </div>
                                
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.4rem; background: #fef3c7; border-radius: 2px;">
                                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                                        <i class="fas fa-spray-can" style="color: #f59e0b;"></i>
                                        <span style="font-size: 0.75rem; color: #1e3a8a;">Pengendalian HPT</span>
                                    </div>
                                    <span style="font-size: 0.7rem; font-weight: 600; color: #f59e0b;">22 Nov</span>
                                </div>
                                
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.4rem; background: #eff6ff; border-radius: 2px;">
                                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                                        <i class="fas fa-tint" style="color: #3b82f6;"></i>
                                        <span style="font-size: 0.75rem; color: #1e3a8a;">Puncak Kebutuhan Air</span>
                                    </div>
                                    <span style="font-size: 0.7rem; font-weight: 600; color: #3b82f6;">28 Nov</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                
            </div>
        </div>

        <!-- Calendar Grid (hidden) -->
        <div class="calendar-grid" style="display: none;">
            
            <!-- Left Column -->
            <div class="left-column">
                
                <!-- Calendar Navigation -->
                <section class="dashboard-card">
                    <div class="card-header">
                        <h2><i class="fas fa-calendar"></i> Navigasi Kalender</h2>
                        <div class="calendar-nav-controls">
                            <button class="btn-nav" onclick="CalendarManager.previousMonth()">
                                <i class="fas fa-chevron-left"></i>
                            </button>
                            <span id="currentMonthYear">November 2025</span>
                            <button class="btn-nav" onclick="CalendarManager.nextMonth()">
                                <i class="fas fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                    <div class="card-content">
                        <div class="mini-calendar" id="miniCalendar">
                            <!-- Mini calendar will be populated by JavaScript -->
                        </div>
                        <div class="calendar-legend">
                            <h4>Legenda</h4>
                            <div class="legend-item">
                                <div class="color-box planting"></div>
                                <span>Periode Tanam</span>
                            </div>
                            <div class="legend-item">
                                <div class="color-box fertilizing"></div>
                                <span>Pemupukan</span>
                            </div>
                            <div class="legend-item">
                                <div class="color-box pest-control"></div>
                                <span>Pengendalian HPT</span>
                            </div>
                            <div class="legend-item">
                                <div class="color-box harvest"></div>
                                <span>Panen</span>
                            </div>
                            <div class="legend-item">
                                <div class="color-box irrigation"></div>
                                <span>Irigasi</span>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Weather Forecast -->
                <section class="dashboard-card">
                    <div class="card-header">
                        <h2><i class="fas fa-cloud-sun"></i> Prakiraan Cuaca</h2>
                        <div class="card-subtitle">7 Hari ke Depan</div>
                    </div>
                    <div class="card-content">
                        <div class="weather-forecast" id="weatherForecast">
                            <!-- Weather forecast will be populated by JavaScript -->
                        </div>
                        <div class="weather-summary">
                            <div class="summary-item">
                                <div class="summary-icon">
                                    <i class="fas fa-cloud-rain"></i>
                                </div>
                                <div class="summary-content">
                                    <div class="summary-value">65%</div>
                                    <div class="summary-label">Kemungkinan Hujan</div>
                                </div>
                            </div>
                            <div class="summary-item">
                                <div class="summary-icon">
                                    <i class="fas fa-thermometer-half"></i>
                                </div>
                                <div class="summary-content">
                                    <div class="summary-value">28-32°C</div>
                                    <div class="summary-label">Rentang Suhu</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Quick Actions -->
                <section class="dashboard-card">
                    <div class="card-header">
                        <h2><i class="fas fa-bolt"></i> Aksi Cepat</h2>
                    </div>
                    <div class="card-content">
                        <div class="quick-actions">
                            <button class="action-btn primary" onclick="CalendarManager.addPlantingSchedule()">
                                <i class="fas fa-plus"></i>
                                <span>Tambah Jadwal Tanam</span>
                            </button>
                            <button class="action-btn success" onclick="CalendarManager.scheduleIrrigation()">
                                <i class="fas fa-tint"></i>
                                <span>Jadwalkan Irigasi</span>
                            </button>
                            <button class="action-btn warning" onclick="CalendarManager.scheduleFertilizing()">
                                <i class="fas fa-leaf"></i>
                                <span>Jadwal Pemupukan</span>
                            </button>
                            <button class="action-btn secondary" onclick="CalendarManager.exportCalendar()">
                                <i class="fas fa-download"></i>
                                <span>Export Kalender</span>
                            </button>
                        </div>
                    </div>
                </section>

                <!-- Calendar Statistics -->
                <section class="dashboard-card">
                    <div class="card-header">
                        <h2><i class="fas fa-chart-bar"></i> Statistik Kalender</h2>
                        <div class="card-subtitle">Tahun 2025</div>
                    </div>
                    <div class="card-content">
                        <div class="calendar-stats">
                            <div class="stat-item">
                                <div class="stat-value">3</div>
                                <div class="stat-label">Musim Tanam</div>
                                <div class="stat-description">MT I, MK, MT II</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-value">156</div>
                                <div class="stat-label">Total Kegiatan</div>
                                <div class="stat-description">Sudah terjadwal</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-value">89.5%</div>
                                <div class="stat-label">Ketepatan Jadwal</div>
                                <div class="stat-description">Realisasi vs target</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-value">42</div>
                                <div class="stat-label">Hari Hujan</div>
                                <div class="stat-description">Mempengaruhi jadwal</div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <!-- Center Column -->
            <div class="center-column">
                
                <!-- Main Calendar -->
                <section class="dashboard-card calendar-main">
                    <div class="card-header">
                        <h2><i class="fas fa-calendar-alt"></i> Kalender Kegiatan Pertanian</h2>
                        <div class="card-actions">
                            <div class="view-controls">
                                <button class="view-btn active" onclick="CalendarManager.setView('month')">Bulan</button>
                                <button class="view-btn" onclick="CalendarManager.setView('week')">Minggu</button>
                                <button class="view-btn" onclick="CalendarManager.setView('day')">Hari</button>
                            </div>
                            <div class="filter-controls">
                                <select id="activityFilter" class="filter-select">
                                    <option value="">Semua Kegiatan</option>
                                    <option value="tanam">Penanaman</option>
                                    <option value="pupuk">Pemupukan</option>
                                    <option value="hpt">Pengendalian HPT</option>
                                    <option value="panen">Panen</option>
                                    <option value="irigasi">Irigasi</option>
                                </select>
                                <select id="zoneFilter" class="filter-select">
                                    <option value="">Semua Zona</option>
                                    <option value="sebakung-jaya">Sebakung Jaya</option>
                                    <option value="rawa-mulia">Rawa Mulia</option>
                                    <option value="sri-raharja">Sri Raharja</option>
                                    <option value="sumber-sari">Sumber Sari</option>
                                    <option value="petiku">Petiku</option>
                                    <option value="maruat">Maruat</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="card-content">
                        <div class="calendar-container">
                            <div class="calendar-header">
                                <div class="calendar-nav">
                                    <button class="btn-nav-large" onclick="CalendarManager.previousMonth()">
                                        <i class="fas fa-chevron-left"></i>
                                    </button>
                                    <h3 id="calendarMonthYear">November 2025</h3>
                                    <button class="btn-nav-large" onclick="CalendarManager.nextMonth()">
                                        <i class="fas fa-chevron-right"></i>
                                    </button>
                                </div>
                                <div class="calendar-days-header">
                                    <div class="day-header">Min</div>
                                    <div class="day-header">Sen</div>
                                    <div class="day-header">Sel</div>
                                    <div class="day-header">Rab</div>
                                    <div class="day-header">Kam</div>
                                    <div class="day-header">Jum</div>
                                    <div class="day-header">Sab</div>
                                </div>
                            </div>
                            <div class="calendar-body" id="calendarBody">
                                <!-- Calendar days will be populated by JavaScript -->
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <!-- Right Column -->
            <div class="right-column">
                
                <!-- Today's Activities -->
                <section class="dashboard-card">
                    <div class="card-header">
                        <h2><i class="fas fa-tasks"></i> Kegiatan Hari Ini</h2>
                        <div class="card-subtitle">${new Date().toLocaleDateString('id-ID', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                        })}</div>
                    </div>
                    <div class="card-content">
                        <div class="today-activities" id="todayActivities">
                            <!-- Today's activities will be populated by JavaScript -->
                        </div>
                    </div>
                </section>

                <!-- Upcoming Activities -->
                <section class="dashboard-card">
                    <div class="card-header">
                        <h2><i class="fas fa-clock"></i> Kegiatan Mendatang</h2>
                        <div class="card-subtitle">7 Hari ke Depan</div>
                    </div>
                    <div class="card-content">
                        <div class="upcoming-activities" id="upcomingActivities">
                            <!-- Upcoming activities will be populated by JavaScript -->
                        </div>
                        <div class="activities-summary">
                            <button class="btn-link" onclick="CalendarManager.showAllActivities()">
                                Lihat Semua Kegiatan
                            </button>
                        </div>
                    </div>
                </section>

                <!-- Seasonal Reminders -->
                <section class="dashboard-card">
                    <div class="card-header">
                        <h2><i class="fas fa-bell"></i> Pengingat Musiman</h2>
                    </div>
                    <div class="card-content">
                        <div class="seasonal-reminders" id="seasonalReminders">
                            <!-- Seasonal reminders will be populated by JavaScript -->
                        </div>
                    </div>
                </section>

                <!-- Water Requirement Forecast -->
                <section class="dashboard-card">
                    <div class="card-header">
                        <h2><i class="fas fa-chart-area"></i> Proyeksi Kebutuhan Air</h2>
                        <div class="card-subtitle">3 Bulan ke Depan</div>
                    </div>
                    <div class="card-content">
                        <div class="water-forecast-chart">
                            <canvas id="waterRequirementChart" width="300" height="200"></canvas>
                        </div>
                        <div class="forecast-summary">
                            <div class="forecast-item peak">
                                <div class="forecast-date">28 Nov 2025</div>
                                <div class="forecast-value">165.8 m³/det</div>
                                <div class="forecast-label">Kebutuhan Puncak</div>
                            </div>
                            <div class="forecast-item low">
                                <div class="forecast-date">15 Jan 2026</div>
                                <div class="forecast-value">89.2 m³/det</div>
                                <div class="forecast-label">Kebutuhan Minimum</div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Critical Dates -->
                <section class="dashboard-card alerts-card">
                    <div class="card-header">
                        <h2><i class="fas fa-exclamation-triangle"></i> Tanggal Penting</h2>
                    </div>
                    <div class="card-content">
                        <div class="critical-dates" id="criticalDates">
                            <!-- Critical dates will be populated by JavaScript -->
                        </div>
                    </div>
                </section>
            </div>
        </div>
        `;
    }
};

// Calendar Manager Class
class CalendarManager {
    constructor() {
        this.currentDate = new Date();
        this.currentView = 'month';
        this.activities = [];
        this.selectedDate = null;
        this.filters = {
            activity: '',
            zone: ''
        };
        this.init();
    }

    init() {
        this.loadActivitiesData();
        this.populateTodayActivities();
        this.populateUpcomingActivities();
        this.populateSeasonalReminders();
        this.populateWeatherForecast();
        this.populateCriticalDates();
        this.setupEventListeners();
        this.renderCalendar();
        this.initializeCharts();
    }

    loadActivitiesData() {
        // Sample calendar activities data
        this.activities = [
            {
                id: 1,
                date: new Date(2025, 10, 1), // November 1, 2025
                type: 'tanam',
                title: 'Penanaman Padi MT II',
                zone: 'sebakung-jaya',
                area: '2,340 Ha',
                description: 'Penanaman padi varietas IR64 di zona Sebakung Jaya A1-A3',
                status: 'completed',
                priority: 'high'
            },
            {
                id: 2,
                date: new Date(2025, 10, 5),
                type: 'pupuk',
                title: 'Pemupukan Dasar NPK',
                zone: 'rawa-mulia',
                area: '1,850 Ha',
                description: 'Aplikasi pupuk NPK 15-15-15 dosis 300 kg/Ha',
                status: 'scheduled',
                priority: 'high'
            },
            {
                id: 3,
                date: new Date(2025, 10, 8),
                type: 'irigasi',
                title: 'Pengaturan Irigasi Fase Vegetatif',
                zone: 'sri-raharja',
                area: '3,200 Ha',
                description: 'Pengaturan tinggi air 5-7 cm untuk fase vegetatif',
                status: 'scheduled',
                priority: 'medium'
            },
            {
                id: 4,
                date: new Date(2025, 10, 12),
                type: 'hpt',
                title: 'Pengendalian Wereng Coklat',
                zone: 'petiku',
                area: '890 Ha',
                description: 'Aplikasi insektisida berbahan aktif imidakloprid',
                status: 'scheduled',
                priority: 'urgent'
            },
            {
                id: 5,
                date: new Date(2025, 10, 15),
                type: 'pupuk',
                title: 'Pemupukan Susulan Urea',
                zone: 'sumber-sari',
                area: '2,100 Ha',
                description: 'Aplikasi pupuk Urea dosis 150 kg/Ha fase anakan aktif',
                status: 'scheduled',
                priority: 'high'
            },
            {
                id: 6,
                date: new Date(2025, 10, 20),
                type: 'panen',
                title: 'Panen Raya MT I',
                zone: 'maruat',
                area: '1,640 Ha',
                description: 'Panen padi MT I varietas Ciherang',
                status: 'scheduled',
                priority: 'high'
            }
        ];
    }

    populateTodayActivities() {
        const container = document.getElementById('todayActivities');
        if (!container) return;

        const today = new Date();
        const todayActivities = this.activities.filter(activity => {
            const activityDate = new Date(activity.date);
            return activityDate.toDateString() === today.toDateString();
        });

        if (todayActivities.length === 0) {
            container.innerHTML = `
                <div class="no-activities">
                    <i class="fas fa-calendar-check"></i>
                    <p>Tidak ada kegiatan terjadwal hari ini</p>
                </div>
            `;
            return;
        }

        container.innerHTML = todayActivities.map(activity => `
            <div class="activity-item ${activity.type} ${activity.priority}">
                <div class="activity-icon">
                    <i class="fas ${this.getActivityIcon(activity.type)}"></i>
                </div>
                <div class="activity-content">
                    <h4>${activity.title}</h4>
                    <p>${activity.description}</p>
                    <div class="activity-meta">
                        <span class="zone">${this.getZoneText(activity.zone)}</span>
                        <span class="area">${activity.area}</span>
                    </div>
                </div>
                <div class="activity-status ${activity.status}">
                    ${this.getStatusText(activity.status)}
                </div>
            </div>
        `).join('');
    }

    populateUpcomingActivities() {
        const container = document.getElementById('upcomingActivities');
        if (!container) return;

        const today = new Date();
        const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
        
        const upcomingActivities = this.activities.filter(activity => {
            const activityDate = new Date(activity.date);
            return activityDate > today && activityDate <= nextWeek;
        }).sort((a, b) => new Date(a.date) - new Date(b.date));

        container.innerHTML = upcomingActivities.map(activity => `
            <div class="activity-item upcoming ${activity.type}">
                <div class="activity-date">
                    <div class="date-day">${activity.date.getDate()}</div>
                    <div class="date-month">${activity.date.toLocaleDateString('id-ID', { month: 'short' })}</div>
                </div>
                <div class="activity-content">
                    <h4>${activity.title}</h4>
                    <div class="activity-meta">
                        <span class="zone">${this.getZoneText(activity.zone)}</span>
                        <span class="area">${activity.area}</span>
                    </div>
                </div>
                <div class="activity-priority ${activity.priority}">
                    ${this.getPriorityText(activity.priority)}
                </div>
            </div>
        `).join('');
    }

    populateSeasonalReminders() {
        const container = document.getElementById('seasonalReminders');
        if (!container) return;

        const reminders = [
            {
                type: 'weather',
                title: 'Puncak Musim Hujan',
                description: 'Siapkan drainase dan pengaturan air yang optimal',
                date: 'Desember - Januari',
                priority: 'high'
            },
            {
                type: 'pest',
                title: 'Musim Wereng',
                description: 'Tingkatkan monitoring dan siapkan pengendalian',
                date: 'November - Desember',
                priority: 'urgent'
            },
            {
                type: 'fertilizer',
                title: 'Ketersediaan Pupuk',
                description: 'Pastikan stok pupuk untuk pemupukan susulan',
                date: 'Minggu ke-3 November',
                priority: 'medium'
            }
        ];

        container.innerHTML = reminders.map(reminder => `
            <div class="reminder-item ${reminder.priority}">
                <div class="reminder-icon">
                    <i class="fas ${this.getReminderIcon(reminder.type)}"></i>
                </div>
                <div class="reminder-content">
                    <h4>${reminder.title}</h4>
                    <p>${reminder.description}</p>
                    <div class="reminder-date">${reminder.date}</div>
                </div>
            </div>
        `).join('');
    }

    populateWeatherForecast() {
        const container = document.getElementById('weatherForecast');
        if (!container) return;

        const forecast = [
            { day: 'Sen', date: '1', temp: '28°', condition: 'sunny', rain: 0 },
            { day: 'Sel', date: '2', temp: '29°', condition: 'partly-cloudy', rain: 20 },
            { day: 'Rab', date: '3', temp: '27°', condition: 'rainy', rain: 75 },
            { day: 'Kam', date: '4', temp: '26°', condition: 'rainy', rain: 85 },
            { day: 'Jum', date: '5', temp: '28°', condition: 'cloudy', rain: 45 },
            { day: 'Sab', date: '6', temp: '30°', condition: 'sunny', rain: 5 },
            { day: 'Min', date: '7', temp: '31°', condition: 'sunny', rain: 0 }
        ];

        container.innerHTML = forecast.map(day => `
            <div class="forecast-day">
                <div class="forecast-date">
                    <div class="day-name">${day.day}</div>
                    <div class="day-number">${day.date}</div>
                </div>
                <div class="forecast-icon">
                    <i class="fas ${this.getWeatherIcon(day.condition)}"></i>
                </div>
                <div class="forecast-temp">${day.temp}</div>
                <div class="forecast-rain">${day.rain}%</div>
            </div>
        `).join('');
    }

    populateCriticalDates() {
        const container = document.getElementById('criticalDates');
        if (!container) return;

        const criticalDates = [
            {
                date: '28 Nov 2025',
                title: 'Puncak Kebutuhan Air',
                description: 'Fase reproduktif massal - kebutuhan air maksimal',
                type: 'water',
                urgency: 'critical'
            },
            {
                date: '5 Des 2025',
                title: 'Batas Akhir Tanam MT II',
                description: 'Deadline penanaman untuk menghindari risiko cuaca',
                type: 'planting',
                urgency: 'warning'
            },
            {
                date: '15 Des 2025',
                title: 'Prediksi Puncak Musim Hujan',
                description: 'Siapkan sistem drainase dan pengaturan air',
                type: 'weather',
                urgency: 'warning'
            },
            {
                date: '2 Feb 2026',
                title: 'Mulai Panen MT II',
                description: 'Persiapan alat dan tenaga kerja panen',
                type: 'harvest',
                urgency: 'info'
            }
        ];

        container.innerHTML = criticalDates.map(item => `
            <div class="critical-date-item ${item.urgency}">
                <div class="date-info">
                    <div class="critical-date">${item.date}</div>
                    <div class="date-type ${item.type}">
                        <i class="fas ${this.getCriticalDateIcon(item.type)}"></i>
                    </div>
                </div>
                <div class="date-content">
                    <h4>${item.title}</h4>
                    <p>${item.description}</p>
                </div>
            </div>
        `).join('');
    }

    renderCalendar() {
        const calendarBody = document.getElementById('calendarBody');
        if (!calendarBody) return;

        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());

        const calendarDays = [];
        const currentDate = new Date(startDate);

        // Generate 42 days (6 weeks)
        for (let i = 0; i < 42; i++) {
            const dayActivities = this.activities.filter(activity => {
                const activityDate = new Date(activity.date);
                return activityDate.toDateString() === currentDate.toDateString();
            });

            calendarDays.push({
                date: new Date(currentDate),
                isCurrentMonth: currentDate.getMonth() === month,
                isToday: currentDate.toDateString() === new Date().toDateString(),
                activities: dayActivities
            });

            currentDate.setDate(currentDate.getDate() + 1);
        }

        calendarBody.innerHTML = calendarDays.map(day => `
            <div class="calendar-day ${day.isCurrentMonth ? 'current-month' : 'other-month'} ${day.isToday ? 'today' : ''}" 
                 onclick="CalendarManager.selectDate('${day.date.toISOString()}')">
                <div class="day-number">${day.date.getDate()}</div>
                <div class="day-activities">
                    ${day.activities.slice(0, 3).map(activity => `
                        <div class="activity-dot ${activity.type}" title="${activity.title}"></div>
                    `).join('')}
                    ${day.activities.length > 3 ? `<div class="activity-more">+${day.activities.length - 3}</div>` : ''}
                </div>
            </div>
        `).join('');

        // Update calendar header
        const monthYearElements = document.querySelectorAll('#currentMonthYear, #calendarMonthYear');
        const monthYearText = this.currentDate.toLocaleDateString('id-ID', { 
            month: 'long', 
            year: 'numeric' 
        });
        
        monthYearElements.forEach(element => {
            if (element) element.textContent = monthYearText;
        });
    }

    initializeCharts() {
        this.initWaterRequirementChart();
    }

    initWaterRequirementChart() {
        const ctx = document.getElementById('waterRequirementChart');
        if (!ctx) return;

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Nov', 'Des', 'Jan', 'Feb'],
                datasets: [{
                    label: 'Kebutuhan Air (m³/det)',
                    data: [127.5, 165.8, 148.2, 89.2],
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
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'm³/det'
                        }
                    }
                }
            }
        });
    }

    setupEventListeners() {
        // Filter event listeners
        const activityFilter = document.getElementById('activityFilter');
        const zoneFilter = document.getElementById('zoneFilter');

        if (activityFilter) {
            activityFilter.addEventListener('change', () => {
                this.filters.activity = activityFilter.value;
                this.applyFilters();
            });
        }

        if (zoneFilter) {
            zoneFilter.addEventListener('change', () => {
                this.filters.zone = zoneFilter.value;
                this.applyFilters();
            });
        }
    }

    applyFilters() {
        // Filter activities based on selected filters
        // This would typically update the calendar display
        this.renderCalendar();
    }

    // Helper methods for getting display text and icons
    getActivityIcon(type) {
        const icons = {
            'tanam': 'fa-seedling',
            'pupuk': 'fa-leaf',
            'hpt': 'fa-bug',
            'panen': 'fa-cut',
            'irigasi': 'fa-tint'
        };
        return icons[type] || 'fa-calendar';
    }

    getZoneText(zone) {
        const zoneMap = {
            'sebakung-jaya': 'Sebakung Jaya',
            'rawa-mulia': 'Rawa Mulia',
            'sri-raharja': 'Sri Raharja',
            'sumber-sari': 'Sumber Sari',
            'petiku': 'Petiku',
            'maruat': 'Maruat'
        };
        return zoneMap[zone] || zone;
    }

    getStatusText(status) {
        const statusMap = {
            'scheduled': 'Terjadwal',
            'in-progress': 'Berlangsung',
            'completed': 'Selesai',
            'cancelled': 'Dibatalkan'
        };
        return statusMap[status] || status;
    }

    getPriorityText(priority) {
        const priorityMap = {
            'urgent': 'Mendesak',
            'high': 'Tinggi',
            'medium': 'Sedang',
            'low': 'Rendah'
        };
        return priorityMap[priority] || priority;
    }

    getReminderIcon(type) {
        const icons = {
            'weather': 'fa-cloud-rain',
            'pest': 'fa-bug',
            'fertilizer': 'fa-leaf',
            'irrigation': 'fa-tint'
        };
        return icons[type] || 'fa-bell';
    }

    getWeatherIcon(condition) {
        const icons = {
            'sunny': 'fa-sun',
            'partly-cloudy': 'fa-cloud-sun',
            'cloudy': 'fa-cloud',
            'rainy': 'fa-cloud-rain'
        };
        return icons[condition] || 'fa-cloud';
    }

    getCriticalDateIcon(type) {
        const icons = {
            'water': 'fa-tint',
            'planting': 'fa-seedling',
            'weather': 'fa-cloud-rain',
            'harvest': 'fa-cut'
        };
        return icons[type] || 'fa-calendar';
    }

    // Navigation methods
    previousMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.renderCalendar();
    }

    nextMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.renderCalendar();
    }

    setView(view) {
        this.currentView = view;
        // Update active view button
        document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
        // Implement view change logic
        console.log(`Switching to ${view} view`);
    }

    selectDate(dateString) {
        this.selectedDate = new Date(dateString);
        console.log(`Selected date: ${this.selectedDate.toLocaleDateString('id-ID')}`);
        // Implement date selection logic
    }

    // Action methods
    addPlantingSchedule() {
        console.log('Adding planting schedule...');
        // Implement add planting schedule logic
    }

    scheduleIrrigation() {
        console.log('Scheduling irrigation...');
        // Implement schedule irrigation logic
    }

    scheduleFertilizing() {
        console.log('Scheduling fertilizing...');
        // Implement schedule fertilizing logic
    }

    exportCalendar() {
        console.log('Exporting calendar...');
        // Implement calendar export logic
    }

    showAllActivities() {
        console.log('Showing all activities...');
        // Implement show all activities logic
    }
}

// Export to global scope
window.CalendarPageContent = CalendarPageContent;
window.CalendarManager = new CalendarManager();

console.log('Calendar page module loaded successfully');