// Debug version - Main JavaScript untuk dashboard Rawa Sebakung
console.log('=== DASHBOARD DEBUG MODE ===');
console.log('Loading main.js...');

// Check if required dependencies are available
console.log('Checking dependencies:');
console.log('- Chart.js available:', typeof Chart !== 'undefined');
console.log('- Leaflet available:', typeof L !== 'undefined');
console.log('- RawaSebakungData available:', typeof RawaSebakungData !== 'undefined');

// Simple test to ensure the dashboard section exists
document.addEventListener('DOMContentLoaded', () => {
    console.log('=== DOM CONTENT LOADED ===');
    
    // Check for dashboard section
    const dashboardSection = document.getElementById('dashboard-section');
    console.log('Dashboard section found:', !!dashboardSection);
    
    if (dashboardSection) {
        console.log('Dashboard section display style:', window.getComputedStyle(dashboardSection).display);
        
        // Force it to be visible
        dashboardSection.style.display = 'block !important';
        dashboardSection.style.visibility = 'visible';
        dashboardSection.style.opacity = '1';
        
        console.log('Forced dashboard section to be visible');
    }
    
    // Check for main content elements
    const metricCards = document.querySelectorAll('.metric-card');
    console.log('Found metric cards:', metricCards.length);
    
    const weatherStations = document.querySelectorAll('.station-card');
    console.log('Found weather stations:', weatherStations.length);
    
    const waterGates = document.querySelectorAll('.gate-card');
    console.log('Found water gates:', waterGates.length);
    
    // Check for map container
    const mapContainer = document.getElementById('map');
    console.log('Map container found:', !!mapContainer);
    
    // Simple test - add a visible indicator
    const debugIndicator = document.createElement('div');
    debugIndicator.innerHTML = `
        <div style="
            position: fixed; 
            top: 10px; 
            left: 10px; 
            background: #4CAF50; 
            color: white; 
            padding: 10px; 
            border-radius: 5px; 
            z-index: 9999; 
            font-family: Arial; 
            font-size: 12px;
        ">
            ✓ JavaScript Loaded Successfully<br>
            Dashboard Section: ${!!dashboardSection ? 'Found' : 'Missing'}<br>
            Metric Cards: ${metricCards.length}<br>
            Weather Stations: ${weatherStations.length}
        </div>
    `;
    document.body.appendChild(debugIndicator);
    
    console.log('=== DEBUG INDICATOR ADDED ===');
});

console.log('Debug main.js loaded successfully');