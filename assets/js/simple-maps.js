// SIMPLE MAPS - Basic Leaflet Implementation
console.log('🗺️ Loading Simple Maps...');

// Wait for DOM and Leaflet to be ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM ready, initializing simple maps...');
    
    // Wait a bit more to ensure everything is loaded
    setTimeout(() => {
        initializeMaps();
    }, 1000);
});

function initializeMaps() {
    console.log('🚀 Initializing simple maps...');
    
    try {
        // Initialize Irrigation Map
        initIrrigationMap();
        
        // Initialize NDVI Map  
        initNDVIMap();
        
        // Initialize Network Map
        initNetworkMap();
        
        console.log('✅ All maps initialized successfully');
        
    } catch (error) {
        console.error('❌ Error initializing maps:', error);
    }
}

function initIrrigationMap() {
    console.log('🌾 Initializing Irrigation Map...');
    
    const mapElement = document.getElementById('irrigation-map');
    if (!mapElement) {
        console.error('❌ irrigation-map element not found');
        return;
    }
    
    // Clear any existing content
    mapElement.innerHTML = '';
    
    // Create map with very basic settings
    const map = L.map('irrigation-map').setView([-2.5, 111.0], 12);
    
    // Add simple tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    console.log('✅ Irrigation map created');
    
    // Store map reference
    window.irrigationMap = map;
}

function initNDVIMap() {
    console.log('🛰️ Initializing NDVI Map...');
    
    const mapElement = document.getElementById('ndvi-map');
    if (!mapElement) {
        console.error('❌ ndvi-map element not found');
        return;
    }
    
    // Clear any existing content
    mapElement.innerHTML = '';
    
    // Create map with very basic settings
    const map = L.map('ndvi-map').setView([-2.5, 111.0], 12);
    
    // Add simple tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    console.log('✅ NDVI map created');
    
    // Store map reference
    window.ndviMap = map;
}

function initNetworkMap() {
    console.log('🌐 Initializing Network Map...');
    
    const mapElement = document.getElementById('network-map');
    if (!mapElement) {
        console.error('❌ network-map element not found');
        return;
    }
    
    // Clear any existing content
    mapElement.innerHTML = '';
    
    // Create map with very basic settings
    const map = L.map('network-map').setView([-2.5, 111.0], 12);
    
    // Add simple tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    console.log('✅ Network map created');
    
    // Store map reference
    window.networkMap = map;
}

// Tab switching function
function switchMapTab(tabName) {
    console.log(`🔄 Switching to ${tabName} tab`);
    
    // Hide all map containers
    const containers = ['irrigation-map', 'ndvi-map', 'network-map'];
    containers.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.style.display = 'none';
        }
    });
    
    // Show selected map
    const selectedMap = document.getElementById(tabName + '-map');
    if (selectedMap) {
        selectedMap.style.display = 'block';
        
        // Invalidate size after showing
        setTimeout(() => {
            const mapRef = window[tabName + 'Map'];
            if (mapRef) {
                mapRef.invalidateSize();
            }
        }, 100);
    }
    
    // Update tab buttons
    const tabs = document.querySelectorAll('.map-tab');
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    const activeTab = document.querySelector(`[onclick="switchMapTab('${tabName}')"]`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
}

// Make function globally available
window.switchMapTab = switchMapTab;

console.log('📋 Simple Maps script loaded');