// Multi-Map System untuk Dashboard Rawa Sebakung - Fixed Version
// Mengelola 3 peta terpisah: Irigasi, NDVI, dan Jaringan

const MultiMapManager = {
    maps: {
        irrigation: null,
        ndvi: null,
        network: null
    },
    
    activeTab: 'irrigation',
    
    // Koordinat center untuk area Rawa Sebakung
    center: [-1.5400, 116.4450],
    defaultZoom: 12,
    
    // Inisialisasi sistem multi-peta
    init: async () => {
        console.log('🗺️ Initializing Multi-Map System...');
        
        // Setup tab switching
        MultiMapManager.setupTabs();
        
        // Initialize all maps
        await MultiMapManager.initIrrigationMap();
        await MultiMapManager.initNDVIMap();
        await MultiMapManager.initNetworkMap();
        
        // Show default tab
        MultiMapManager.showTab('irrigation');
        
        console.log('✅ Multi-Map System initialized successfully');
    },
    
    // Setup tab switching functionality
    setupTabs: () => {
        const tabButtons = document.querySelectorAll('.map-tab');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const tabName = e.target.closest('.map-tab').dataset.tab;
                if (tabName && tabName !== MultiMapManager.activeTab) {
                    MultiMapManager.showTab(tabName);
                }
            });
        });
    },
    
    // Show specific tab and its map
    showTab: (tabName) => {
        console.log(`🔄 Switching to ${tabName} map...`);
        
        // Hide all tab contents
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        // Remove active class from all tabs
        document.querySelectorAll('.map-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        // Show target tab content
        const targetContent = document.getElementById(`${tabName}-tab`);
        const targetTab = document.querySelector(`[data-tab="${tabName}"]`);
        
        if (targetContent && targetTab) {
            targetContent.classList.add('active');
            targetTab.classList.add('active');
            MultiMapManager.activeTab = tabName;
            
            // Resize map after tab switch
            setTimeout(() => {
                const map = MultiMapManager.maps[tabName];
                if (map) {
                    map.invalidateSize();
                    console.log(`✅ ${tabName} map activated and resized`);
                }
            }, 100);
        }
    },
    
    // Initialize Irrigation Map
    initIrrigationMap: async () => {
        console.log('🌊 Initializing Irrigation Map...');
        
        try {
            const irrigationMap = L.map('irrigation-map', {
                center: MultiMapManager.center,
                zoom: MultiMapManager.defaultZoom,
                zoomControl: true
            });
            
            // Add default base layer
            const defaultBaseLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(irrigationMap);
            
            MultiMapManager.maps.irrigation = irrigationMap;
            
            // Load Rawa Sebakung boundary
            await MultiMapManager.loadRawaSebakungBoundary(irrigationMap);
            
            // Add comprehensive layer control toolkit
            MultiMapManager.addLayerControlToolkit(irrigationMap, 'irrigation');
            
            // Load irrigation data
            MultiMapManager.loadIrrigationData(irrigationMap);
            
        } catch (error) {
            console.error('❌ Error initializing irrigation map:', error);
            // Try to clear the container and retry
            const container = document.getElementById('irrigation-map');
            if (container) {
                container.innerHTML = '';
                console.log('🔄 Cleared irrigation map container for retry');
            }
        }
    },
    
    // Initialize NDVI Map
    initNDVIMap: async () => {
        console.log('🍃 Initializing NDVI Map...');
        
        const ndviMap = L.map('ndvi-map', {
            center: MultiMapManager.center,
            zoom: MultiMapManager.defaultZoom,
            zoomControl: true
        });
        
        // Add default base layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(ndviMap);
        
        MultiMapManager.maps.ndvi = ndviMap;
        
        // Load Rawa Sebakung boundary
        await MultiMapManager.loadRawaSebakungBoundary(ndviMap);
        
        // Add comprehensive layer control toolkit
        MultiMapManager.addLayerControlToolkit(ndviMap, 'ndvi');
        
        // Load NDVI data
        MultiMapManager.loadNDVIData(ndviMap);
    },
    
    // Initialize Network Map  
    initNetworkMap: async () => {
        console.log('📡 Initializing Network Map...');
        
        const networkMap = L.map('network-map', {
            center: MultiMapManager.center,
            zoom: MultiMapManager.defaultZoom,
            zoomControl: true
        });
        
        // Add default base layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(networkMap);
        
        MultiMapManager.maps.network = networkMap;
        
        // Load Rawa Sebakung boundary
        await MultiMapManager.loadRawaSebakungBoundary(networkMap);
        
        // Add comprehensive layer control toolkit
        MultiMapManager.addLayerControlToolkit(networkMap, 'network');
        
        // Load network data
        MultiMapManager.loadNetworkData(networkMap);
    },
    

    
    // Load Rawa Sebakung boundary
    loadRawaSebakungBoundary: async (map) => {
        try {
            console.log('🗺️ Loading Rawa Sebakung boundary...');
            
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
            
            console.log('✅ Rawa Sebakung boundary loaded successfully');
            
        } catch (error) {
            console.error('❌ Error loading Rawa Sebakung boundary:', error);
        }
    },

    // Add comprehensive layer control toolkit
    addLayerControlToolkit: (map, mapType) => {
        console.log(`🎛️ Adding layer control toolkit for ${mapType} map...`);
        
        // Define base layers
        const baseLayers = {
            "🗺️ OpenStreetMap": L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 19
            }),
            "🛰️ Esri Satellite": L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
                attribution: '© Esri, Maxar, Earthstar Geographics',
                maxZoom: 18
            }),
            "🏔️ Terrain": L.tileLayer('https://stamen-tiles-{s}.a.ssl.fastly.net/terrain/{z}/{x}/{y}{r}.png', {
                attribution: 'Map tiles by Stamen Design, CC BY 3.0 — Map data © OpenStreetMap contributors',
                subdomains: 'abcd',
                maxZoom: 18
            }),
            "🌐 CartoDB Light": L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
                attribution: '© OpenStreetMap contributors © CARTO',
                subdomains: 'abcd',
                maxZoom: 19
            })
        };
        
        // Initialize overlay layers object
        const overlayLayers = {};
        
        // Add boundary layer if exists
        if (map.boundaryLayer) {
            overlayLayers["🚩 Batas Rawa Sebakung"] = map.boundaryLayer;
        }
        
        // Add map-specific overlay layers
        if (mapType === 'irrigation') {
            // Store references to irrigation layers for control
            if (!map.layerGroups) map.layerGroups = {};
            
            // Pos Curah Hujan layer group
            map.layerGroups.rainfallStations = L.layerGroup();
            overlayLayers["🌧️ Pos Curah Hujan"] = map.layerGroups.rainfallStations;
            
            // Pos Duga Air layer group  
            map.layerGroups.waterLevelStations = L.layerGroup();
            overlayLayers["🌊 Pos Duga Air"] = map.layerGroups.waterLevelStations;
            
            // Jaringan Irigasi layer group
            map.layerGroups.irrigationNetwork = L.layerGroup();
            overlayLayers["🚿 Jaringan Irigasi"] = map.layerGroups.irrigationNetwork;
            
            // Rainfall IDW overlay
            map.layerGroups.rainfallIDW = L.layerGroup();
            overlayLayers["☔ IDW Curah Hujan"] = map.layerGroups.rainfallIDW;
            
        } else if (mapType === 'ndvi') {
            // NDVI specific layers
            if (!map.layerGroups) map.layerGroups = {};
            
            map.layerGroups.ndviPolygons = L.layerGroup();
            overlayLayers["🌱 Area NDVI"] = map.layerGroups.ndviPolygons;
            
            map.layerGroups.vegetationHealth = L.layerGroup();
            overlayLayers["🌿 Kesehatan Vegetasi"] = map.layerGroups.vegetationHealth;
            
        } else if (mapType === 'network') {
            // Network specific layers
            if (!map.layerGroups) map.layerGroups = {};
            
            map.layerGroups.sensors = L.layerGroup();
            overlayLayers["📡 Sensor Network"] = map.layerGroups.sensors;
            
            map.layerGroups.connectivity = L.layerGroup();
            overlayLayers["🔗 Konektivitas"] = map.layerGroups.connectivity;
        }
        
        // Create the layer control
        const layerControl = L.control.layers(baseLayers, overlayLayers, {
            position: 'bottomright',
            collapsed: true
        }).addTo(map);
        
        // Add custom styling to layer control
        const layerControlDiv = layerControl.getContainer();
        layerControlDiv.style.background = 'rgba(255, 255, 255, 0.95)';
        layerControlDiv.style.backdropFilter = 'blur(10px)';
        layerControlDiv.style.borderRadius = '12px';
        layerControlDiv.style.border = '1px solid rgba(0, 0, 0, 0.1)';
        layerControlDiv.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.12)';
        layerControlDiv.style.padding = '12px';
        layerControlDiv.style.fontFamily = "'Inter', sans-serif";
        layerControlDiv.style.fontSize = '13px';
        layerControlDiv.style.minWidth = '250px';
        layerControlDiv.style.maxHeight = '400px';
        layerControlDiv.style.overflowY = 'auto';
        
        // Style the labels and checkboxes
        const labels = layerControlDiv.querySelectorAll('label');
        labels.forEach(label => {
            label.style.padding = '6px 8px';
            label.style.margin = '2px 0';
            label.style.borderRadius = '6px';
            label.style.transition = 'background-color 0.2s ease';
            label.style.cursor = 'pointer';
            label.style.display = 'flex';
            label.style.alignItems = 'center';
            label.style.gap = '8px';
            
            label.addEventListener('mouseenter', () => {
                label.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
            });
            
            label.addEventListener('mouseleave', () => {
                label.style.backgroundColor = 'transparent';
            });
        });
        
        // Add header styling
        const baseMapSection = layerControlDiv.querySelector('.leaflet-control-layers-base');
        if (baseMapSection) {
            const baseHeader = document.createElement('div');
            baseHeader.innerHTML = '<strong style="color: #1e293b; font-size: 14px;">🗺️ Base Maps</strong>';
            baseHeader.style.marginBottom = '8px';
            baseHeader.style.paddingBottom = '6px';
            baseHeader.style.borderBottom = '1px solid rgba(0, 0, 0, 0.1)';
            baseMapSection.parentNode.insertBefore(baseHeader, baseMapSection);
        }
        
        const overlaySection = layerControlDiv.querySelector('.leaflet-control-layers-overlays');
        if (overlaySection) {
            const overlayHeader = document.createElement('div');
            overlayHeader.innerHTML = '<strong style="color: #1e293b; font-size: 14px;">📊 Data Layers</strong>';
            overlayHeader.style.marginTop = '12px';
            overlayHeader.style.marginBottom = '8px';
            overlayHeader.style.paddingBottom = '6px';
            overlayHeader.style.borderBottom = '1px solid rgba(0, 0, 0, 0.1)';
            overlaySection.parentNode.insertBefore(overlayHeader, overlaySection);
        }
        
        // Add toggle all functionality
        const toggleAllContainer = document.createElement('div');
        toggleAllContainer.style.marginTop = '12px';
        toggleAllContainer.style.paddingTop = '8px';
        toggleAllContainer.style.borderTop = '1px solid rgba(0, 0, 0, 0.1)';
        toggleAllContainer.innerHTML = `
            <div style="display: flex; gap: 6px;">
                <button id="show-all-${mapType}" style="
                    flex: 1; padding: 6px 12px; background: #3b82f6; color: white; 
                    border: none; border-radius: 6px; font-size: 11px; cursor: pointer;
                    transition: background-color 0.2s ease;">Show All</button>
                <button id="hide-all-${mapType}" style="
                    flex: 1; padding: 6px 12px; background: #64748b; color: white; 
                    border: none; border-radius: 6px; font-size: 11px; cursor: pointer;
                    transition: background-color 0.2s ease;">Hide All</button>
            </div>
        `;
        
        // Add toggle functionality
        const showAllBtn = toggleAllContainer.querySelector(`#show-all-${mapType}`);
        const hideAllBtn = toggleAllContainer.querySelector(`#hide-all-${mapType}`);
        
        showAllBtn.addEventListener('click', () => {
            Object.values(overlayLayers).forEach(layer => {
                if (!map.hasLayer(layer)) {
                    map.addLayer(layer);
                }
            });
        });
        
        hideAllBtn.addEventListener('click', () => {
            Object.values(overlayLayers).forEach(layer => {
                if (map.hasLayer(layer)) {
                    map.removeLayer(layer);
                }
            });
        });
        
        // Add hover effects
        showAllBtn.addEventListener('mouseenter', () => showAllBtn.style.backgroundColor = '#2563eb');
        showAllBtn.addEventListener('mouseleave', () => showAllBtn.style.backgroundColor = '#3b82f6');
        hideAllBtn.addEventListener('mouseenter', () => hideAllBtn.style.backgroundColor = '#475569');
        hideAllBtn.addEventListener('mouseleave', () => hideAllBtn.style.backgroundColor = '#64748b');
        
        layerControlDiv.appendChild(toggleAllContainer);
        
        // Add hide/show toggle button at the bottom of layer control
        const hideToggleContainer = document.createElement('div');
        hideToggleContainer.style.marginTop = '8px';
        hideToggleContainer.style.paddingTop = '8px';
        hideToggleContainer.style.borderTop = '1px solid rgba(0, 0, 0, 0.1)';
        hideToggleContainer.innerHTML = `
            <button id="hide-layer-control-${mapType}" style="
                width: 100%; 
                padding: 8px 12px; 
                background: #dc2626; 
                color: white; 
                border: none; 
                border-radius: 6px; 
                font-size: 11px; 
                font-weight: 500;
                cursor: pointer;
                transition: all 0.2s ease;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 6px;">
                <span id="hide-icon-${mapType}">👁️‍🗨️</span>
                <span>Hide Layer Control</span>
            </button>
        `;
        
        // Add hide functionality
        const hideBtn = hideToggleContainer.querySelector(`#hide-layer-control-${mapType}`);
        const hideIcon = hideToggleContainer.querySelector(`#hide-icon-${mapType}`);
        
        hideBtn.addEventListener('click', () => {
            layerControlDiv.style.display = 'none';
            
            // Create show button that appears when layer control is hidden
            const showButton = L.control({ position: 'bottomright' });
            showButton.onAdd = function() {
                const button = L.DomUtil.create('div', 'show-layer-button');
                button.innerHTML = `
                    <button id="show-layer-control-${mapType}" style="
                        background: rgba(220, 38, 38, 0.95); 
                        backdrop-filter: blur(10px);
                        border: 1px solid rgba(220, 38, 38, 0.3);
                        border-radius: 8px;
                        padding: 8px 12px;
                        cursor: pointer;
                        font-size: 12px;
                        font-family: 'Inter', sans-serif;
                        font-weight: 500;
                        color: white;
                        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                        display: flex;
                        align-items: center;
                        gap: 6px;
                        transition: all 0.2s ease;">
                        <span>👁️</span>
                        <span>Show Layers</span>
                    </button>
                `;
                
                // Add click event to show layer control again
                const showBtn = button.querySelector(`#show-layer-control-${mapType}`);
                showBtn.addEventListener('click', () => {
                    layerControlDiv.style.display = 'block';
                    map.removeControl(showButton);
                });
                
                // Add hover effects
                showBtn.addEventListener('mouseenter', () => {
                    showBtn.style.background = 'rgba(185, 28, 28, 0.95)';
                    showBtn.style.transform = 'scale(1.05)';
                });
                
                showBtn.addEventListener('mouseleave', () => {
                    showBtn.style.background = 'rgba(220, 38, 38, 0.95)';
                    showBtn.style.transform = 'scale(1)';
                });
                
                return button;
            };
            
            showButton.addTo(map);
        });
        
        // Add hover effects
        hideBtn.addEventListener('mouseenter', () => {
            hideBtn.style.background = '#b91c1c';
            hideBtn.style.transform = 'translateY(-1px)';
        });
        
        hideBtn.addEventListener('mouseleave', () => {
            hideBtn.style.background = '#dc2626';
            hideBtn.style.transform = 'translateY(0)';
        });
        
        layerControlDiv.appendChild(hideToggleContainer);
        
        // Add default active layers to map (enabled by default)
        if (mapType === 'irrigation') {
            // Add layer groups to map (they will be populated later)
            map.addLayer(map.layerGroups.rainfallStations);
            map.addLayer(map.layerGroups.waterLevelStations);
            map.addLayer(map.layerGroups.irrigationNetwork);
            // Don't add IDW by default as it might be resource intensive
        } else if (mapType === 'ndvi') {
            map.addLayer(map.layerGroups.ndviPolygons);
            // Don't add vegetation health by default
        } else if (mapType === 'network') {
            map.addLayer(map.layerGroups.sensors);
            // Don't add connectivity by default
        }
        

        
        // Add global UI toggle button (hide/show all UI elements)
        const globalUIToggle = L.control({ position: 'topleft' });
        globalUIToggle.onAdd = function() {
            const button = L.DomUtil.create('div', 'global-ui-toggle');
            button.innerHTML = `
                <button id="global-ui-toggle-${mapType}" style="
                    background: rgba(255, 255, 255, 0.95); 
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(0, 0, 0, 0.1);
                    border-radius: 8px;
                    padding: 10px;
                    cursor: pointer;
                    font-size: 16px;
                    color: #374151;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                    transition: all 0.2s ease;
                    width: 44px;
                    height: 44px;
                    display: flex;
                    align-items: center;
                    justify-content: center;">
                    <span id="global-ui-icon-${mapType}">🧹</span>
                </button>
            `;
            
            // Add click event to toggle all UI elements
            const globalToggleBtn = button.querySelector(`#global-ui-toggle-${mapType}`);
            const globalIcon = button.querySelector(`#global-ui-icon-${mapType}`);
            let allUIVisible = true;
            
            globalToggleBtn.addEventListener('click', () => {
                const legendContainer = document.querySelector('#rainfall-legend-container');
                
                if (allUIVisible) {
                    // Hide all UI elements
                    if (legendContainer) legendContainer.style.display = 'none';
                    layerControlDiv.style.display = 'none';
                    globalIcon.textContent = '👁️';
                    globalToggleBtn.title = 'Show all UI elements';
                    allUIVisible = false;
                } else {
                    // Show all UI elements
                    if (legendContainer) legendContainer.style.display = 'block';
                    layerControlDiv.style.display = 'block';
                    globalIcon.textContent = '🧹';
                    globalToggleBtn.title = 'Hide all UI elements for clean map view';
                    allUIVisible = true;
                }
            });
            
            // Add hover effects
            globalToggleBtn.addEventListener('mouseenter', () => {
                globalToggleBtn.style.background = 'rgba(16, 185, 129, 0.1)';
                globalToggleBtn.style.borderColor = 'rgba(16, 185, 129, 0.3)';
                globalToggleBtn.style.transform = 'scale(1.05)';
            });
            
            globalToggleBtn.addEventListener('mouseleave', () => {
                globalToggleBtn.style.background = 'rgba(255, 255, 255, 0.95)';
                globalToggleBtn.style.borderColor = 'rgba(0, 0, 0, 0.1)';
                globalToggleBtn.style.transform = 'scale(1)';
            });
            
            // Set initial title
            globalToggleBtn.title = 'Hide all UI elements for clean map view';
            
            return button;
        };
        
        globalUIToggle.addTo(map);
        
        // Store layer control reference
        map.layerControl = layerControl;
        map.globalUIToggle = globalUIToggle;
        map.baseLayers = baseLayers;
        map.overlayLayers = overlayLayers;
        
        console.log(`✅ Layer control toolkit added for ${mapType} map`);
    },

    // Load Python-generated overlay index
    loadOverlayIndex: async () => {
        try {
            const response = await fetch('./assets/images/rainfall/overlay_index.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const overlayIndex = await response.json();
            MultiMapManager.overlayIndex = overlayIndex;
            console.log('📊 Loaded Python-generated rainfall overlay index');
            return overlayIndex;
        } catch (error) {
            console.error('❌ Failed to load overlay index:', error);
            return null;
        }
    },
    
    // Load Python-generated rainfall data
    loadPythonRainfallData: async () => {
        try {
            const response = await fetch('./assets/images/rainfall/rainfall_data.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const rainfallData = await response.json();
            MultiMapManager.rainfallData = rainfallData;
            console.log('🌧️ Loaded Python-generated rainfall data');
            return rainfallData;
        } catch (error) {
            console.error('❌ Failed to load rainfall data:', error);
            return null;
        }
    },
    
    // Create PNG rainfall overlay layer
    createRainfallOverlay: (offset) => {
        console.log(`🔍 Creating overlay for offset: ${offset}`);
        
        if (!MultiMapManager.overlayIndex) {
            console.warn('❌ Overlay index not loaded, available keys:', Object.keys(MultiMapManager));
            return null;
        }
        
        console.log('📊 Overlay index loaded, files:', MultiMapManager.overlayIndex.generated_files.length);
        
        // Find the corresponding overlay file
        const overlayFile = MultiMapManager.overlayIndex.generated_files.find(
            file => file.offset === offset
        );
        
        if (!overlayFile) {
            console.warn(`❌ No overlay file found for offset: ${offset}`);
            console.log('Available offsets:', MultiMapManager.overlayIndex.generated_files.map(f => f.offset));
            return null;
        }
        
        console.log(`📁 Found overlay file: ${overlayFile.filename}`);
        
        // Get geographic bounds from Python-generated index
        const bounds = MultiMapManager.overlayIndex.bounds;
        const imageBounds = [
            [bounds.south, bounds.west],  // Southwest corner
            [bounds.north, bounds.east]   // Northeast corner
        ];
        
        // Create image overlay
        const imageUrl = `./assets/images/rainfall/${overlayFile.filename}`;
        console.log(`🖼️ Loading image: ${imageUrl}`);
        
        const overlay = L.imageOverlay(imageUrl, imageBounds, {
            opacity: 0.75,
            interactive: false,
            pane: 'overlayPane'
        });
        
        // Add load event listeners for debugging
        overlay.on('load', () => {
            console.log(`✅ Successfully loaded overlay: ${overlayFile.filename}`);
        });
        
        overlay.on('error', (e) => {
            console.error(`❌ Failed to load overlay: ${overlayFile.filename}`, e);
        });
        
        console.log(`🌧️ Created PNG overlay for ${overlayFile.date} (offset: ${offset})`);
        return overlay;
    },
    
    // Get color based on rainfall intensity (matching new legend colors)
    getRainfallColor: (rainfall) => {
        if (rainfall === 0) return '#E8F4FD';      // Light blue-grey for 0 mm/hari
        if (rainfall < 5) return '#E8F4FD';        // Light blue-grey for 0-5 mm/hari  
        if (rainfall < 20) return '#6BCF7F';       // Green for 5-20 mm/hari
        if (rainfall < 50) return '#FFD93D';       // Yellow for 20-50 mm/hari
        if (rainfall < 100) return '#FF9500';      // Orange for 50-100 mm/hari
        return '#FF6B6B';                          // Red for >100 mm/hari
    },

    // Load irrigation management data
    loadIrrigationData: (map) => {
        console.log('🌊 Loading irrigation data...');
        
        // Initialize rainfall overlay system and load Python-generated data
        MultiMapManager.loadOverlayIndex();
        MultiMapManager.loadPythonRainfallData();
        
        // Load semua area data untuk irigasi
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
        
        areaLayers.forEach((layerName, index) => {
            const data = window[`json_${layerName}`];
            if (data && data.features && Array.isArray(data.features)) {
                try {
                    // Water management colors
                    const waterColors = [
                        '#dbeafe', '#bfdbfe', '#93c5fd', '#60a5fa', '#3b82f6',
                        '#2563eb', '#1d4ed8', '#1e40af', '#1e3a8a', '#1e293b'
                    ];
                    
                    const waterLevel = (index % 5) / 4; // 0-1 range
                    const waterColor = waterColors[Math.floor(waterLevel * 9)];
                    
                    L.geoJson(data, {
                        // Handle Point geometries with custom marker
                        pointToLayer: (feature, latlng) => {
                            const marker = L.circleMarker(latlng, {
                                radius: 6,
                                fillColor: '#dc2626', // Red color
                                color: '#000000',     // Black border
                                weight: 2,
                                opacity: 1,
                                fillOpacity: 0.8
                            });
                            
                            // Add detailed popup for Point features
                            if (window.createPointPopup) {
                                marker.bindPopup(window.createPointPopup(feature));
                            }
                            
                            return marker;
                        },
                        style: (feature) => {
                            // Only apply style to non-Point geometries
                            if (feature.geometry.type === 'Point') return {};
                            
                            return {
                                fillColor: waterColor,
                                weight: 2,
                                opacity: 0.8,
                                color: '#1e40af',
                                fillOpacity: 0.6,
                                dashArray: waterLevel < 0.3 ? '5,5' : null
                            };
                        },
                        onEachFeature: (feature, layer) => {
                            const props = feature.properties;
                            const areaName = layerName.replace(/_\d+$/, '').replace(/([A-Z])/g, ' $1').trim();
                            const waterStatus = waterLevel > 0.7 ? 'Optimal' : waterLevel > 0.4 ? 'Moderate' : 'Low';
                            const irrigationStatus = ['Active', 'Scheduled', 'Maintenance'][index % 3];
                            const coverage = `${(waterLevel * 100).toFixed(0)}%`;
                            const lastIrrigation = Math.floor(Math.random() * 7) + 1;
                            
                            layer.bindPopup(`
                                <div style="font-family: 'Inter', sans-serif;">
                                    <h4 style="margin: 0 0 8px 0; color: #1e293b;">${areaName}</h4>
                                    <div style="font-size: 12px;">
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Water Level:</span>
                                            <span style="font-weight: 500; color: ${waterLevel > 0.7 ? '#16a34a' : waterLevel > 0.4 ? '#f59e0b' : '#dc2626'};">${waterStatus}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Coverage:</span>
                                            <span style="font-weight: 500;">${coverage}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Status:</span>
                                            <span style="font-weight: 500; color: ${irrigationStatus === 'Active' ? '#16a34a' : irrigationStatus === 'Scheduled' ? '#3b82f6' : '#f59e0b'};">${irrigationStatus}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between;">
                                            <span style="color: #64748b;">Last Irrigation:</span>
                                            <span style="font-weight: 500;">${lastIrrigation} hari lalu</span>
                                        </div>
                                    </div>
                                </div>
                            `);
                        }
                    }).addTo(map.layerGroups?.irrigationNetwork || map);
                    
                    console.log(`✅ Irrigation: Loaded ${layerName} with water level ${(waterLevel * 100).toFixed(0)}% (${data.features.length} features)`);
                } catch (error) {
                    console.warn(`⚠️ Irrigation: Error loading ${layerName}:`, error);
                }
            } else {
                console.warn(`⚠️ Irrigation: No data found for ${layerName}`);
            }
        });
        
        // Add channel data for irrigation context
        const channelLayers = ['Saluran_12', 'Saluran_13', 'Saluran_14', 'Saluran_15', 'Saluran_16',
                              'Saluran_17', 'Saluran_18', 'Saluran_19', 'Saluran_20', 'Saluran_21',
                              'Saluran_22', 'SaluranPrimer_23'];
        
        channelLayers.forEach(layerName => {
            const data = window[`json_${layerName}`];
            if (data && data.features && Array.isArray(data.features)) {
                const isPrimary = layerName.includes('Primer');
                
                L.geoJson(data, {
                    // Handle Point geometries with custom marker  
                    pointToLayer: (feature, latlng) => {
                        const marker = L.circleMarker(latlng, {
                            radius: 6,
                            fillColor: '#dc2626', // Red color
                            color: '#000000',     // Black border
                            weight: 2,
                            opacity: 1,
                            fillOpacity: 0.8
                        });
                        
                        // Add detailed popup for Point features
                        if (window.createPointPopup) {
                            marker.bindPopup(window.createPointPopup(feature));
                        }
                        
                        return marker;
                    },
                    style: (feature) => {
                        // Only apply style to non-Point geometries
                        if (feature.geometry.type === 'Point') return {};
                        
                        return {
                            color: isPrimary ? '#dc2626' : '#2563eb',
                            weight: isPrimary ? 4 : 2,
                            opacity: 0.8
                        };
                    }
                }).addTo(map.layerGroups?.irrigationNetwork || map);
            }
        });
        
        // Add Pos Curah Hujan (Rain Gauge Stations) - 6 stations di area Sebakung dengan koordinat aktual
        const posCurahHujan = [
            // Utara - Area Gunung Intan/Sri Raharja  
            { id: 'PCH-01', name: 'Pos Curah Hujan Gunung Intan', lat: -1.51419, lng: 116.41218, area: 'Gunung Intan', direction: 'Utara' },
            
            // Selatan - Area Maruat/Petiku
            { id: 'PCH-02', name: 'Pos Curah Hujan Maruat', lat: -1.52216, lng: 116.49939, area: 'Maruat', direction: 'Selatan' },
            
            // Timur - Area Dewi Sri/Ihsan Mandiri
            { id: 'PCH-03', name: 'Pos Curah Hujan Dewi Sri', lat: -1.60405, lng: 116.39077, area: 'Dewi Sri', direction: 'Timur' },
            
            // Barat - Area Sebakung Jaya/Kampung
            { id: 'PCH-04', name: 'Pos Curah Hujan Sebakung Jaya', lat: -1.5629, lng: 116.44518, area: 'Sebakung Jaya', direction: 'Barat' },
            
            // Barat Laut - Area Gunung Makmur/Mulia
            { id: 'PCH-05', name: 'Pos Curah Hujan Gunung Makmur', lat: -1.59715, lng: 116.49146, area: 'Gunung Makmur', direction: 'Barat Laut' },
            
            // Tengah - Area Inti Rawa Long Kali
            { id: 'PCH-06', name: 'Pos Curah Hujan Long Kali', lat: -1.52608, lng: 116.32558, area: 'Long Kali', direction: 'Tengah' }
        ];
        
        // Add Pos Duga Air (Water Level Stations) - 8 pos di sungai-sungai area Sebakung dengan koordinat aktual
        const posDugaAir = [
            // Muara Telake - Area Utama
            { id: 'PDA-01', name: 'Pos Duga Air Muara Telake', lat: -1.62799, lng: 116.49067, channel: 'Muara Sungai Telake', type: 'muara_sungai' },
            
            // Sungai Sebakung - Aliran Utama Irigasi
            { id: 'PDA-02', name: 'Pos Duga Air Sebakung Hulu', lat: -1.57122, lng: 116.35167, channel: 'Sungai Sebakung Hulu', type: 'sungai_primer' },
            { id: 'PDA-03', name: 'Pos Duga Air Sebakung Tengah', lat: -1.58048, lng: 116.47345, channel: 'Sungai Sebakung Tengah', type: 'sungai_primer' },
            
            // Sumber Sari - Area Outlet 
            { id: 'PDA-04', name: 'Pos Duga Air Sumber Sari', lat: -1.57929, lng: 116.40116, channel: 'Sungai Sumber Sari', type: 'sungai_sekunder' },
            { id: 'PDA-05', name: 'Pos Duga Air Sungai Telake', lat: -1.55814, lng: 116.41995, channel: 'Sungai Telake', type: 'sungai_sekunder' },
            
            // Anak Sungai dan Saluran Penghubung
            { id: 'PDA-06', name: 'Pos Duga Air Anak Sebakung Barat', lat: -1.55375, lng: 116.45935, channel: 'Anak Sungai Sebakung Barat', type: 'anak_sungai' },
            { id: 'PDA-07', name: 'Pos Duga Air Saluran Babulu', lat: -1.5417, lng: 116.44519, channel: 'Saluran Penghubung Babulu', type: 'saluran_penghubung' },
            
            // Titik Kontrol Irigasi Strategis
            { id: 'PDA-08', name: 'Pos Duga Air Intake Sebakung', lat: -1.60291, lng: 116.43716, channel: 'Intake Utama Sebakung', type: 'intake_utama' }
        ];
        
        // Plot Pos Curah Hujan
        posCurahHujan.forEach(pos => {
            // Generate mock rainfall data
            const rainfall24h = (Math.random() * 50).toFixed(1);
            const rainfallIntensity = rainfall24h > 20 ? 'Tinggi' : rainfall24h > 10 ? 'Sedang' : 'Rendah';
            const lastRainfall = Math.floor(Math.random() * 12) + 1;
            const status = Math.random() > 0.1 ? 'Aktif' : 'Maintenance';
            
            const rainfallIcon = L.divIcon({
                html: `<div style="background: #3b82f6; width: 16px; height: 16px; border-radius: 50%; 
                       border: 2px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                       display: flex; align-items: center; justify-content: center;
                       font-size: 8px; color: white; font-weight: bold;">💧</div>`,
                iconSize: [16, 16],
                iconAnchor: [8, 8],
                className: 'rainfall-station-icon'
            });
            
            const rainfallMarker = L.marker([pos.lat, pos.lng], { icon: rainfallIcon }).addTo(map.layerGroups?.rainfallStations || map);
            rainfallMarker.bindPopup(`
                <div style="font-family: 'Inter', sans-serif; min-width: 260px;">
                    <div style="display: flex; align-items: center; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 2px solid #3b82f6;">
                        <span style="font-size: 18px; margin-right: 8px;">💧</span>
                        <div>
                            <h4 style="margin: 0; color: #1e293b; font-weight: 600;">${pos.name}</h4>
                            <span style="font-size: 11px; color: #3b82f6; font-weight: 500; text-transform: uppercase;">POS CURAH HUJAN</span>
                        </div>
                    </div>
                    
                    <div style="font-size: 12px; line-height: 1.4;">
                        <div style="background: #eff6ff; padding: 8px; border-radius: 4px; margin-bottom: 8px;">
                            <div style="font-weight: 600; color: #1e293b; margin-bottom: 6px; font-size: 11px;">DATA CURAH HUJAN:</div>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px;">
                                <div style="background: white; padding: 4px; border-radius: 3px; text-align: center;">
                                    <div style="font-size: 9px; color: #64748b; margin-bottom: 1px;">24 JAM</div>
                                    <div style="font-weight: 600; color: #3b82f6; font-size: 14px;">${rainfall24h} mm</div>
                                </div>
                                <div style="background: white; padding: 4px; border-radius: 3px; text-align: center;">
                                    <div style="font-size: 9px; color: #64748b; margin-bottom: 1px;">INTENSITAS</div>
                                    <div style="font-weight: 600; font-size: 11px; 
                                         color: ${rainfallIntensity === 'Tinggi' ? '#dc2626' : rainfallIntensity === 'Sedang' ? '#f59e0b' : '#16a34a'};">
                                         ${rainfallIntensity}
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div style="margin-bottom: 8px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                                <span style="color: #64748b; font-weight: 500;">ID Station:</span>
                                <span style="font-weight: 600; font-family: monospace;">${pos.id}</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                                <span style="color: #64748b; font-weight: 500;">Area Cakupan:</span>
                                <span style="font-weight: 500;">${pos.area}</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                                <span style="color: #64748b; font-weight: 500;">Hujan Terakhir:</span>
                                <span style="font-weight: 500;">${lastRainfall} jam lalu</span>
                            </div>
                            <div style="display: flex; justify-content: space-between;">
                                <span style="color: #64748b; font-weight: 500;">Status:</span>
                                <span style="font-weight: 600; color: ${status === 'Aktif' ? '#16a34a' : '#f59e0b'};">${status}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `);
            
            console.log(`🌧️ Added rainfall station: ${pos.id} at ${pos.area}`);
        });
        
        // Plot Pos Duga Air 
        posDugaAir.forEach(pos => {
            // Generate mock water level data
            const waterLevel = (Math.random() * 3 + 0.5).toFixed(2);
            const alertLevel = waterLevel > 2.5 ? 'Siaga' : waterLevel > 1.5 ? 'Waspada' : 'Normal';
            const flow = (Math.random() * 25 + 5).toFixed(2);
            const trend = Math.random() > 0.5 ? 'Naik' : Math.random() > 0.5 ? 'Turun' : 'Stabil';
            const status = Math.random() > 0.05 ? 'Aktif' : 'Maintenance';
            
            // Different colors for different types - 8 pos duga air
            const colors = {
                sungai_utama: '#1e40af',        // Dark blue for Mahakam
                sungai_primer: '#3b82f6',       // Blue for Sebakung
                sungai_sekunder: '#60a5fa',     // Light blue for Telake
                muara_sungai: '#0891b2',        // Cyan for river mouth
                anak_sungai: '#93c5fd',         // Light blue for tributaries
                saluran_penghubung: '#06b6d4',  // Cyan for connecting canals
                intake_utama: '#16a34a'         // Green for main intake
            };
            
            const waterLevelIcon = L.divIcon({
                html: `<div style="background: ${colors[pos.type]}; width: 14px; height: 14px; border-radius: 50%;
                       border: 2px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                       display: flex; align-items: center; justify-content: center;
                       font-size: 7px; color: white; font-weight: bold;">🌊</div>`,
                iconSize: [14, 14],
                iconAnchor: [7, 7],
                className: 'water-level-station-icon'
            });
            
            const waterLevelMarker = L.marker([pos.lat, pos.lng], { icon: waterLevelIcon }).addTo(map.layerGroups?.waterLevelStations || map);
            waterLevelMarker.bindPopup(`
                <div style="font-family: 'Inter', sans-serif; min-width: 260px;">
                    <div style="display: flex; align-items: center; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 2px solid ${colors[pos.type]};">
                        <span style="font-size: 18px; margin-right: 8px;">🌊</span>
                        <div>
                            <h4 style="margin: 0; color: #1e293b; font-weight: 600;">${pos.name}</h4>
                            <span style="font-size: 11px; color: ${colors[pos.type]}; font-weight: 500; text-transform: uppercase;">POS DUGA AIR</span>
                        </div>
                    </div>
                    
                    <div style="font-size: 12px; line-height: 1.4;">
                        <div style="background: #f0f9ff; padding: 8px; border-radius: 4px; margin-bottom: 8px;">
                            <div style="font-weight: 600; color: #1e293b; margin-bottom: 6px; font-size: 11px;">DATA HIDROLOGI:</div>
                            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 4px;">
                                <div style="background: white; padding: 4px; border-radius: 3px; text-align: center;">
                                    <div style="font-size: 8px; color: #64748b; margin-bottom: 1px;">TINGGI AIR</div>
                                    <div style="font-weight: 600; color: #0284c7; font-size: 12px;">${waterLevel} m</div>
                                </div>
                                <div style="background: white; padding: 4px; border-radius: 3px; text-align: center;">
                                    <div style="font-size: 8px; color: #64748b; margin-bottom: 1px;">DEBIT</div>
                                    <div style="font-weight: 600; color: #059669; font-size: 11px;">${flow} m³/s</div>
                                </div>
                                <div style="background: white; padding: 4px; border-radius: 3px; text-align: center;">
                                    <div style="font-size: 8px; color: #64748b; margin-bottom: 1px;">TREND</div>
                                    <div style="font-weight: 600; font-size: 10px; 
                                         color: ${trend === 'Naik' ? '#dc2626' : trend === 'Turun' ? '#16a34a' : '#6b7280'};">
                                         ${trend}
                                    </div>
                                </div>
                            </div>
                            <div style="margin-top: 6px; text-align: center;">
                                <span style="font-size: 10px; color: #64748b;">Status Alert: </span>
                                <span style="font-weight: 600; padding: 2px 6px; border-radius: 3px; font-size: 9px;
                                       background: ${alertLevel === 'Siaga' ? '#fecaca; color: #dc2626' : 
                                                   alertLevel === 'Waspada' ? '#fef3c7; color: #d97706' : '#dcfce7; color: #16a34a'};">
                                    ${alertLevel.toUpperCase()}
                                </span>
                            </div>
                        </div>
                        
                        <div style="margin-bottom: 8px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                                <span style="color: #64748b; font-weight: 500;">ID Station:</span>
                                <span style="font-weight: 600; font-family: monospace;">${pos.id}</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                                <span style="color: #64748b; font-weight: 500;">Lokasi:</span>
                                <span style="font-weight: 500;">${pos.channel}</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                                <span style="color: #64748b; font-weight: 500;">Tipe:</span>
                                <span style="font-weight: 500; text-transform: capitalize;">${pos.type}</span>
                            </div>
                            <div style="display: flex; justify-content: space-between;">
                                <span style="color: #64748b; font-weight: 500;">Status:</span>
                                <span style="font-weight: 600; color: ${status === 'Aktif' ? '#16a34a' : '#f59e0b'};">${status}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `);
            
            console.log(`💧 Added water level station: ${pos.id} at ${pos.channel}`);
        });
        
        // Add floating navigation for 10-day rainfall data
        MultiMapManager.addFloatingRainfallNav(map);
        
        console.log('🌊 Irrigation map loaded with water management data, rainfall stations, and water level monitoring');
    },
    
    // Add floating navigation for 10-day rainfall data
    addFloatingRainfallNav: (map) => {
        // Remove existing nav if present
        const existingNav = document.getElementById('rainfall-nav');
        if (existingNav) {
            existingNav.remove();
        }
        
        // Create minimal floating navigation container
        const navContainer = document.createElement('div');
        navContainer.id = 'rainfall-nav';
        navContainer.innerHTML = `
            <div style="position: absolute; top: 80px; left: 50%; transform: translateX(-50%); z-index: 500; 
                        background: rgba(255,255,255,0.95); backdrop-filter: blur(12px);
                        border-radius: 25px; padding: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);
                        border: 1px solid rgba(255,255,255,0.3);">
                
                <!-- Navigation Buttons - 11 Days: 5 Historical + Today + 5 Forecast -->
                <div style="display: flex; gap: 4px; flex-wrap: nowrap;">
                    ${Array.from({length: 11}, (_, i) => {
                        const dayOffset = i - 5; // -5 to +5, with 0 being today
                        const date = new Date();
                        date.setDate(date.getDate() + dayOffset);
                        
                        const isToday = dayOffset === 0;
                        const isHistorical = dayOffset < 0;
                        const isForecast = dayOffset > 0;
                        
                        let buttonStyle = {};
                        
                        if (isToday) {
                            // Today - Blue gradient
                            buttonStyle = {
                                background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                                color: 'white',
                                border: 'transparent',
                                shadow: '0 2px 8px rgba(59,130,246,0.3)'
                            };
                        } else if (isHistorical) {
                            // Historical - Gray gradient
                            buttonStyle = {
                                background: 'linear-gradient(135deg, #6b7280, #4b5563)',
                                color: 'white',
                                border: 'transparent',
                                shadow: '0 2px 8px rgba(107,114,128,0.2)'
                            };
                        } else {
                            // Forecast - Green gradient
                            buttonStyle = {
                                background: 'linear-gradient(135deg, #10b981, #059669)',
                                color: 'white',
                                border: 'transparent',
                                shadow: '0 2px 8px rgba(16,185,129,0.2)'
                            };
                        }
                        
                        return `
                            <button class="rainfall-day-btn" data-day="${i + 1}" data-offset="${dayOffset}"
                                    style="background: ${buttonStyle.background}; 
                                           color: ${buttonStyle.color}; 
                                           border: 1px solid ${buttonStyle.border};
                                           border-radius: 12px; padding: 4px; font-size: 10px; 
                                           font-weight: 600; cursor: pointer; 
                                           transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
                                           display: flex; align-items: center; justify-content: center;
                                           min-width: 28px; height: 28px; 
                                           flex-shrink: 0; backdrop-filter: blur(6px);
                                           box-shadow: ${buttonStyle.shadow};
                                           position: relative; overflow: hidden;
                                           opacity: ${isToday ? '1' : '0.9'};">
                                <div style="font-size: 11px; font-weight: 600; line-height: 1;">
                                    ${date.getDate()}
                                </div>
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
        
        // Add to map container
        const mapContainer = map.getContainer().parentNode;
        mapContainer.appendChild(navContainer);
        
        // Prevent navigation from interfering with page navigation
        navContainer.addEventListener('click', (e) => {
            // Only stop propagation for navigation button clicks
            if (e.target.classList.contains('rainfall-day-btn')) {
                e.stopPropagation();
            }
        });
        
        // Add event listeners for day buttons
        const dayButtons = navContainer.querySelectorAll('.rainfall-day-btn');
        dayButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const day = parseInt(e.currentTarget.dataset.day);
                MultiMapManager.updateRainfallData(day, dayButtons);
            });
            
            // Enhanced hover effects based on day type
            button.addEventListener('mouseenter', () => {
                if (!button.classList.contains('active')) {
                    const offset = parseInt(button.dataset.offset);
                    
                    if (offset === 0) {
                        // Today - Enhanced blue
                        button.style.transform = 'scale(1.1)';
                        button.style.boxShadow = '0 4px 16px rgba(59,130,246,0.4)';
                    } else if (offset < 0) {
                        // Historical - Enhanced gray
                        button.style.transform = 'scale(1.05)';
                        button.style.boxShadow = '0 3px 12px rgba(107,114,128,0.3)';
                        button.style.opacity = '1';
                    } else {
                        // Forecast - Enhanced green
                        button.style.transform = 'scale(1.05)';
                        button.style.boxShadow = '0 3px 12px rgba(16,185,129,0.3)';
                        button.style.opacity = '1';
                    }
                }
            });
            
            button.addEventListener('mouseleave', () => {
                if (!button.classList.contains('active')) {
                    const offset = parseInt(button.dataset.offset);
                    
                    button.style.transform = 'scale(1)';
                    button.style.opacity = offset === 0 ? '1' : '0.9';
                    
                    if (offset === 0) {
                        button.style.boxShadow = '0 2px 8px rgba(59,130,246,0.3)';
                    } else if (offset < 0) {
                        button.style.boxShadow = '0 2px 8px rgba(107,114,128,0.2)';
                    } else {
                        button.style.boxShadow = '0 2px 8px rgba(16,185,129,0.2)';
                    }
                }
            });
        });
        
        // Initialize with today's data (day 6 = offset 0) after data loads
        setTimeout(() => {
            MultiMapManager.updateRainfallData(6, dayButtons);
        }, 1000); // Give time for async data loading
        
        // Add rainfall intensity legend
        MultiMapManager.addRainfallLegend(map);
        
        console.log('📅 Added floating rainfall navigation with 11-day data (5 historical + today + 5 forecast)');
    },
    
    // Add rainfall intensity legend with minimize/hide functionality
    addRainfallLegend: (map) => {
        const legend = L.control({ position: 'bottomleft' });
        
        legend.onAdd = function() {
            const div = L.DomUtil.create('div', 'rainfall-legend');
            div.innerHTML = `
                <div id="rainfall-legend-container" style="background: rgba(255,255,255,0.95); 
                           backdrop-filter: blur(10px); 
                           padding: 12px; 
                           border-radius: 8px; 
                           border: 1px solid rgba(226,232,240,0.5);
                           box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                           font-family: 'Inter', sans-serif;
                           font-size: 12px;
                           min-width: auto;
                           transition: all 0.3s ease;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                        <div style="font-weight: 600; color: #1f2937;">
                            🌧️ Curah Hujan (mm/hari)
                        </div>
                        <button id="toggle-legend-btn" style="
                            background: transparent;
                            border: none;
                            cursor: pointer;
                            padding: 2px 4px;
                            border-radius: 4px;
                            font-size: 14px;
                            transition: all 0.2s ease;">🌧️</button>
                    </div>
                    <div id="legend-content" style="display: none; flex-direction: column; gap: 4px; transition: all 0.3s ease;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <div style="width: 14px; height: 14px; background: #FF6B6B; border-radius: 2px; border: 1px solid rgba(0,0,0,0.1);"></div>
                            <span style="color: #374151;">> 100 mm/hari</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <div style="width: 14px; height: 14px; background: #FF9500; border-radius: 2px; border: 1px solid rgba(0,0,0,0.1);"></div>
                            <span style="color: #374151;">50 - 100 mm/hari</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <div style="width: 14px; height: 14px; background: #FFD93D; border-radius: 2px; border: 1px solid rgba(0,0,0,0.1);"></div>
                            <span style="color: #374151;">20 - 50 mm/hari</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <div style="width: 14px; height: 14px; background: #6BCF7F; border-radius: 2px; border: 1px solid rgba(0,0,0,0.1);"></div>
                            <span style="color: #374151;">5 - 20 mm/hari</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <div style="width: 14px; height: 14px; background: #E8F4FD; border-radius: 2px; border: 1px solid rgba(0,0,0,0.2);"></div>
                            <span style="color: #374151;">0 mm/hari</span>
                        </div>
                    </div>
                </div>
            `;
            
            // Add toggle functionality after DOM is ready
            setTimeout(() => {
                const toggleBtn = div.querySelector('#toggle-legend-btn');
                const legendContent = div.querySelector('#legend-content');
                const legendContainer = div.querySelector('#rainfall-legend-container');
                let isMinimized = true;
                
                if (toggleBtn && legendContent && legendContainer) {
                    // Set initial title for minimized state
                    toggleBtn.title = 'Show legend';
                    
                    toggleBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        
                        if (isMinimized) {
                            // Expand legend
                            legendContent.style.display = 'flex';
                            toggleBtn.textContent = '📐';
                            toggleBtn.title = 'Minimize legend';
                            legendContainer.style.minWidth = '160px';
                            isMinimized = false;
                        } else {
                            // Minimize legend
                            legendContent.style.display = 'none';
                            toggleBtn.textContent = '🌧️';
                            toggleBtn.title = 'Show legend';
                            legendContainer.style.minWidth = 'auto';
                            isMinimized = true;
                        }
                    });
                    
                    // Add hover effects
                    toggleBtn.addEventListener('mouseenter', () => {
                        toggleBtn.style.background = 'rgba(59, 130, 246, 0.1)';
                    });
                    
                    toggleBtn.addEventListener('mouseleave', () => {
                        toggleBtn.style.background = 'transparent';
                    });
                }
            }, 100);
            
            return div;
        };
        
        legend.addTo(map);
    },
    
    // Add floating navigation for 12-week NDVI historical data
    addFloatingNDVINav: (map) => {
        // Remove existing nav if present
        const existingNav = document.getElementById('ndvi-nav');
        if (existingNav) {
            existingNav.remove();
        }
        
        // Create NDVI navigation container
        const navContainer = document.createElement('div');
        navContainer.id = 'ndvi-nav';
        navContainer.style.cssText = `
            position: absolute;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 500;
            background: rgba(255,255,255,0.95);
            backdrop-filter: blur(10px);
            border-radius: 10px;
            padding: 6px;
            border: 1px solid rgba(226,232,240,0.5);
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            font-family: 'Inter', sans-serif;
            display: flex;
            gap: 3px;
            align-items: center;
        `;
        
        // Add title
        const titleElement = document.createElement('div');
        titleElement.textContent = '🌱';
        titleElement.style.cssText = `
            font-size: 14px;
            margin-right: 6px;
            opacity: 0.8;
        `;
        navContainer.appendChild(titleElement);
        
        // Generate 12 week buttons (W-11 to W0)
        const weekButtons = [];
        const currentDate = new Date('2025-11-02'); // Current week
        
        for (let weekOffset = -11; weekOffset <= 0; weekOffset++) {
            const weekDate = new Date(currentDate);
            weekDate.setDate(currentDate.getDate() + (weekOffset * 7)); // Go back by weeks
            
            const button = document.createElement('button');
            button.dataset.week = (12 + weekOffset).toString(); // 1-12 for display
            button.dataset.offset = weekOffset.toString();
            
            // Week label
            const weekLabel = weekOffset === 0 ? 'W0' : `W${weekOffset}`;
            button.textContent = weekLabel;
            
            // NDVI-specific styling - green gradient theme
            const isCurrentWeek = weekOffset === 0;
            
            button.style.cssText = `
                background: ${isCurrentWeek ? 
                    'linear-gradient(135deg, #16a34a, #15803d)' : 
                    'linear-gradient(135deg, #6b7280, #4b5563)'};
                color: white;
                border: none;
                border-radius: 5px;
                padding: 4px 6px;
                font-size: 9px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.2s ease;
                opacity: ${isCurrentWeek ? '1' : '0.8'};
                box-shadow: ${isCurrentWeek ? 
                    '0 2px 8px rgba(22,163,74,0.3)' : 
                    '0 2px 8px rgba(107,114,128,0.2)'};
                min-width: 28px;
                text-align: center;
            `;
            
            // Add click handler
            button.addEventListener('click', () => {
                const weekNumber = parseInt(button.dataset.week);
                MultiMapManager.updateNDVIData(weekNumber, weekButtons);
            });
            
            // Add hover effects
            button.addEventListener('mouseenter', () => {
                if (!button.classList.contains('active')) {
                    button.style.transform = 'scale(1.1)';
                    button.style.opacity = '1';
                    button.style.boxShadow = '0 4px 12px rgba(22,163,74,0.4)';
                }
            });
            
            button.addEventListener('mouseleave', () => {
                if (!button.classList.contains('active')) {
                    button.style.transform = 'scale(1)';
                    button.style.opacity = isCurrentWeek ? '1' : '0.8';
                    
                    if (isCurrentWeek) {
                        button.style.boxShadow = '0 2px 8px rgba(22,163,74,0.3)';
                    } else {
                        button.style.boxShadow = '0 2px 8px rgba(107,114,128,0.2)';
                    }
                }
            });
            
            weekButtons.push(button);
            navContainer.appendChild(button);
        }
        
        // Add navigation to map container
        const mapContainer = map.getContainer();
        mapContainer.appendChild(navContainer);
        
        // Prevent NDVI navigation from interfering with page navigation
        navContainer.addEventListener('click', (e) => {
            // Only stop propagation for week button clicks
            e.stopPropagation();
        });
        
        // Initialize with current week (week 12 = offset 0)
        setTimeout(() => {
            MultiMapManager.updateNDVIData(12, weekButtons);
        }, 500);
        
        console.log('🌱 Added floating NDVI navigation with 12-week historical data');
    },
    
    // Update NDVI data based on selected week
    updateNDVIData: (selectedWeek, buttons) => {
        console.log(`🌱 Updating NDVI data for week ${selectedWeek}`);
        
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
        
        // Generate week-specific NDVI data
        const selectedButton = buttons[selectedWeek - 1];
        const offset = parseInt(selectedButton.dataset.offset);
        const weekDate = new Date('2025-11-02');
        weekDate.setDate(weekDate.getDate() + (offset * 7));
        
        let weekLabel, dataType;
        
        if (offset === 0) {
            weekLabel = 'Minggu Ini';
            dataType = 'Current';
        } else {
            weekLabel = `${Math.abs(offset)} Minggu Lalu`;
            dataType = 'Historical';
        }
        
        // Update NDVI visualization with weekly patterns
        const currentMap = MultiMapManager.maps.ndvi;
        if (currentMap) {
            // Simulate seasonal NDVI changes over 12 weeks
            const seasonalFactor = 0.7 + 0.2 * Math.sin((offset + 12) * Math.PI / 12);
            MultiMapManager.currentNDVIWeek = selectedWeek;
            MultiMapManager.currentNDVIOffset = offset;
            MultiMapManager.currentSeasonalFactor = seasonalFactor;
            
            // Update existing NDVI layers with new values
            currentMap.eachLayer(layer => {
                if (layer.feature && layer.feature.properties) {
                    // Recalculate NDVI based on week offset
                    const baseNDVI = 0.2 + (Math.sin(layer.feature.properties._leaflet_id || Math.random() * 10) + 1) * 0.3;
                    const adjustedNDVI = Math.max(0.1, Math.min(0.9, baseNDVI * seasonalFactor));
                    
                    // Update layer styling based on new NDVI
                    let ndviColor = '#8b5cf6';
                    if (adjustedNDVI > 0.7) {
                        ndviColor = '#16a34a'; // Healthy green
                    } else if (adjustedNDVI > 0.5) {
                        ndviColor = '#65a30d'; // Light green
                    } else if (adjustedNDVI > 0.3) {
                        ndviColor = '#eab308'; // Yellow - stress
                    } else {
                        ndviColor = '#dc2626'; // Red - critical
                    }
                    
                    if (layer.setStyle) {
                        layer.setStyle({
                            fillColor: ndviColor,
                            color: '#1e40af',
                            weight: 2,
                            opacity: 0.8,
                            fillOpacity: 0.6
                        });
                    }
                }
            });
        }
        
        console.log(`📊 Updated NDVI visualization for ${weekLabel} (${dataType}) - Seasonal factor: ${(MultiMapManager.currentSeasonalFactor || 1).toFixed(2)}`);
        
        // Update charts if agriculture page is active
        if (window.location.pathname.includes('agriculture.html') && window.agricultureManager) {
            if (window.agricultureManager.updateTrendChart) {
                console.log(`📈 Updating trend chart for week ${selectedWeek}`);
                window.agricultureManager.updateTrendChart(offset);
            }
            if (window.agricultureManager.updateWeatherChart) {
                console.log(`🌧️ Updating weather chart for week ${selectedWeek}`);
                window.agricultureManager.updateWeatherChart(offset);
            }
        }
    },
    
    // Add NDVI legend with hide/show functionality
    addNDVILegend: (map) => {
        const legend = L.control({ position: 'bottomleft' });
        let isMinimized = true;
        
        legend.onAdd = function() {
            const container = L.DomUtil.create('div', 'ndvi-legend-container');
            
            container.innerHTML = `
                <div style="background: rgba(30, 41, 59, 0.95); 
                           backdrop-filter: blur(15px); 
                           border-radius: 12px; 
                           border: 1px solid rgba(255,255,255,0.2);
                           box-shadow: 0 8px 32px rgba(0,0,0,0.3);
                           font-family: 'Inter', sans-serif;
                           color: white;
                           overflow: hidden;
                           transition: all 0.3s ease;
                           min-width: auto;">
                    
                    <!-- Toggle Button -->
                    <div class="ndvi-legend-toggle" 
                         style="padding: 8px 12px; 
                                cursor: pointer;
                                background: rgba(34, 197, 94, 0.2);
                                border-bottom: 1px solid rgba(255,255,255,0.1);
                                display: flex;
                                align-items: center;
                                gap: 8px;
                                font-size: 12px;
                                font-weight: 600;
                                transition: all 0.3s ease;"
                         title="Show legend">
                        <span style="font-size: 14px;">🌱</span>
                        <span class="ndvi-toggle-text">Fase Tumbuh</span>
                    </div>
                    
                    <!-- Legend Content -->
                    <div class="ndvi-legend-content" 
                         style="display: none;
                                padding: 12px;
                                transition: all 0.3s ease;">
                        <div style="font-weight: 600; margin-bottom: 8px; color: #f1f5f9;">
                            📊 NDVI Index
                        </div>
                        <div style="display: flex; flex-direction: column; gap: 6px; font-size: 11px;">
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <div style="width: 14px; height: 14px; background: #16a34a; border-radius: 3px; border: 1px solid rgba(255,255,255,0.3);"></div>
                                <span>0.7-1.0 (Sangat Sehat)</span>
                            </div>
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <div style="width: 14px; height: 14px; background: #65a30d; border-radius: 3px; border: 1px solid rgba(255,255,255,0.3);"></div>
                                <span>0.5-0.7 (Sehat)</span>
                            </div>
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <div style="width: 14px; height: 14px; background: #eab308; border-radius: 3px; border: 1px solid rgba(255,255,255,0.3);"></div>
                                <span>0.3-0.5 (Stress Ringan)</span>
                            </div>
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <div style="width: 14px; height: 14px; background: #dc2626; border-radius: 3px; border: 1px solid rgba(255,255,255,0.3);"></div>
                                <span>0.1-0.3 (Stress Berat)</span>
                            </div>
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <div style="width: 14px; height: 14px; background: #8b5cf6; border-radius: 3px; border: 1px solid rgba(255,255,255,0.3);"></div>
                                <span>Default (Tanah/Air)</span>
                            </div>
                        </div>
                        <div style="margin-top: 10px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.2); 
                                   font-size: 9px; color: #cbd5e1; text-align: center; line-height: 1.3;">
                            Normalized Difference<br>Vegetation Index
                        </div>
                    </div>
                </div>
            `;
            
            // Add click handler for toggle
            const toggleBtn = container.querySelector('.ndvi-legend-toggle');
            const content = container.querySelector('.ndvi-legend-content');
            const toggleText = container.querySelector('.ndvi-toggle-text');
            
            toggleBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                isMinimized = !isMinimized;
                
                if (isMinimized) {
                    content.style.display = 'none';
                    toggleBtn.style.background = 'rgba(34, 197, 94, 0.2)';
                    toggleBtn.title = 'Show legend';
                    container.style.minWidth = 'auto';
                } else {
                    content.style.display = 'block';
                    toggleBtn.style.background = 'rgba(34, 197, 94, 0.4)';
                    toggleBtn.title = 'Hide legend';
                    container.style.minWidth = '200px';
                }
            });
            
            // Prevent map interaction when clicking on legend
            L.DomEvent.disableClickPropagation(container);
            L.DomEvent.disableScrollPropagation(container);
            
            return container;
        };
        
        legend.addTo(map);
    },
    
    // Update rainfall data based on selected day
    updateRainfallData: (selectedDay, buttons) => {
        // Update button states with color-coded styling
        buttons.forEach(btn => {
            const day = parseInt(btn.dataset.day);
            const offset = parseInt(btn.dataset.offset);
            const isActive = day === selectedDay;
            
            btn.classList.toggle('active', isActive);
            
            if (isActive) {
                // Active state - enhanced glow
                btn.style.transform = 'scale(1.15)';
                btn.style.boxShadow = '0 4px 20px rgba(59,130,246,0.5)';
                btn.style.opacity = '1';
                btn.style.zIndex = '10';
            } else {
                // Return to original state based on day type
                btn.style.transform = 'scale(1)';
                btn.style.opacity = offset === 0 ? '1' : '0.9';
                btn.style.zIndex = '1';
                
                if (offset === 0) {
                    // Today
                    btn.style.background = 'linear-gradient(135deg, #3b82f6, #1d4ed8)';
                    btn.style.boxShadow = '0 2px 8px rgba(59,130,246,0.3)';
                } else if (offset < 0) {
                    // Historical
                    btn.style.background = 'linear-gradient(135deg, #6b7280, #4b5563)';
                    btn.style.boxShadow = '0 2px 8px rgba(107,114,128,0.2)';
                } else {
                    // Forecast
                    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                    btn.style.boxShadow = '0 2px 8px rgba(16,185,129,0.2)';
                }
            }
        });
        
        // Generate data based on day type
        const selectedButton = buttons[selectedDay - 1];
        const offset = parseInt(selectedButton.dataset.offset);
        const date = new Date();
        date.setDate(date.getDate() + offset);
        
        let dayLabel, dataType, mockRainfall, intensity;
        
        if (offset === 0) {
            dayLabel = 'Hari Ini';
            dataType = 'Real-time';
            mockRainfall = (Math.random() * 45 + 5).toFixed(1);
        } else if (offset < 0) {
            dayLabel = `H${offset}`;
            dataType = 'Historical';
            mockRainfall = (Math.random() * 50 + 2).toFixed(1);
        } else {
            dayLabel = `H+${offset}`;
            dataType = 'Forecast';
            mockRainfall = (Math.random() * 40 + 8).toFixed(1);
        }
        
        intensity = mockRainfall > 25 ? 'Tinggi' : mockRainfall > 15 ? 'Sedang' : 'Rendah';
        
        // Update rainfall visualization using Python-generated PNG overlays
        const selectedDate = date.toISOString().split('T')[0];
        const currentMap = MultiMapManager.maps.irrigation;
        
        if (currentMap && MultiMapManager.overlayIndex) {
            // Remove existing rainfall layer if present
            if (MultiMapManager.currentRainfallLayer) {
                if (currentMap.layerGroups?.rainfallIDW) {
                    currentMap.layerGroups.rainfallIDW.removeLayer(MultiMapManager.currentRainfallLayer);
                } else {
                    currentMap.removeLayer(MultiMapManager.currentRainfallLayer);
                }
            }
            
            // Create and add new PNG overlay layer
            const rainfallOverlay = MultiMapManager.createRainfallOverlay(offset);
            if (rainfallOverlay) {
                if (currentMap.layerGroups?.rainfallIDW) {
                    currentMap.layerGroups.rainfallIDW.addLayer(rainfallOverlay);
                } else {
                    currentMap.addLayer(rainfallOverlay);
                }
                MultiMapManager.currentRainfallLayer = rainfallOverlay;
            }
            
            // Update rainfall station popups with actual data
            const stationIds = ['PCH-01', 'PCH-02', 'PCH-03', 'PCH-04', 'PCH-05', 'PCH-06'];
            stationIds.forEach(stationId => {
                const stationData = MultiMapManager.rainfallData[stationId][selectedDate];
                if (stationData !== undefined) {
                    // Find and update station marker popup
                    currentMap.eachLayer(layer => {
                        if (layer._popup && layer._popup._content && 
                            layer._popup._content.includes(stationId)) {
                            // Update popup content with current day's data
                            const stationName = {
                                'PCH-01': 'Pos Curah Hujan Gunung Intan',
                                'PCH-02': 'Pos Curah Hujan Maruat',
                                'PCH-03': 'Pos Curah Hujan Dewi Sri',
                                'PCH-04': 'Pos Curah Hujan Sebakung Jaya',
                                'PCH-05': 'Pos Curah Hujan Gunung Makmur',
                                'PCH-06': 'Pos Curah Hujan Sebakung Tengah'
                            }[stationId];
                            
                            const intensityLevel = stationData > 25 ? 'Tinggi' : 
                                                  stationData > 15 ? 'Sedang' : 'Rendah';
                            const statusColor = stationData > 25 ? '#dc2626' : 
                                              stationData > 15 ? '#f59e0b' : '#10b981';
                                              
                            layer.setPopupContent(`
                                <div style="font-family: 'Inter', sans-serif; max-width: 280px;">
                                    <div style="border-bottom: 2px solid #e5e7eb; padding-bottom: 8px; margin-bottom: 12px;">
                                        <h3 style="margin: 0; color: #1f2937; font-size: 16px; font-weight: 600;">
                                            🌧️ ${stationName}
                                        </h3>
                                        <p style="margin: 4px 0 0 0; color: #6b7280; font-size: 12px;">
                                            ${dayLabel} • ${dataType} • ${selectedDate}
                                        </p>
                                    </div>
                                    
                                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;">
                                        <div style="text-align: center; padding: 8px; background: #f8fafc; border-radius: 6px;">
                                            <div style="font-size: 20px; font-weight: bold; color: ${statusColor};">
                                                ${stationData.toFixed(1)} mm
                                            </div>
                                            <div style="font-size: 11px; color: #6b7280; margin-top: 2px;">
                                                Curah Hujan
                                            </div>
                                        </div>
                                        <div style="text-align: center; padding: 8px; background: #f8fafc; border-radius: 6px;">
                                            <div style="font-size: 14px; font-weight: bold; color: ${statusColor};">
                                                ${intensityLevel}
                                            </div>
                                            <div style="font-size: 11px; color: #6b7280; margin-top: 2px;">
                                                Intensitas
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div style="font-size: 11px; color: #9ca3af; text-align: center; 
                                               padding: 6px; background: #f9fafb; border-radius: 4px;">
                                        📍 Koordinat: ${layer.getLatLng().lat.toFixed(4)}, ${layer.getLatLng().lng.toFixed(4)}
                                    </div>
                                </div>
                            `);
                        }
                    });
                }
            });
            
            console.log(`🌧️ Updated IDW rainfall interpolation for ${dayLabel} (${selectedDate})`);
        }
        
        console.log(`📊 Updated rainfall data for day ${selectedDay}: ${dayLabel} - ${dataType}`);
    },
    
    // Load NDVI vegetation data
    loadNDVIData: (map) => {
        console.log('🍃 Loading NDVI vegetation data...');
        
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
        
        areaLayers.forEach((layerName, index) => {
            const data = window[`json_${layerName}`];
            if (data && data.features && Array.isArray(data.features)) {
                try {
                    // Simulate NDVI values (0-1 range)
                    const ndviValue = 0.2 + (Math.sin(index * 0.5) + 1) * 0.3; // 0.2 - 0.8 range
                    
                    // NDVI color mapping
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
                    const waterStress = ndviValue > 0.6 ? 'Low' : ndviValue > 0.4 ? 'Moderate' : 'High';
                    const productivityIndex = (ndviValue * 120).toFixed(0);
                    
                    L.geoJson(data, {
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
                            const areaType = index < 12 ? 'Primary Zone' : 
                                           index < 32 ? 'Farmer Group' : 'Extended Area';
                            
                            layer.bindPopup(`
                                <div style="font-family: 'Inter', sans-serif;">
                                    <h4 style="margin: 0 0 8px 0; color: #1e293b;">${areaName}</h4>
                                    <div style="font-size: 12px;">
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">NDVI Value:</span>
                                            <span style="font-weight: 500;">${ndviValue.toFixed(3)}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Health Status:</span>
                                            <span style="font-weight: 500; color: ${ndviColor};">${healthStatus}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Water Stress:</span>
                                            <span style="font-weight: 500;">${waterStress}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Area Type:</span>
                                            <span style="font-weight: 500;">${areaType}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Area Size:</span>
                                            <span style="font-weight: 500;">${areaSize}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between;">
                                            <span style="color: #64748b;">Productivity:</span>
                                            <span style="font-weight: 500;">${productivityIndex}%</span>
                                        </div>
                                    </div>
                                </div>
                            `);
                        }
                    }).addTo(map.layerGroups?.ndviPolygons || map);
                    
                    console.log(`✅ NDVI: Loaded ${layerName} with NDVI ${ndviValue.toFixed(2)} (${data.features.length} features)`);
                } catch (error) {
                    console.warn(`⚠️ NDVI: Error loading ${layerName}:`, error);
                }
            } else {
                console.warn(`⚠️ NDVI: No data found for ${layerName}`);
            }
        });
        
        // NDVI loading summary
        const totalAreas = areaLayers.length;
        let loadedAreas = 0;
        let totalFeatures = 0;
        
        areaLayers.forEach(layerName => {
            const data = window[`json_${layerName}`];
            if (data && data.features) {
                loadedAreas++;
                totalFeatures += data.features.length;
            }
        });
        
        // Add NDVI weekly navigation and legend
        MultiMapManager.addFloatingNDVINav(map);
        MultiMapManager.addNDVILegend(map);
        
        console.log(`🍃 NDVI Map Summary:`);
        console.log(`   🗺️ Total Areas Analyzed: ${loadedAreas}/${totalAreas}`);
        console.log(`   📊 Total Features: ${totalFeatures}`);
        console.log(`   🌱 NDVI Coverage: ${((loadedAreas / totalAreas) * 100).toFixed(1)}%`);
        console.log(`   📈 Vegetation Health Analysis Complete`);
    },
    
    // Load network infrastructure data (QGIS data only - no manual stations)
    loadNetworkData: (map) => {
        console.log('📊 Loading network data - only from QGIS data files...');
        
        // Add ALL channel/saluran layers for comprehensive network view
        const allChannelLayers = [
            'Saluran_12', 'Saluran_13', 'Saluran_14', 'Saluran_15', 'Saluran_16',
            'Saluran_17', 'Saluran_18', 'Saluran_19', 'Saluran_20', 'Saluran_21',
            'Saluran_22', 'SaluranPrimer_23'
        ];
        
        allChannelLayers.forEach(layerName => {
            const data = window[`json_${layerName}`];
            if (data && data.features && Array.isArray(data.features)) {
                try {
                    const isPrimary = layerName.includes('Primer');
                    const channelNumber = layerName.match(/\d+/)[0];
                    
                    L.geoJson(data, {
                        // Handle Point geometries with custom marker
                        pointToLayer: (feature, latlng) => {
                            const marker = L.circleMarker(latlng, {
                                radius: 6,
                                fillColor: '#dc2626', // Red color
                                color: '#000000',     // Black border
                                weight: 2,
                                opacity: 1,
                                fillOpacity: 0.8
                            });
                            
                            // Add detailed popup for Point features
                            if (window.createPointPopup) {
                                marker.bindPopup(window.createPointPopup(feature));
                            }
                            
                            return marker;
                        },
                        style: (feature) => {
                            // Only apply style to non-Point geometries
                            if (feature.geometry.type === 'Point') return {};
                            
                            // Different colors for different types of channels
                            let color = '#2563eb'; // Default blue
                            let weight = 2;
                            
                            if (isPrimary) {
                                color = '#dc2626'; // Red for primary
                                weight = 4;
                            } else {
                                // Color variation based on channel number
                                const colorMap = {
                                    '12': '#3b82f6', '13': '#1d4ed8', '14': '#1e40af',
                                    '15': '#075985', '16': '#0c4a6e', '17': '#164e63',
                                    '18': '#155e75', '19': '#0f766e', '20': '#047857',
                                    '21': '#059669', '22': '#10b981'
                                };
                                color = colorMap[channelNumber] || '#2563eb';
                            }
                            
                            return {
                                color: color,
                                weight: weight,
                                opacity: 0.8,
                                dashArray: isPrimary ? null : '5, 5'
                            };
                        },
                        onEachFeature: (feature, layer) => {
                            const props = feature.properties;
                            const channelName = props.nama || props.n_aset || layerName.replace('_', ' ');
                            const channelType = isPrimary ? 'Saluran Primer' : 'Saluran Sekunder';
                            const length = props.panjang || props.length || 'N/A';
                            const capacity = props.kapasitas || props.capacity || 'N/A';
                            
                            layer.bindPopup(`
                                <div style="font-family: 'Inter', sans-serif;">
                                    <h4 style="margin: 0 0 8px 0; color: #1e293b;">${channelName}</h4>
                                    <div style="font-size: 12px;">
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Tipe:</span>
                                            <span style="font-weight: 500;">${channelType}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Kode:</span>
                                            <span style="font-weight: 500;">${channelNumber}</span>
                                        </div>
                                        ${length !== 'N/A' ? `
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Panjang:</span>
                                            <span style="font-weight: 500;">${length} m</span>
                                        </div>` : ''}
                                        ${capacity !== 'N/A' ? `
                                        <div style="display: flex; justify-content: space-between;">
                                            <span style="color: #64748b;">Kapasitas:</span>
                                            <span style="font-weight: 500;">${capacity}</span>
                                        </div>` : ''}
                                    </div>
                                </div>
                            `);
                        }
                    }).addTo(map.layerGroups?.sensors || map);
                    
                    console.log(`✅ Network: Loaded ${layerName} with ${data.features.length} features`);
                } catch (error) {
                    console.warn(`⚠️ Network: Error loading ${layerName}:`, error);
                }
            } else {
                console.warn(`⚠️ Network: No data found for ${layerName}`);
            }
        });
        
        // Add ALL area layers for network context visualization
        const allAreaLayers = [
            // Area utama
            'GunungIntan_0', 'GunungMakmur_1', 'GunungMulia_2', 'Maruat_3', 'Petiku_4',
            'RawaMulia_5', 'SebakungJaya_6', 'SebakungKampung_7', 'SebakungMakmur_8',
            'Sebakungtaka_9', 'SriRaharja_10', 'SumberSari_11',
            
            // Kelompok tani
            'DewiSri_24', 'Gentongtirto_25', 'IhsanMandiri_26', 'JayaSentosa_27', 
            'KaryaTani_28', 'MakmurLestari_29', 'MakmurSentosa_30', 'MaruatSejahtera_31',
            'SidoMakmur_32', 'SumberMakmur_33', 'SumberRejenki_34', 'SumberToyo_35',
            'TelakeMakmur_36', 'TirtaMulya_37', 'TirtaRaharja_38', 'TirtoKencono_39',
            'Tirtolestari_40', 'TirtoMulyoGM_41', 'TirtoMulyoSJ_42', 'TirtoSari_43',
            'WonoTirto_44',
            
            // Area tambahan
            'GIntan_45', 'Gmakmur_46', 'GMulia_47', 'Maruat_48', 'Petiku_49',
            'Sebakung1_50', 'Sebakung2_51', 'Sebakung3_52', 'Sebakung4_53', 
            'Sebakung5_54', 'SebakungJaya_55', 'SebakungKampung_56'
        ];
        
        allAreaLayers.forEach((layerName, index) => {
            const data = window[`json_${layerName}`];
            if (data && data.features && Array.isArray(data.features)) {
                try {
                    // Network connectivity colors - showing different network zones
                    const networkColors = [
                        '#f3e8ff', '#e9d5ff', '#d8b4fe', '#c084fc', '#a855f7',
                        '#9333ea', '#7c3aed', '#6d28d9', '#5b21b6', '#4c1d95',
                        '#fef3c7', '#fde68a', '#fcd34d', '#fbbf24', '#f59e0b',
                        '#d97706', '#b45309', '#92400e', '#78350f', '#451a03'
                    ];
                    
                    const areaColor = networkColors[index % networkColors.length];
                    
                    L.geoJson(data, {
                        // Handle Point geometries with custom marker
                        pointToLayer: (feature, latlng) => {
                            const marker = L.circleMarker(latlng, {
                                radius: 6,
                                fillColor: '#dc2626', // Red color
                                color: '#000000',     // Black border
                                weight: 2,
                                opacity: 1,
                                fillOpacity: 0.8
                            });
                            
                            // Add detailed popup for Point features
                            if (window.createPointPopup) {
                                marker.bindPopup(window.createPointPopup(feature));
                            }
                            
                            return marker;
                        },
                        style: (feature) => {
                            // Only apply style to non-Point geometries
                            if (feature.geometry.type === 'Point') return {};
                            
                            return {
                                fillColor: areaColor,
                                weight: 1,
                                opacity: 0.6,
                                color: '#374151',
                                fillOpacity: 0.3
                            };
                        },
                        onEachFeature: (feature, layer) => {
                            const props = feature.properties;
                            const areaName = layerName.replace(/_\d+$/, '').replace(/([A-Z])/g, ' $1').trim();
                            const serviceArea = props.luas_layan ? `${parseFloat(props.luas_layan).toFixed(2)} Ha` : 'N/A';
                            const population = props.populasi || props.population || 'N/A';
                            const networkStatus = ['Connected', 'Partial', 'Planning'][index % 3];
                            const networkType = index < 12 ? 'Primary Network' : 
                                              index < 32 ? 'Secondary Network' : 'Tertiary Network';
                            
                            layer.bindPopup(`
                                <div style="font-family: 'Inter', sans-serif;">
                                    <h4 style="margin: 0 0 8px 0; color: #1e293b;">${areaName}</h4>
                                    <div style="font-size: 12px;">
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Network Type:</span>
                                            <span style="font-weight: 500;">${networkType}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Status:</span>
                                            <span style="font-weight: 500; color: ${networkStatus === 'Connected' ? '#16a34a' : networkStatus === 'Partial' ? '#eab308' : '#64748b'};">${networkStatus}</span>
                                        </div>
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                            <span style="color: #64748b;">Luas Area:</span>
                                            <span style="font-weight: 500;">${serviceArea}</span>
                                        </div>
                                        ${population !== 'N/A' ? `
                                        <div style="display: flex; justify-content: space-between;">
                                            <span style="color: #64748b;">Populasi:</span>
                                            <span style="font-weight: 500;">${population}</span>
                                        </div>` : ''}
                                    </div>
                                </div>
                            `);
                        }
                    }).addTo(map);
                    
                    console.log(`✅ Network: Loaded area ${layerName} with ${data.features.length} features`);
                } catch (error) {
                    console.warn(`⚠️ Network area: Error loading ${layerName}:`, error);
                }
            }
        });
        
        // Network loading summary
        const totalChannels = allChannelLayers.length;
        const totalAreas = allAreaLayers.length;
        let loadedChannels = 0;
        let loadedAreas = 0;
        let totalFeatures = 0;
        
        allChannelLayers.forEach(layerName => {
            const data = window[`json_${layerName}`];
            if (data && data.features) {
                loadedChannels++;
                totalFeatures += data.features.length;
            }
        });
        
        allAreaLayers.forEach(layerName => {
            const data = window[`json_${layerName}`];
            if (data && data.features) {
                loadedAreas++;
                totalFeatures += data.features.length;
            }
        });
        
        console.log(`🌐 Network Map Summary:`);
        console.log(`   🚰 Channels Loaded: ${loadedChannels}/${totalChannels}`);
        console.log(`   🏞️ Areas Loaded: ${loadedAreas}/${totalAreas}`);
        console.log(`   📊 Total Features: ${totalFeatures}`);
        console.log(`   📡 Network Coverage: ${(((loadedChannels + loadedAreas) / (totalChannels + totalAreas)) * 100).toFixed(1)}%`);
        console.log(`   🔗 Infrastructure Analysis Complete`);
    },
    
    // Get current active map
    getCurrentMap: () => {
        return MultiMapManager.maps[MultiMapManager.activeTab];
    },
    
    // Refresh all maps
    refreshAllMaps: () => {
        console.log('🔄 Refreshing all maps...');
        
        Object.keys(MultiMapManager.maps).forEach(mapName => {
            const map = MultiMapManager.maps[mapName];
            if (map) {
                map.invalidateSize();
            }
        });
    }
};

// Global functions untuk debugging dan control
window.MultiMapManager = MultiMapManager;
window.refreshMaps = () => MultiMapManager.refreshAllMaps();
window.switchMapTab = (tabName) => MultiMapManager.showTab(tabName);

// Initialize saat DOM ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 DOM loaded, initializing Multi-Map System...');
    
    // Tunggu sampai semua script QGIS data loaded
    setTimeout(async () => {
        try {
            await MultiMapManager.init();
        } catch (error) {
            console.error('❌ Error initializing Multi-Map System:', error);
            
            // Fallback: coba initialize ulang setelah delay
            setTimeout(async () => {
                console.log('🔄 Retrying Multi-Map initialization...');
                await MultiMapManager.init();
            }, 2000);
        }
    }, 1000); // 1 detik delay untuk memastikan QGIS data loaded
});