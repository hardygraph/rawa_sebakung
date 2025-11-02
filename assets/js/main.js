// Main utility extensions (Utils already declared in data.js)
// Add debounce function if not exists
Utils.debounce = Utils.debounce || function(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Add generateRandomVariation function
Utils.generateRandomVariation = Utils.generateRandomVariation || function(baseValue, variationPercent) {
    const variation = baseValue * variationPercent * (Math.random() - 0.5) * 2;
    return Math.max(0, baseValue + variation);
};

// Add animateNumber function
Utils.animateNumber = Utils.animateNumber || function(element, start, end, duration) {
    const startTime = performance.now();
    const change = end - start;

    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = start + (change * easeOutQuart);
        
        if (element.dataset.format === 'decimal') {
            element.textContent = current.toFixed(1);
        } else {
            element.textContent = Math.round(current);
        }
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
};

// Main JavaScript untuk dashboard Rawa Sebakung
class RawaSebakungDashboard {
    constructor() {
        this.isInitialized = false;
        this.updateInterval = null;
        this.refreshRate = 30000; // 30 detik
        
        this.init();
    }

    // Inisialisasi aplikasi
    init() {
        if (this.isInitialized) return;

        this.setupEventListeners();
        this.initializeModules();
        this.startAutoUpdate();
        this.setupResponsiveHandlers();
        
        this.isInitialized = true;
        console.log('Rawa Sebakung Dashboard initialized successfully');
    }

    // Setup event listeners
    setupEventListeners() {
        // Navigation
        this.setupNavigation();
        
        // Refresh buttons
        this.setupRefreshButtons();
        
        // Layer controls
        this.setupLayerControls();
        
        // Window events
        if (window.Utils && typeof Utils.debounce === 'function') {
            window.addEventListener('resize', Utils.debounce(() => {
                this.handleResize();
            }, 250));
        } else {
            window.addEventListener('resize', () => {
                this.handleResize();
            });
        }

        // Visibility change (pause updates when not visible)
        document.addEventListener('visibilitychange', () => {
            this.handleVisibilityChange();
        });
    }

    // Setup navigation
    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const navLink = item.querySelector('.nav-link');
                const href = navLink.getAttribute('href');
                
                // Check if it's a hash link (single page navigation) or external file
                if (href.startsWith('#')) {
                    // Single page navigation - prevent default and handle internally
                    e.preventDefault();
                    
                    // Remove active class from all items
                    navItems.forEach(nav => nav.classList.remove('active'));
                    
                    // Add active class to clicked item
                    item.classList.add('active');
                    
                    // Handle navigation action
                    this.handleNavigation(href);
                } else {
                    // External file navigation - allow normal link behavior
                    // Don't prevent default, let the browser navigate normally
                    console.log(`Navigating to: ${href}`);
                }
            });
        });
    }

    // Handle navigation
    handleNavigation(section) {
        // Hide all content sections first
        this.hideAllSections();
        
        switch(section) {
            case '#dashboard':
                this.showDashboard();
                break;
            case '#infrastructure':
                this.showInfrastructure();
                break;
            case '#agriculture':
                this.showAgriculture();
                break;
            case '#calendar':
                this.showCalendar();
                break;
            case '#reports':
                this.showReports();
                break;
        }
    }

    // Hide all content sections
    hideAllSections() {
        const sections = [
            'dashboard-section',
            'infrastructure-section',
            'agriculture-section',
            'calendar-section',
            'reports-section'
        ];
        
        sections.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            if (section) {
                section.style.display = 'none';
            }
        });
    }

    // Show dashboard view
    showDashboard() {
        console.log('Showing dashboard view');
        const section = document.getElementById('dashboard-section');
        if (section) {
            section.style.display = 'block';
            
            // Initialize dashboard components if not already done
            this.initializeDashboardComponents();
        }
        
        // Refresh semua data
        this.refreshAllData();
    }

    // Show infrastructure view
    showInfrastructure() {
        console.log('Showing infrastructure view');
        const section = document.getElementById('infrastructure-section');
        if (section) {
            section.style.display = 'block';
        } else {
            this.createInfrastructureSection();
        }
    }

    // Show agriculture view
    showAgriculture() {
        console.log('Showing agriculture view');
        const section = document.getElementById('agriculture-section');
        if (section) {
            section.style.display = 'block';
        } else {
            this.createAgricultureSection();
        }
    }

    // Show calendar view
    showCalendar() {
        console.log('Showing calendar view');
        const section = document.getElementById('calendar-section');
        if (section) {
            section.style.display = 'block';
        } else {
            this.createCalendarSection();
        }
    }

    // Show reports view
    showReports() {
        console.log('Showing reports view');
        const section = document.getElementById('reports-section');
        if (section) {
            section.style.display = 'block';
        } else {
            this.createReportsSection();
        }
    }

    // Setup refresh buttons
    setupRefreshButtons() {
        // Refresh buttons sudah di-setup di EventHandlers
        // Tambahan setup bisa ditambahkan di sini
    }

    // Setup layer controls
    setupLayerControls() {
        const layerButtons = document.querySelectorAll('.btn-toggle[data-layer]');
        
        layerButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const layer = e.target.dataset.layer;
                
                // Remove active from all buttons
                layerButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active to clicked button
                e.target.classList.add('active');
                
                console.log(`Layer switched to: ${layer}`);
            });
        });
    }

    // Inisialisasi semua modul
    initializeModules() {
        // Ensure dashboard is visible
        const dashboardSection = document.getElementById('dashboard-section');
        if (dashboardSection) {
            dashboardSection.style.display = 'block';
            console.log('Dashboard section made visible');
        }
        
        // Initialize dashboard components with delay to ensure all scripts are loaded
        setTimeout(() => {
            this.initializeDashboardComponents();
        }, 500);
        
        console.log('All modules initialization started');
    }

    // Initialize dashboard components
    initializeDashboardComponents() {
        console.log('Initializing dashboard components...');
        
        // Initialize charts if available
        try {
            if (window.WeatherCharts && typeof window.WeatherCharts.initializeAll === 'function') {
                window.WeatherCharts.initializeAll();
                console.log('Weather charts initialized');
            }
        } catch (error) {
            console.warn('Weather charts initialization failed:', error);
        }
        
        try {
            if (window.TidalChart && typeof window.TidalChart.initialize === 'function') {
                window.TidalChart.initialize();
                console.log('Tidal chart initialized');
            }
        } catch (error) {
            console.warn('Tidal chart initialization failed:', error);
        }
        
        try {
            if (window.MapManager && typeof window.MapManager.init === 'function') {
                window.MapManager.init();
                console.log('Map manager initialized');
            }
        } catch (error) {
            console.warn('Map manager initialization failed:', error);
        }
        
        console.log('Dashboard components initialization completed');
    }

    // Start auto update
    startAutoUpdate() {
        this.updateInterval = setInterval(() => {
            if (!document.hidden) {
                this.autoRefreshData();
            }
        }, this.refreshRate);
    }

    // Stop auto update
    stopAutoUpdate() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
    }

    // Auto refresh data
    autoRefreshData() {
        console.log('Auto refreshing data...');
        
        // Simulasi perubahan data kecil
        this.simulateDataChanges();
        
        // Update UI elements
        this.updateMetrics();
        this.updateAlerts();
        
        // Update charts jika tersedia
        if (window.WeatherCharts && window.WeatherCharts.updateAllCharts) {
            window.WeatherCharts.updateAllCharts();
        }
        
        if (window.TidalChart && window.TidalChart.updateChart) {
            window.TidalChart.updateChart();
        }
        
        // Update map data
        if (window.MapManager && window.MapManager.updateMapData) {
            window.MapManager.updateMapData();
        }
    }

    // Simulasi perubahan data kecil
    simulateDataChanges() {
        // Only proceed if data is available
        if (!window.RawaSebakungData) return;
        
        // Update rainfall data
        if (window.RawaSebakungData.rainStations) {
            window.RawaSebakungData.rainStations.forEach(station => {
                if (station.status === 'online' && station.rainfall !== null) {
                    station.rainfall = Utils.generateRandomVariation(station.rainfall, 0.05);
                }
            });
        }

        // Update water gates data
        if (window.RawaSebakungData.waterGates) {
            window.RawaSebakungData.waterGates.forEach(gate => {
                if (gate.status === 'open') {
                    gate.inflow = Utils.generateRandomVariation(gate.inflow, 0.03);
                    gate.outflow = Utils.generateRandomVariation(gate.outflow, 0.03);
                    
                    // Slight variation in water level
                    gate.waterLevel = Utils.generateRandomVariation(gate.waterLevel, 0.01);
                }
            });
        }

        // Update tidal data
        if (window.RawaSebakungData.tidalData && window.RawaSebakungData.tidalData.current) {
            window.RawaSebakungData.tidalData.current.height = Utils.generateRandomVariation(
                window.RawaSebakungData.tidalData.current.height, 
                0.02
            );
        }

        // Update metrics
        if (window.RawaSebakungData.keyMetrics) {
            Object.keys(window.RawaSebakungData.keyMetrics).forEach(key => {
                const metric = window.RawaSebakungData.keyMetrics[key];
                metric.value = Utils.generateRandomVariation(metric.value, 0.01);
            });
        }
    }

    // Update metrics display
    updateMetrics() {
        // Only proceed if data is available
        if (!window.RawaSebakungData) return;
        
        // Update key metrics values
        if (window.RawaSebakungData.keyMetrics) {
            const metricsData = window.RawaSebakungData.keyMetrics;
            
            Object.keys(metricsData).forEach((key, index) => {
                const metric = metricsData[key];
                const valueElement = document.querySelector(`.metric-card:nth-child(${index + 1}) .metric-value`);
                
                if (valueElement && metric && typeof metric.value === 'number') {
                    const currentValue = parseFloat(valueElement.textContent);
                    const newValue = metric.value;
                    
                    if (Math.abs(currentValue - newValue) > 0.01) {
                        Utils.animateNumber(valueElement, currentValue, newValue, 500);
                    }
                }
            });
        }

        // Update station rainfall values
        if (window.RawaSebakungData.rainStations) {
            window.RawaSebakungData.rainStations.forEach((station, index) => {
                const valueElement = document.querySelector(`.station-card:nth-child(${index + 1}) .rainfall-value`);
                if (valueElement && station.rainfall !== null) {
                    const newText = `${station.rainfall.toFixed(1)} <span>mm</span>`;
                    valueElement.innerHTML = newText;
                }
            });
        }

        // Update gate water levels
        if (window.RawaSebakungData.waterGates) {
            window.RawaSebakungData.waterGates.forEach((gate, index) => {
                const levelElement = document.querySelector(`.gate-card:nth-child(${index + 1}) .level-value`);
                if (levelElement) {
                    levelElement.textContent = `${Math.round(gate.waterLevel)} cm`;
                }
            });
        }

        // Update current tidal height
        const tidalCurrentElement = document.querySelector('.current-tide .tide-value');
        if (tidalCurrentElement && window.RawaSebakungData.tidalData && window.RawaSebakungData.tidalData.current) {
            const newValue = window.RawaSebakungData.tidalData.current.height;
            tidalCurrentElement.textContent = `${newValue.toFixed(1)} m`;
        }
    }

    // Update alerts (simulation of new alerts)
    updateAlerts() {
        // Randomly update alert times to simulate real-time changes
        const timeUpdates = ['Baru saja', '1 menit lalu', '2 menit lalu', '5 menit lalu'];
        
        // Update some rain warning times
        const rainAlertTimes = document.querySelectorAll('.alert-list .alert-time');
        rainAlertTimes.forEach((timeEl, index) => {
            if (Math.random() < 0.1) { // 10% chance of update
                timeEl.textContent = timeUpdates[Math.floor(Math.random() * timeUpdates.length)];
            }
        });
    }

    // Manual refresh all data
    refreshAllData() {
        console.log('Manual refresh all data');
        
        // Trigger all refresh functions safely
        try {
            if (window.refreshWeatherData && typeof window.refreshWeatherData === 'function') {
                window.refreshWeatherData();
            }
        } catch (error) {
            console.warn('Weather data refresh failed:', error);
        }
        
        try {
            if (window.refreshWaterData && typeof window.refreshWaterData === 'function') {
                window.refreshWaterData();
            }
        } catch (error) {
            console.warn('Water data refresh failed:', error);
        }
        
        try {
            if (window.refreshTidalData && typeof window.refreshTidalData === 'function') {
                window.refreshTidalData();
            }
        } catch (error) {
            console.warn('Tidal data refresh failed:', error);
        }
        
        // Update displays
        this.updateMetrics();
        this.updateAlerts();
        
        // Show feedback
        this.showRefreshFeedback();
    }

    // Show refresh feedback
    showRefreshFeedback() {
        // Create temporary notification
        const notification = document.createElement('div');
        notification.className = 'refresh-notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>Data berhasil diperbarui</span>
        `;
        
        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: '#10b981',
            color: 'white',
            padding: '12px 20px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            zIndex: '9999',
            fontSize: '14px',
            fontWeight: '500',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease'
        });
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Handle window resize
    handleResize() {
        // Trigger chart resize if available
        if (window.ChartUtils && window.ChartUtils.resizeAllCharts) {
            window.ChartUtils.resizeAllCharts();
        }
        
        // Update map size if available
        if (window.MapManager && window.MapManager.map) {
            window.MapManager.map.invalidateSize();
        }
    }

    // Handle visibility change
    handleVisibilityChange() {
        if (document.hidden) {
            console.log('Dashboard hidden, pausing updates');
        } else {
            console.log('Dashboard visible, resuming updates');
            // Immediately refresh when coming back
            this.autoRefreshData();
        }
    }

    // Setup responsive handlers
    setupResponsiveHandlers() {
        // Handle mobile menu toggle if needed
        this.setupMobileMenu();
        
        // Handle responsive chart sizing
        this.setupResponsiveCharts();
    }

    // Setup mobile menu
    setupMobileMenu() {
        // TODO: Implement mobile menu if needed
        console.log('Mobile menu setup placeholder');
    }

    // Setup responsive charts
    setupResponsiveCharts() {
        // Additional responsive chart setup
        console.log('Responsive charts setup placeholder');
    }

    // Create infrastructure section
    createInfrastructureSection() {
        const mainContent = document.querySelector('.main-content .container');
        if (!mainContent) return;

        const section = document.createElement('div');
        section.id = 'infrastructure-section';
        section.className = 'content-section';
        section.innerHTML = InfrastructurePageContent.getHTML();
        
        mainContent.appendChild(section);
        
        // Initialize infrastructure functionality
        this.initializeInfrastructure();
    }

    // Create agriculture section
    createAgricultureSection() {
        const mainContent = document.querySelector('.main-content .container');
        if (!mainContent) return;

        const section = document.createElement('div');
        section.id = 'agriculture-section';
        section.className = 'content-section';
        section.innerHTML = AgriculturePageContent.getHTML();
        
        mainContent.appendChild(section);
        
        // Initialize agriculture functionality
        this.initializeAgriculture();
    }

    // Create calendar section
    createCalendarSection() {
        const mainContent = document.querySelector('.main-content .container');
        if (!mainContent) return;

        const section = document.createElement('div');
        section.id = 'calendar-section';
        section.className = 'content-section';
        section.innerHTML = CalendarPageContent.getHTML();
        
        mainContent.appendChild(section);
        
        // Initialize calendar functionality
        this.initializeCalendar();
    }

    // Create reports section
    createReportsSection() {
        const mainContent = document.querySelector('.main-content .container');
        if (!mainContent) return;

        const section = document.createElement('div');
        section.id = 'reports-section';
        section.className = 'content-section';
        section.innerHTML = ReportsPageContent.getHTML();
        
        mainContent.appendChild(section);
        
        // Initialize reports functionality
        this.initializeReports();
    }

    // Initialize infrastructure functionality
    initializeInfrastructure() {
        console.log('Initializing infrastructure page...');
        if (window.InfrastructureManager) {
            window.InfrastructureManager.init();
        }
    }

    // Initialize agriculture functionality
    initializeAgriculture() {
        console.log('Initializing agriculture page...');
        if (window.AgricultureManager) {
            window.AgricultureManager.init();
        }
    }

    // Initialize calendar functionality
    initializeCalendar() {
        console.log('Initializing calendar page...');
        if (window.CalendarManager) {
            window.CalendarManager.init();
        }
    }

    // Initialize reports functionality
    initializeReports() {
        console.log('Initializing reports page...');
        if (window.ReportsManager) {
            window.ReportsManager.init();
        }
    }

    // Destroy dashboard
    destroy() {
        this.stopAutoUpdate();
        
        // Cleanup event listeners
        window.removeEventListener('resize', this.handleResize);
        document.removeEventListener('visibilitychange', this.handleVisibilityChange);
        
        // Destroy charts
        if (window.WeatherCharts) window.WeatherCharts.destroyAll();
        if (window.TidalChart) window.TidalChart.destroy();
        
        // Destroy map
        if (window.MapManager) window.MapManager.destroy();
        
        this.isInitialized = false;
        console.log('Dashboard destroyed');
    }
}

// Performance monitoring
const PerformanceMonitor = {
    metrics: {
        loadTime: 0,
        renderTime: 0,
        updateTime: 0
    },

    // Start performance monitoring
    start: () => {
        PerformanceMonitor.startTime = performance.now();
    },

    // Mark load complete
    markLoadComplete: () => {
        PerformanceMonitor.metrics.loadTime = performance.now() - PerformanceMonitor.startTime;
        console.log(`Dashboard load time: ${PerformanceMonitor.metrics.loadTime.toFixed(2)}ms`);
    },

    // Mark render complete
    markRenderComplete: () => {
        PerformanceMonitor.metrics.renderTime = performance.now() - PerformanceMonitor.startTime;
        console.log(`Dashboard render time: ${PerformanceMonitor.metrics.renderTime.toFixed(2)}ms`);
    },

    // Get metrics
    getMetrics: () => {
        return { ...PerformanceMonitor.metrics };
    }
};

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Initializing Dashboard');
    PerformanceMonitor.start();
    
    // Ensure the dashboard section is visible
    const dashboardSection = document.getElementById('dashboard-section');
    if (dashboardSection) {
        dashboardSection.style.display = 'block';
        dashboardSection.style.visibility = 'visible';
        dashboardSection.style.opacity = '1';
        console.log('Dashboard section made visible');
    } else {
        console.warn('Dashboard section not found');
    }
    
    // Initialize dashboard
    try {
        window.dashboard = new RawaSebakungDashboard();
        console.log('Dashboard initialized successfully');
    } catch (error) {
        console.error('Error initializing dashboard:', error);
    }
    
    // Mark render complete after a short delay to ensure everything is rendered
    setTimeout(() => {
        PerformanceMonitor.markRenderComplete();
        console.log('Dashboard render complete');
    }, 100);
});// Load complete
window.addEventListener('load', () => {
    PerformanceMonitor.markLoadComplete();
});

// Global refresh functions
window.refreshWeatherData = () => {
    console.log('Refreshing weather data...');
    // This will be implemented by charts.js if available
    if (window.WeatherCharts && typeof window.WeatherCharts.updateAllCharts === 'function') {
        window.WeatherCharts.updateAllCharts();
    }
};

window.refreshWaterData = () => {
    console.log('Refreshing water data...');
    // Simulate data refresh
    if (window.dashboard) {
        window.dashboard.simulateDataChanges();
        window.dashboard.updateMetrics();
    }
};

window.refreshTidalData = () => {
    console.log('Refreshing tidal data...');
    // This will be implemented by charts.js if available
    if (window.TidalChart && typeof window.TidalChart.updateChart === 'function') {
        window.TidalChart.updateChart();
    }
};

// Export untuk akses global
window.RawaSebakungDashboard = RawaSebakungDashboard;
window.PerformanceMonitor = PerformanceMonitor;
window.Utils = Utils;

// Error handling
window.addEventListener('error', (e) => {
    console.error('Dashboard error:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
});

console.log('Main dashboard module loaded successfully');