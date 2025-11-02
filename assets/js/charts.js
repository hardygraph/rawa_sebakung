// Chart.js configurations dan manajemen grafik
const ChartConfig = {
    // Konfigurasi default untuk semua chart
    defaults: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                display: false,
                grid: {
                    display: false
                }
            },
            y: {
                display: false,
                grid: {
                    display: false
                }
            }
        },
        elements: {
            point: {
                radius: 0,
                hoverRadius: 4
            },
            line: {
                tension: 0.4,
                borderWidth: 2
            }
        }
    },

    // Warna untuk berbagai jenis chart
    colors: {
        rainfall: {
            primary: '#3b82f6',
            gradient: ['rgba(59, 130, 246, 0.8)', 'rgba(59, 130, 246, 0.1)']
        },
        tidal: {
            primary: '#06b6d4',
            gradient: ['rgba(6, 182, 212, 0.8)', 'rgba(6, 182, 212, 0.1)']
        },
        waterLevel: {
            critical: '#dc2626',
            high: '#f59e0b',
            normal: '#10b981',
            low: '#06b6d4'
        }
    }
};

// Manajemen chart cuaca
const WeatherCharts = {
    charts: {},

    // Inisialisasi semua chart curah hujan
    init: () => {
        RawaSebakungData.rainStations.forEach((station, index) => {
            if (station.status === 'online' && station.hourlyData) {
                WeatherCharts.createRainfallChart(`rainfall${index + 1}Chart`, station);
            }
        });
    },

    // Buat chart curah hujan individual
    createRainfallChart: (canvasId, stationData) => {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        // Buat gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, ChartConfig.colors.rainfall.gradient[0]);
        gradient.addColorStop(1, ChartConfig.colors.rainfall.gradient[1]);

        const chartData = {
            labels: Array.from({length: 24}, (_, i) => `${i}:00`),
            datasets: [{
                data: stationData.hourlyData,
                backgroundColor: gradient,
                borderColor: ChartConfig.colors.rainfall.primary,
                fill: true
            }]
        };

        const chartOptions = {
            ...ChartConfig.defaults,
            plugins: {
                ...ChartConfig.defaults.plugins,
                tooltip: {
                    callbacks: {
                        title: (context) => `Jam ${context[0].label}`,
                        label: (context) => `${context.parsed.y.toFixed(1)} mm`
                    }
                }
            },
            scales: {
                ...ChartConfig.defaults.scales,
                y: {
                    ...ChartConfig.defaults.scales.y,
                    beginAtZero: true,
                    max: Math.max(...stationData.hourlyData) * 1.2
                }
            }
        };

        WeatherCharts.charts[canvasId] = new Chart(ctx, {
            type: 'line',
            data: chartData,
            options: chartOptions
        });
    },

    // Update semua chart cuaca
    updateAllCharts: () => {
        RawaSebakungData.rainStations.forEach((station, index) => {
            if (station.status === 'online' && station.hourlyData) {
                const chartId = `rainfall${index + 1}Chart`;
                if (WeatherCharts.charts[chartId]) {
                    // Generate data baru dengan sedikit variasi
                    const newData = station.hourlyData.map(value => 
                        value > 0 ? Utils.generateRandomVariation(value, 0.1) : 0
                    );
                    
                    WeatherCharts.charts[chartId].data.datasets[0].data = newData;
                    WeatherCharts.charts[chartId].update('none');
                }
            }
        });
    },

    // Destroy chart tertentu
    destroy: (chartId) => {
        if (WeatherCharts.charts[chartId]) {
            WeatherCharts.charts[chartId].destroy();
            delete WeatherCharts.charts[chartId];
        }
    },

    // Destroy semua chart
    destroyAll: () => {
        Object.keys(WeatherCharts.charts).forEach(chartId => {
            WeatherCharts.destroy(chartId);
        });
    }
};

// Manajemen chart pasang surut
const TidalChart = {
    chart: null,

    // Inisialisasi chart pasang surut
    init: () => {
        const canvas = document.getElementById('tidalChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        // Buat gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, ChartConfig.colors.tidal.gradient[0]);
        gradient.addColorStop(1, ChartConfig.colors.tidal.gradient[1]);

        const chartData = {
            labels: Array.from({length: 24}, (_, i) => `${i}:00`),
            datasets: [{
                label: 'Tinggi Air (m)',
                data: RawaSebakungData.tidalData.hourlyData,
                backgroundColor: gradient,
                borderColor: ChartConfig.colors.tidal.primary,
                fill: true
            }]
        };

        const chartOptions = {
            ...ChartConfig.defaults,
            plugins: {
                ...ChartConfig.defaults.plugins,
                tooltip: {
                    callbacks: {
                        title: (context) => `Jam ${context[0].label}`,
                        label: (context) => `${context.parsed.y.toFixed(1)} m`
                    }
                }
            },
            scales: {
                ...ChartConfig.defaults.scales,
                x: {
                    ...ChartConfig.defaults.scales.x,
                    display: true,
                    ticks: {
                        maxTicksLimit: 8,
                        font: {
                            size: 10
                        }
                    }
                },
                y: {
                    ...ChartConfig.defaults.scales.y,
                    display: true,
                    min: 0,
                    max: 3.5,
                    ticks: {
                        stepSize: 0.5,
                        font: {
                            size: 10
                        },
                        callback: (value) => `${value}m`
                    }
                }
            }
        };

        TidalChart.chart = new Chart(ctx, {
            type: 'line',
            data: chartData,
            options: chartOptions
        });
    },

    // Update chart pasang surut
    updateChart: () => {
        if (TidalChart.chart) {
            // Generate data baru dengan variasi kecil
            const newData = RawaSebakungData.tidalData.hourlyData.map(value =>
                Utils.generateRandomVariation(value, 0.02)
            );
            
            TidalChart.chart.data.datasets[0].data = newData;
            TidalChart.chart.update('none');
        }
    },

    // Destroy chart
    destroy: () => {
        if (TidalChart.chart) {
            TidalChart.chart.destroy();
            TidalChart.chart = null;
        }
    }
};

// Manajemen chart mini untuk metrics
const MetricsCharts = {
    charts: {},

    // Inisialisasi chart metrics
    init: () => {
        // Chart bisa ditambahkan di sini jika diperlukan
        // Misalnya trend chart untuk setiap metric
    },

    // Buat sparkline chart
    createSparkline: (canvasId, data, color = '#3b82f6') => {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        const chartData = {
            labels: Array.from({length: data.length}, (_, i) => i),
            datasets: [{
                data: data,
                borderColor: color,
                backgroundColor: `${color}20`,
                fill: true,
                borderWidth: 1.5
            }]
        };

        const chartOptions = {
            ...ChartConfig.defaults,
            interaction: {
                intersect: false
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    enabled: false
                }
            }
        };

        MetricsCharts.charts[canvasId] = new Chart(ctx, {
            type: 'line',
            data: chartData,
            options: chartOptions
        });
    }
};

// Manajemen animasi chart
const ChartAnimations = {
    // Animate chart appearance
    animateChartIn: (chart, duration = 1000) => {
        if (!chart) return;

        const originalData = chart.data.datasets[0].data.slice();
        chart.data.datasets[0].data = new Array(originalData.length).fill(0);
        chart.update('none');

        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);

            chart.data.datasets[0].data = originalData.map(value => value * easeOut);
            chart.update('none');

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    },

    // Update chart dengan animasi
    updateWithAnimation: (chart, newData, duration = 500) => {
        if (!chart) return;

        const currentData = chart.data.datasets[0].data.slice();
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);

            chart.data.datasets[0].data = currentData.map((current, index) => {
                const target = newData[index];
                return current + (target - current) * easeOut;
            });

            chart.update('none');

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }
};

// Utility functions untuk chart
const ChartUtils = {
    // Resize all charts
    resizeAllCharts: () => {
        Object.values(WeatherCharts.charts).forEach(chart => {
            if (chart) chart.resize();
        });
        
        if (TidalChart.chart) {
            TidalChart.chart.resize();
        }

        Object.values(MetricsCharts.charts).forEach(chart => {
            if (chart) chart.resize();
        });
    },

    // Update chart theme (untuk dark mode jika diperlukan)
    updateChartTheme: (isDark = false) => {
        const textColor = isDark ? '#e2e8f0' : '#64748b';
        const gridColor = isDark ? '#374151' : '#e2e8f0';

        // Update semua chart dengan tema baru
        const allCharts = [
            ...Object.values(WeatherCharts.charts),
            TidalChart.chart,
            ...Object.values(MetricsCharts.charts)
        ].filter(Boolean);

        allCharts.forEach(chart => {
            if (chart.options.scales) {
                Object.keys(chart.options.scales).forEach(scaleId => {
                    const scale = chart.options.scales[scaleId];
                    if (scale.ticks) scale.ticks.color = textColor;
                    if (scale.grid) scale.grid.color = gridColor;
                });
            }
            chart.update('none');
        });
    }
};

// Event listeners untuk responsiveness
window.addEventListener('resize', Utils.debounce(() => {
    ChartUtils.resizeAllCharts();
}, 250));

// Inisialisasi saat DOM loaded
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        WeatherCharts.init();
        TidalChart.init();
        MetricsCharts.init();
    }, 100);
});

// Export ke global scope
window.WeatherCharts = WeatherCharts;
window.TidalChart = TidalChart;
window.MetricsCharts = MetricsCharts;
window.ChartAnimations = ChartAnimations;
window.ChartUtils = ChartUtils;

console.log('Charts module loaded successfully');