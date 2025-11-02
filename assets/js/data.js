// Mock data untuk dashboard Rawa Sebakung
const RawaSebakungData = {
    // Data stasiun curah hujan
    rainStations: [
        {
            id: 'sebakung',
            name: 'Pos Hujan Sebakung',
            status: 'online',
            rainfall: 15.0,
            unit: 'mm',
            period: '24 Jam Terakhir',
            coordinates: [-1.5385, 116.4405],
            hourlyData: [0, 0, 2.3, 4.1, 7.2, 1.4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        },
        {
            id: 'kapuas',
            name: 'Pos Hujan Kapuas',
            status: 'online',
            rainfall: 5.4,
            unit: 'mm',
            period: '24 Jam Terakhir',
            coordinates: [-1.5285, 116.4305],
            hourlyData: [0, 0, 0, 1.2, 2.1, 2.1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        },
        {
            id: 'rawa-barat',
            name: 'Pos Hujan Rawa Barat',
            status: 'online',
            rainfall: 12.9,
            unit: 'mm',
            period: '24 Jam Terakhir',
            coordinates: [-1.5485, 116.4205],
            hourlyData: [0, 0, 3.2, 5.1, 2.8, 1.8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        },
        {
            id: 'timur',
            name: 'Pos Hujan Timur',
            status: 'online',
            rainfall: 11.4,
            unit: 'mm',
            period: '24 Jam Terakhir',
            coordinates: [-1.5285, 116.4605],
            hourlyData: [0, 0, 2.8, 4.3, 2.9, 1.4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        },
        {
            id: 'selatan',
            name: 'Pos Hujan Selatan',
            status: 'online',
            rainfall: 3.6,
            unit: 'mm',
            period: '24 Jam Terakhir',
            coordinates: [-1.5585, 116.4405],
            hourlyData: [0, 0, 0.8, 1.2, 1.1, 0.5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        },
        {
            id: 'danau',
            name: 'Pos Hujan Danau',
            status: 'offline',
            rainfall: null,
            unit: 'mm',
            period: 'Tidak Ada Data',
            coordinates: [-1.5185, 116.4505],
            hourlyData: null
        }
    ],

    // Data pintu air
    waterGates: [
        {
            id: 'c3',
            name: 'Pintu Air C3',
            status: 'open',
            waterLevel: 156,
            levelStatus: 'very-high',
            levelText: 'Sangat Tinggi',
            opening: 71,
            inflow: 26.9,
            outflow: 25.0,
            coordinates: [-1.5385, 116.4405],
            alertLevel: 'critical'
        },
        {
            id: 'd4',
            name: 'Pintu Air D4',
            status: 'open',
            waterLevel: 145,
            levelStatus: 'high',
            levelText: 'Tinggi',
            opening: 60,
            inflow: 18.8,
            outflow: 16.2,
            coordinates: [-1.5285, 116.4305],
            alertLevel: 'high'
        },
        {
            id: 'a1',
            name: 'Pintu Air A1',
            status: 'open',
            waterLevel: 126,
            levelStatus: 'normal',
            levelText: 'Normal',
            opening: 48,
            inflow: 13.4,
            outflow: 10.5,
            coordinates: [-1.5485, 116.4205],
            alertLevel: 'normal'
        },
        {
            id: 'b2',
            name: 'Pintu Air B2',
            status: 'closed',
            waterLevel: 113,
            levelStatus: 'low',
            levelText: 'Rendah',
            opening: 0,
            inflow: 0.0,
            outflow: 0.0,
            coordinates: [-1.5285, 116.4605],
            alertLevel: 'low'
        }
    ],

    // Data pasang surut
    tidalData: {
        current: {
            height: 2.9,
            status: 'Pasang',
            time: new Date()
        },
        schedule: [
            { time: '00:15', type: 'Surut Rendah', height: 0.3, status: 'past' },
            { time: '06:15', type: 'Pasang Tinggi', height: 2.8, status: 'past' },
            { time: '12:45', type: 'Surut Rendah', height: 0.4, status: 'current' },
            { time: '18:30', type: 'Pasang Tinggi', height: 2.9, status: 'upcoming' },
            { time: '23:55', type: 'Surut Rendah', height: 0.2, status: 'future' },
            { time: '05:20', type: 'Pasang Tinggi', height: 3.1, status: 'future' }
        ],
        hourlyData: [2.1, 1.8, 1.5, 1.2, 0.9, 0.6, 0.4, 0.3, 0.5, 0.8, 1.2, 1.6, 2.0, 2.3, 2.6, 2.8, 2.9, 2.8, 2.6, 2.3, 2.0, 1.6, 1.2, 0.8]
    },

    // Data peringatan hujan
    rainWarnings: [
        {
            id: 1,
            type: 'Hujan Lebat',
            location: 'Pos Sebakung: 15.0 mm',
            time: '2 jam lalu',
            level: 'critical',
            badge: 'KRITIK',
            icon: 'fas fa-bolt'
        },
        {
            id: 2,
            type: 'Hujan Sedang',
            location: 'Pos Kapuas: 5.4 mm',
            time: '5 jam lalu',
            level: 'warning',
            badge: 'WASPADA',
            icon: 'fas fa-cloud-rain'
        },
        {
            id: 3,
            type: 'Hujan + Petir',
            location: 'Pos Rawa Barat: 45.0mm',
            time: '1 jam lalu',
            level: 'danger',
            badge: 'BAHAYA',
            icon: 'fas fa-cloud-bolt'
        },
        {
            id: 4,
            type: 'Hujan Deras',
            location: 'Pos Timur: 21.6mm',
            time: '3 jam lalu',
            level: 'warning',
            badge: 'WASPADA',
            icon: 'fas fa-cloud-showers-heavy'
        },
        {
            id: 5,
            type: 'Prediksi Hujan',
            location: 'Area Selatan: 6 jam kedepan',
            time: 'Perkiraan: 24mm',
            level: 'info',
            badge: 'INFO',
            icon: 'fas fa-info-circle'
        },
        {
            id: 6,
            type: 'Akumulasi Harian',
            location: 'Total wilayah: 125.0mm',
            time: '24 jam terakhir',
            level: 'high',
            badge: 'TINGGI',
            icon: 'fas fa-chart-line'
        }
    ],

    // Data peringatan pasang surut
    tidalWarnings: [
        {
            id: 1,
            type: 'Pasang Ekstrem',
            location: '05:20 - 3.1m (Besok)',
            time: '10 jam lagi',
            level: 'extreme',
            badge: 'EKSTREM',
            icon: 'fas fa-exclamation'
        },
        {
            id: 2,
            type: 'Pasang Tinggi',
            location: '18:30 - 2.9m',
            time: '1 jam lagi',
            level: 'warning',
            badge: 'WASPADA',
            icon: 'fas fa-arrow-up'
        },
        {
            id: 3,
            type: 'Kombinasi Hujan + Pasang',
            location: 'Risk banjir tinggi',
            time: '2 jam lagi',
            level: 'combination',
            badge: 'KOMBINASI',
            icon: 'fas fa-exclamation-triangle'
        },
        {
            id: 4,
            type: 'Air Laut Masuk',
            location: 'Intrusi salinitas tinggi',
            time: 'Berlangsung sekarang',
            level: 'intrusion',
            badge: 'INTRUSI',
            icon: 'fas fa-tint'
        },
        {
            id: 5,
            type: 'Surut Rendah',
            location: '23:55 - 0.2m',
            time: '5 jam lagi',
            level: 'normal',
            badge: 'NORMAL',
            icon: 'fas fa-arrow-down'
        },
        {
            id: 6,
            type: 'Window Operasi',
            location: 'Optimal untuk buka pintu',
            time: '01:00 - 05:00',
            level: 'operation',
            badge: 'OPERASI',
            icon: 'fas fa-cog'
        }
    ],

    // Metrics utama
    keyMetrics: {
        ndvi: {
            value: 0.66,
            trend: 5.2,
            unit: '',
            description: 'NDVI Rata-rata'
        },
        areaPlanted: {
            value: 292,
            trend: 12.8,
            unit: 'Ha',
            description: 'Luas Tanam'
        },
        productivity: {
            value: 5.0,
            trend: 8.7,
            unit: 'Ton/Ha',
            description: 'Produktivitas'
        },
        waterEfficiency: {
            value: 92,
            trend: 15.3,
            unit: '%',
            description: 'Efisiensi Air'
        }
    },

    // Data NDVI untuk peta (koordinat disesuaikan dengan area Rawa Sebakung)
    ndviData: {
        zones: [
            {
                name: 'Zona A - Gunung Intan',
                bounds: [[-1.545, 116.434], [-1.530, 116.449]],
                ndvi: 0.75,
                level: 'high'
            },
            {
                name: 'Zona B - Sebakung Jaya',
                bounds: [[-1.530, 116.434], [-1.515, 116.449]],
                ndvi: 0.58,
                level: 'medium'
            },
            {
                name: 'Zona C - Maruat',
                bounds: [[-1.545, 116.449], [-1.530, 116.464]],
                ndvi: 0.42,
                level: 'medium'
            },
            {
                name: 'Zona D - Petiku',
                bounds: [[-1.530, 116.449], [-1.515, 116.464]],
                ndvi: 0.31,
                level: 'low'
            }
        ]
    },

    // Data jaringan irigasi (koordinat disesuaikan dengan area Rawa Sebakung)
    irrigationNetwork: {
        primary: [
            { name: 'Saluran Primer 1', coordinates: [[-1.5385, 116.4305], [-1.5385, 116.4605]], status: 'good' },
            { name: 'Saluran Primer 2', coordinates: [[-1.5285, 116.4305], [-1.5285, 116.4605]], status: 'good' }
        ],
        secondary: [
            { name: 'Saluran Sekunder 1', coordinates: [[-1.5485, 116.4405], [-1.5185, 116.4405]], status: 'good' },
            { name: 'Saluran Sekunder 2', coordinates: [[-1.5485, 116.4505], [-1.5185, 116.4505]], status: 'maintenance' }
        ]
    }
};

// Fungsi utilitas
const Utils = {
    // Format angka dengan pemisah ribuan
    formatNumber: (num) => {
        if (num === null || num === undefined) return '--';
        return new Intl.NumberFormat('id-ID').format(num);
    },

    // Format waktu
    formatTime: (date) => {
        return date.toLocaleTimeString('id-ID', { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        });
    },

    // Format tanggal
    formatDate: (date) => {
        return date.toLocaleDateString('id-ID', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    },

    // Generate random data untuk simulasi real-time
    generateRandomVariation: (baseValue, variation = 0.1) => {
        const min = baseValue * (1 - variation);
        const max = baseValue * (1 + variation);
        return Math.random() * (max - min) + min;
    },

    // Update timestamp
    updateTimestamp: () => {
        const now = new Date();
        const timeString = Utils.formatTime(now);
        const lastUpdateElement = document.getElementById('lastUpdate');
        if (lastUpdateElement) {
            lastUpdateElement.textContent = `Last Update: ${timeString}`;
        }
    },

    // Debounce function
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Animate number changes
    animateNumber: (element, startValue, endValue, duration = 1000) => {
        const startTime = performance.now();
        const difference = endValue - startValue;

        const updateNumber = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = startValue + (difference * easeOut);
            
            element.textContent = Utils.formatNumber(currentValue.toFixed(1));

            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            }
        };

        requestAnimationFrame(updateNumber);
    }
};

// Event handlers
const EventHandlers = {
    // Refresh data cuaca
    refreshWeatherData: () => {
        console.log('Refreshing weather data...');
        // Simulasi update data cuaca
        RawaSebakungData.rainStations.forEach(station => {
            if (station.status === 'online' && station.rainfall !== null) {
                station.rainfall = Utils.generateRandomVariation(station.rainfall, 0.2);
            }
        });
        // Trigger update UI
        if (window.WeatherCharts && window.WeatherCharts.updateAllCharts) {
            window.WeatherCharts.updateAllCharts();
        }
    },

    // Refresh data air
    refreshWaterData: () => {
        console.log('Refreshing water data...');
        // Simulasi update data pintu air
        RawaSebakungData.waterGates.forEach(gate => {
            if (gate.status === 'open') {
                gate.inflow = Utils.generateRandomVariation(gate.inflow, 0.1);
                gate.outflow = Utils.generateRandomVariation(gate.outflow, 0.1);
            }
        });
    },

    // Refresh data pasang surut
    refreshTidalData: () => {
        console.log('Refreshing tidal data...');
        // Simulasi update data pasang surut
        RawaSebakungData.tidalData.current.height = Utils.generateRandomVariation(
            RawaSebakungData.tidalData.current.height, 
            0.05
        );
        
        if (window.TidalChart && window.TidalChart.updateChart) {
            window.TidalChart.updateChart();
        }
    }
};

// Export ke global scope untuk akses dari HTML
window.RawaSebakungData = RawaSebakungData;
window.Utils = Utils;
window.EventHandlers = EventHandlers;

// Auto-update timestamp setiap detik
setInterval(() => {
    Utils.updateTimestamp();
}, 1000);

// Fungsi global untuk refresh data (dipanggil dari HTML onclick)
window.refreshWeatherData = EventHandlers.refreshWeatherData;
window.refreshWaterData = EventHandlers.refreshWaterData;
window.refreshTidalData = EventHandlers.refreshTidalData;

console.log('Rawa Sebakung Data module loaded successfully');