// Leaflet map management untuk dashboard Rawa Sebakung
const MapManager = {
    map: null,
    boundsSet: false,
    layers: {
        stations: null,
        waterGates: null,
        ndviZones: null,
        irrigationNetwork: null
    },
    controls: {
        layerControl: null
    },

    // Inisialisasi peta dengan konfigurasi terbaru
    init: () => {
        // Reset boundsSet flag
        MapManager.boundsSet = false;
        
        // Hapus peta lama jika ada
        if (MapManager.map) {
            MapManager.destroy();
        }
        
        MapManager.createMap();
        MapManager.addBaseLayers();
        MapManager.loadRawaSebakungBoundary();
        MapManager.addDataLayers();
        MapManager.addControls();
        MapManager.bindEvents();
        
        console.log('MapManager initialized with Leaflet 1.9.4');
    },

    // Buat peta dasar dengan konfigurasi Leaflet terbaru
    createMap: () => {
        // Center di area Rawa Sebakung berdasarkan data QGIS yang sebenarnya
        const center = [-1.5400, 116.4450]; // Koordinat center area Rawa Sebakung yang tepat
        const zoom = 11;

        // Konfigurasi peta dengan opsi Leaflet 1.9.4
        MapManager.map = L.map('map', {
            center: center,
            zoom: zoom,
            minZoom: 8,
            maxZoom: 18,
            zoomControl: false,
            attributionControl: true,
            preferCanvas: true, // Lebih baik untuk banyak marker
            zoomSnap: 0.5, // Smooth zoom
            zoomDelta: 0.5,
            wheelPxPerZoomLevel: 60,
            tap: true, // Mobile support
            tapTolerance: 15,
            bounceAtZoomLimits: false,
            maxBoundsViscosity: 0.5
        });

        // Set max bounds untuk area Rawa Sebakung yang tepat sesuai data QGIS
        const southWest = L.latLng(-1.56, 116.42);
        const northEast = L.latLng(-1.52, 116.47);
        const bounds = L.latLngBounds(southWest, northEast);
        MapManager.map.setMaxBounds(bounds);

        // Add zoom control di posisi kanan atas dengan style baru
        L.control.zoom({
            position: 'topright',
            zoomInText: '<i class="fas fa-plus"></i>',
            zoomOutText: '<i class="fas fa-minus"></i>',
            zoomInTitle: 'Perbesar Peta',
            zoomOutTitle: 'Perkecil Peta'
        }).addTo(MapManager.map);

        // Add attribution dengan info project
        MapManager.map.attributionControl.setPrefix(
            '<a href="https://leafletjs.com" title="Leaflet">Leaflet 1.9.4</a> | Rawa Sebakung Monitoring System'
        );
    },

    // Tambah base layers dengan konfigurasi Leaflet 1.9.4
    addBaseLayers: () => {
        // OpenStreetMap layer dengan konfigurasi optimal
        const osmLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19,
            minZoom: 8,
            tileSize: 256,
            zoomOffset: 0,
            crossOrigin: true,
            updateWhenIdle: false,
            updateWhenZooming: true,
            keepBuffer: 2
        });

        // Satellite imagery layer Esri terbaru
        const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: '&copy; <a href="https://www.esri.com/">Esri</a> &mdash; WorldImagery',
            maxZoom: 19,
            minZoom: 8,
            tileSize: 256,
            zoomOffset: 0,
            crossOrigin: true,
            updateWhenIdle: false,
            updateWhenZooming: true
        });

        // CartoDB Positron untuk tampilan yang clean
        const cartoPositronLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 19,
            minZoom: 8
        });

        // Terrain layer untuk topografi
        const terrainLayer = L.tileLayer('https://stamen-tiles-{s}.a.ssl.fastly.net/terrain/{z}/{x}/{y}{r}.png', {
            attribution: 'Map tiles by <a href="http://stamen.com">Stamen Design</a>, <a href="http://creativecommons.org/licenses/by/3.0">CC BY 3.0</a> &mdash; Map data &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            subdomains: 'abcd',
            maxZoom: 18,
            minZoom: 8
        });

        // Tambah default layer (OpenStreetMap)
        osmLayer.addTo(MapManager.map);

        // Simpan reference untuk layer control
        MapManager.baseLayers = {
            "<i class='fas fa-map'></i> OpenStreetMap": osmLayer,
            "<i class='fas fa-satellite'></i> Satellite": satelliteLayer,
            "<i class='fas fa-layer-group'></i> Minimal": cartoPositronLayer,
            "<i class='fas fa-mountain'></i> Terrain": terrainLayer
        };
    },

    // Load Rawa Sebakung boundary
    loadRawaSebakungBoundary: async () => {
        try {
            console.log('🗺️ Loading Rawa Sebakung boundary to main map...');
            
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
            }).addTo(MapManager.map);
            
            // Store boundary layer for potential later use
            MapManager.boundaryLayer = boundaryLayer;
            
            console.log('✅ Rawa Sebakung boundary loaded successfully to main map');
            
        } catch (error) {
            console.error('❌ Error loading Rawa Sebakung boundary to main map:', error);
        }
    },

    // Tambah data layers
    addDataLayers: () => {
        MapManager.addRainStations();
        MapManager.addWaterGates();
        MapManager.addNDVIZones();
        MapManager.addIrrigationNetwork();
    },

    // Tambah marker stasiun hujan
    addRainStations: () => {
        MapManager.layers.stations = L.layerGroup();

        RawaSebakungData.rainStations.forEach(station => {
            const isOnline = station.status === 'online';
            const iconColor = isOnline ? '#10b981' : '#ef4444';
            
            const icon = L.divIcon({
                html: `<div style="background: ${iconColor}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.2);"></div>`,
                iconSize: [20, 20],
                iconAnchor: [10, 10],
                className: 'custom-station-icon'
            });

            const marker = L.marker(station.coordinates, { icon })
                .bindPopup(MapManager.createStationPopup(station))
                .addTo(MapManager.layers.stations);

            // Store reference for updates
            marker.stationId = station.id;
        });

        MapManager.layers.stations.addTo(MapManager.map);
    },

    // Tambah marker pintu air
    addWaterGates: () => {
        MapManager.layers.waterGates = L.layerGroup();

        RawaSebakungData.waterGates.forEach(gate => {
            const alertColors = {
                'critical': '#dc2626',
                'high': '#f59e0b',
                'normal': '#10b981',
                'low': '#06b6d4'
            };

            const iconColor = alertColors[gate.alertLevel] || '#6b7280';
            
            const icon = L.divIcon({
                html: `<div style="background: ${iconColor}; width: 24px; height: 24px; border-radius: 4px; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-size: 10px; font-weight: bold;">${gate.opening}%</div>`,
                iconSize: [24, 24],
                iconAnchor: [12, 12],
                className: 'custom-gate-icon'
            });

            const marker = L.marker(gate.coordinates, { icon })
                .bindPopup(MapManager.createGatePopup(gate))
                .addTo(MapManager.layers.waterGates);

            marker.gateId = gate.id;
        });

        MapManager.layers.waterGates.addTo(MapManager.map);
    },

    // Tambah zona NDVI
    addNDVIZones: () => {
        MapManager.layers.ndviZones = L.layerGroup();

        const ndviColors = {
            'high': '#22c55e',
            'medium': '#eab308',
            'low': '#ef4444'
        };

        RawaSebakungData.ndviData.zones.forEach(zone => {
            const color = ndviColors[zone.level];
            
            const rectangle = L.rectangle(zone.bounds, {
                color: color,
                weight: 2,
                opacity: 0.8,
                fillColor: color,
                fillOpacity: 0.3
            }).bindPopup(`
                <div class="map-popup">
                    <h4>${zone.name}</h4>
                    <p><strong>NDVI:</strong> ${zone.ndvi}</p>
                    <p><strong>Status:</strong> ${zone.level.toUpperCase()}</p>
                </div>
            `).addTo(MapManager.layers.ndviZones);
        });

        MapManager.layers.ndviZones.addTo(MapManager.map);
    },

    // Tambah jaringan irigasi dari data QGIS
    addIrrigationNetwork: () => {
        MapManager.layers.irrigationNetwork = L.layerGroup();

        // Load all QGIS data files
        MapManager.loadRawaData();
    },

    // Load data Rawa Sebakung dari file QGIS
    loadRawaData: () => {
        console.log('Starting to load Rawa Sebakung data layers...');
        
        // Daftar layer data yang sudah di-load via script tags
        const preloadedLayers = [
            // Channel/Line layers (priority)
            'Saluran_12', 'Saluran_13', 'Saluran_14', 'Saluran_15', 'Saluran_16',
            'Saluran_17', 'Saluran_18', 'Saluran_19', 'Saluran_20', 'Saluran_21',
            'Saluran_22', 'SaluranPrimer_23',
            
            // Area/Polygon layers (priority)
            'GunungIntan_0', 'GunungMakmur_1', 'GunungMulia_2', 'Maruat_3', 'Petiku_4',
            'RawaMulia_5', 'SebakungJaya_6', 'SebakungKampung_7', 'SebakungMakmur_8',
            'Sebakungtaka_9', 'SriRaharja_10', 'SumberSari_11'
        ];

        let loadedCount = 0;
        let totalPreloaded = preloadedLayers.length;
        
        console.log(`Processing ${totalPreloaded} preloaded layers...`);
        
        // Process setiap layer yang sudah di-load
        preloadedLayers.forEach(layerName => {
            if (window[`json_${layerName}`]) {
                console.log(`✓ Found preloaded data for: ${layerName}`);
                MapManager.processLayerData(layerName);
                loadedCount++;
            } else {
                console.warn(`✗ Missing preloaded data for: ${layerName}`);
            }
        });
        
        console.log(`Processed ${loadedCount}/${totalPreloaded} preloaded layers`);
        
        // Load additional layers dynamically if needed
        const additionalLayers = [
            'DewiSri_24', 'Gentongtirto_25', 'IhsanMandiri_26', 'JayaSentosa_27',
            'KaryaTani_28', 'MakmurLestari_29', 'MakmurSentosa_30', 'MaruatSejahtera_31',
            'SidoMakmur_32', 'SumberMakmur_33', 'SumberRejenki_34', 'SumberToyo_35',
            'TelakeMakmur_36', 'TirtaMulya_37', 'TirtaRaharja_38', 'TirtoKencono_39',
            'Tirtolestari_40', 'TirtoMulyoGM_41', 'TirtoMulyoSJ_42', 'TirtoSari_43',
            'WonoTirto_44'
        ];
        
        // Load additional layers with a delay to prevent blocking
        console.log(`Scheduling ${additionalLayers.length} additional layers for dynamic loading...`);
        setTimeout(() => {
            additionalLayers.forEach((layerName, index) => {
                setTimeout(() => {
                    MapManager.loadLayerData(layerName);
                }, index * 200); // Stagger loading by 200ms each
            });
        }, 2000);
    },

    // Load individual layer data
    loadLayerData: (layerName) => {
        // Check if already loaded
        if (window[`json_${layerName}`]) {
            console.log(`Layer ${layerName} already loaded, processing...`);
            MapManager.processLayerData(layerName);
            return;
        }
        
        // Dynamically load script jika belum ada
        console.log(`Loading layer: ${layerName}`);
        const script = document.createElement('script');
        script.src = `data/${layerName}.js`;
        script.onload = () => {
            console.log(`Successfully loaded script: ${layerName}.js`);
            // Add delay to ensure script execution completes
            setTimeout(() => {
                MapManager.processLayerData(layerName);
            }, 100);
        };
        script.onerror = (error) => {
            console.warn(`Failed to load ${layerName}.js:`, error);
        };
        
        // Set timeout untuk loading
        script.timeout = 10000;
        setTimeout(() => {
            if (!window[`json_${layerName}`]) {
                console.warn(`Timeout loading ${layerName}.js`);
                document.head.removeChild(script);
            }
        }, 10000);
        
        document.head.appendChild(script);
    },

    // Process loaded layer data
    processLayerData: (layerName) => {
        const data = window[`json_${layerName}`];
        if (!data) {
            console.warn(`No data found for layer: ${layerName}`);
            return;
        }
        
        if (!data.features || !Array.isArray(data.features)) {
            console.warn(`Invalid data format for layer: ${layerName}`);
            return;
        }

        console.log(`Processing layer: ${layerName}, Features: ${data.features.length}`);

        // Determine layer type and styling
        const isChannel = layerName.includes('Saluran');
        const isPrimaryChannel = layerName.includes('SaluranPrimer');
        const isAreaLayer = !isChannel;

        try {
            // Create GeoJSON layer
            const geoJsonLayer = L.geoJson(data, {
                style: (feature) => MapManager.getFeatureStyle(feature, layerName, isChannel, isPrimaryChannel),
                onEachFeature: (feature, layer) => {
                    // Add popup with feature information
                    try {
                        const popupContent = MapManager.createFeaturePopup(feature, layerName, isChannel);
                        layer.bindPopup(popupContent);
                    } catch (popupError) {
                        console.warn(`Error creating popup for feature in ${layerName}:`, popupError);
                    }
                },
                pointToLayer: (feature, latlng) => {
                    // For point features if any
                    return L.circleMarker(latlng, {
                        radius: 6,
                        fillColor: '#3b82f6',
                        color: '#1d4ed8',
                        weight: 2,
                        opacity: 1,
                        fillOpacity: 0.8
                    });
                },
                // Add filter to skip invalid geometries
                filter: (feature) => {
                    return feature && feature.geometry && feature.geometry.coordinates;
                }
            });

            // Add to irrigation network layer group
            geoJsonLayer.addTo(MapManager.layers.irrigationNetwork);
            
            // Fit bounds to the first few layers to center the map properly
            if (!MapManager.boundsSet && geoJsonLayer.getBounds && geoJsonLayer.getBounds().isValid()) {
                try {
                    MapManager.map.fitBounds(geoJsonLayer.getBounds(), {
                        padding: [20, 20],
                        maxZoom: 14
                    });
                    MapManager.boundsSet = true;
                    console.log(`Map bounds set by layer: ${layerName}`);
                } catch (boundsError) {
                    console.warn(`Error setting bounds for ${layerName}:`, boundsError);
                }
            }
            
            console.log(`Successfully processed layer: ${layerName}`);
        } catch (error) {
            console.error(`Error processing layer ${layerName}:`, error);
        }
    },

    // Get styling for features
    getFeatureStyle: (feature, layerName, isChannel, isPrimaryChannel) => {
        if (isChannel) {
            // Channel styling
            if (isPrimaryChannel) {
                return {
                    color: '#dc2626',
                    weight: 4,
                    opacity: 0.8,
                    dashArray: null
                };
            } else if (feature.properties.n_aset === 'Saluran Primer') {
                return {
                    color: '#2563eb',
                    weight: 3,
                    opacity: 0.8,
                    dashArray: null
                };
            } else if (feature.properties.n_aset === 'Saluran Sekunder') {
                return {
                    color: '#16a34a',
                    weight: 2,
                    opacity: 0.7,
                    dashArray: null
                };
            } else {
                return {
                    color: '#ca8a04',
                    weight: 1.5,
                    opacity: 0.6,
                    dashArray: '5, 5'
                };
            }
        } else {
            // Area/polygon styling
            const areaSize = parseFloat(feature.properties.luas_layan) || 0;
            let fillColor = '#e5e7eb';
            let fillOpacity = 0.4;

            // Color based on area size (NDVI proxy)
            if (areaSize > 100) {
                fillColor = '#22c55e'; // Large productive area
                fillOpacity = 0.6;
            } else if (areaSize > 50) {
                fillColor = '#84cc16'; // Medium area
                fillOpacity = 0.5;
            } else if (areaSize > 10) {
                fillColor = '#eab308'; // Small area
                fillOpacity = 0.4;
            } else if (areaSize > 0) {
                fillColor = '#f97316'; // Very small area
                fillOpacity = 0.3;
            }

            return {
                fillColor: fillColor,
                weight: 1,
                opacity: 0.8,
                color: '#374151',
                dashArray: null,
                fillOpacity: fillOpacity
            };
        }
    },

    // Create popup content for features
    createFeaturePopup: (feature, layerName, isChannel) => {
        const props = feature.properties;
        
        if (isChannel) {
            // Channel popup
            const channelName = props.nama || props.nomenklatu || `Channel ${layerName}`;
            const channelType = props.n_aset || 'Unknown';
            const length = props.panjang_sa ? `${parseFloat(props.panjang_sa).toFixed(0)} m` : 'N/A';
            const serviceArea = props.luas_layan ? `${parseFloat(props.luas_layan).toFixed(2)} Ha` : 'N/A';

            return `
                <div class="map-popup channel-popup">
                    <h4>${channelName}</h4>
                    <div class="channel-info">
                        <div class="data-item">
                            <span class="label">Tipe:</span>
                            <span class="value">${channelType}</span>
                        </div>
                        <div class="data-item">
                            <span class="label">Kode:</span>
                            <span class="value">${props.nomenklatu || 'N/A'}</span>
                        </div>
                        <div class="data-item">
                            <span class="label">Panjang:</span>
                            <span class="value">${length}</span>
                        </div>
                        <div class="data-item">
                            <span class="label">Luas Layanan:</span>
                            <span class="value">${serviceArea}</span>
                        </div>
                    </div>
                </div>
            `;
        } else {
            // Area popup
            const areaName = props.nama || layerName.replace(/_\d+$/, '');
            const serviceArea = props.luas_layan ? `${parseFloat(props.luas_layan).toFixed(2)} Ha` : 'N/A';
            const areaCode = props.nomenklatu || props.k_di || 'N/A';

            return `
                <div class="map-popup area-popup">
                    <h4>${areaName}</h4>
                    <div class="area-info">
                        <div class="data-item">
                            <span class="label">Kode Area:</span>
                            <span class="value">${areaCode}</span>
                        </div>
                        <div class="data-item">
                            <span class="label">Luas Lahan:</span>
                            <span class="value">${serviceArea}</span>
                        </div>
                        <div class="data-item">
                            <span class="label">Status:</span>
                            <span class="value">Aktif</span>
                        </div>
                    </div>
                </div>
            `;
        }
    },

    // Tambah kontrol peta dengan fitur Leaflet 1.9.4
    addControls: () => {
        // Layer control untuk overlay layers dengan ikon
        const overlayLayers = {
            "<i class='fas fa-leaf'></i> NDVI Zones": MapManager.layers.ndviZones,
            "<i class='fas fa-cloud-rain'></i> Stasiun Hujan": MapManager.layers.stations,
            "<i class='fas fa-water'></i> Pintu Air": MapManager.layers.waterGates,
            "<i class='fas fa-network-wired'></i> Jaringan Irigasi": MapManager.layers.irrigationNetwork
        };

        MapManager.controls.layerControl = L.control.layers(
            MapManager.baseLayers,
            overlayLayers,
            { 
                position: 'topleft',
                collapsed: true,
                autoZIndex: true,
                hideSingleBase: false,
                sortLayers: false
            }
        ).addTo(MapManager.map);

        // Scale control dengan metric dan imperial
        L.control.scale({
            position: 'bottomleft',
            imperial: false,
            metric: true,
            maxWidth: 150,
            updateWhenIdle: false
        }).addTo(MapManager.map);

        // Fullscreen control (jika diperlukan)
        const fullscreenControl = L.control({
            position: 'topright'
        });

        fullscreenControl.onAdd = function(map) {
            const container = L.DomUtil.create('div', 'leaflet-bar leaflet-control leaflet-control-custom');
            container.innerHTML = '<a href="#" title="Fullscreen" style="background-color: white; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; color: #333; text-decoration: none;"><i class="fas fa-expand"></i></a>';
            
            container.onclick = function(e) {
                e.preventDefault();
                const mapContainer = document.getElementById('map');
                if (mapContainer.requestFullscreen) {
                    mapContainer.requestFullscreen();
                } else if (mapContainer.webkitRequestFullscreen) {
                    mapContainer.webkitRequestFullscreen();
                } else if (mapContainer.mozRequestFullScreen) {
                    mapContainer.mozRequestFullScreen();
                }
            };
            
            return container;
        };

        fullscreenControl.addTo(MapManager.map);

        // Coordinate display control
        const coordControl = L.control({
            position: 'bottomright'
        });

        coordControl.onAdd = function(map) {
            const container = L.DomUtil.create('div', 'leaflet-control leaflet-control-coordinates');
            container.style.background = 'rgba(255, 255, 255, 0.9)';
            container.style.padding = '5px 10px';
            container.style.fontSize = '12px';
            container.style.borderRadius = '4px';
            container.style.border = '2px solid rgba(0,0,0,0.2)';
            container.innerHTML = 'Lat: --, Lng: --';
            
            map.on('mousemove', function(e) {
                const lat = e.latlng.lat.toFixed(4);
                const lng = e.latlng.lng.toFixed(4);
                container.innerHTML = `Lat: ${lat}, Lng: ${lng}`;
            });
            
            return container;
        };

        coordControl.addTo(MapManager.map);
    },

    // Bind event handlers dengan fitur Leaflet 1.9.4
    bindEvents: () => {
        // Event untuk toggle layer buttons
        document.querySelectorAll('.btn-toggle[data-layer]').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const target = e.target.closest('.btn-toggle');
                const layerName = target.dataset.layer;
                
                if (layerName) {
                    MapManager.toggleLayer(layerName);
                    
                    // Update button state
                    document.querySelectorAll('.btn-toggle').forEach(btn => btn.classList.remove('active'));
                    target.classList.add('active');
                }
            });
        });

        // Enhanced map events dengan Leaflet 1.9.4
        MapManager.map.on('zoomstart', () => {
            console.log('Zoom started');
        });

        MapManager.map.on('zoomend', () => {
            const zoom = MapManager.map.getZoom();
            console.log(`Zoom ended: ${zoom}`);
            MapManager.updateMarkerSizes();
        });

        MapManager.map.on('movestart', () => {
            console.log('Move started');
        });

        MapManager.map.on('moveend', () => {
            const center = MapManager.map.getCenter();
            console.log(`Move ended: ${center.lat.toFixed(4)}, ${center.lng.toFixed(4)}`);
        });

        MapManager.map.on('layeradd', (e) => {
            console.log('Layer added:', e.layer);
        });

        MapManager.map.on('layerremove', (e) => {
            console.log('Layer removed:', e.layer);
        });

        // Click event untuk debugging
        MapManager.map.on('click', (e) => {
            console.log(`Map clicked at: ${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`);
        });

        // Loading events
        MapManager.map.on('loading', () => {
            console.log('Map is loading...');
        });

        MapManager.map.on('load', () => {
            console.log('Map loaded successfully');
        });

        // Error handling
        MapManager.map.on('tileerror', (e) => {
            console.warn('Tile load error:', e);
        });

        // Resize event untuk responsive
        MapManager.map.on('resize', () => {
            console.log('Map resized');
            MapManager.map.invalidateSize();
        });

        // Window resize handler
        window.addEventListener('resize', () => {
            setTimeout(() => {
                MapManager.map.invalidateSize();
            }, 200);
        });
    },

    // Toggle layer visibility
    toggleLayer: (layerName) => {
        const layerMappings = {
            'ndvi': MapManager.layers.ndviZones,
            'irrigation': MapManager.layers.irrigationNetwork,
            'stations': MapManager.layers.stations
        };

        // Hide all layers first
        Object.values(MapManager.layers).forEach(layer => {
            if (layer && MapManager.map.hasLayer(layer)) {
                MapManager.map.removeLayer(layer);
            }
        });

        // Show selected layer
        const selectedLayer = layerMappings[layerName];
        if (selectedLayer) {
            MapManager.map.addLayer(selectedLayer);
        }

        // Always show water gates
        if (MapManager.layers.waterGates && !MapManager.map.hasLayer(MapManager.layers.waterGates)) {
            MapManager.map.addLayer(MapManager.layers.waterGates);
        }

        // Update legend based on active layer
        MapManager.updateLegend(layerName);
    },

    // Update map legend based on active layer
    updateLegend: (layerName) => {
        // Hide all legend groups
        const legendGroups = document.querySelectorAll('.legend-group');
        legendGroups.forEach(group => {
            group.style.display = 'none';
        });

        // Show relevant legend groups based on layer
        switch(layerName) {
            case 'irrigation':
                const irrigationLegend = document.querySelector('.irrigation-legend');
                const areaLegend = document.querySelector('.area-legend');
                if (irrigationLegend) irrigationLegend.style.display = 'flex';
                if (areaLegend) areaLegend.style.display = 'flex';
                break;
                
            case 'ndvi':
                const ndviLegend = document.querySelector('.ndvi-legend');
                if (ndviLegend) ndviLegend.style.display = 'flex';
                break;
                
            case 'stations':
                const stationsLegend = document.querySelector('.stations-legend');
                if (stationsLegend) stationsLegend.style.display = 'flex';
                break;
                
            default:
                // Show irrigation legend as default
                const defaultIrrigationLegend = document.querySelector('.irrigation-legend');
                const defaultAreaLegend = document.querySelector('.area-legend');
                if (defaultIrrigationLegend) defaultIrrigationLegend.style.display = 'flex';
                if (defaultAreaLegend) defaultAreaLegend.style.display = 'flex';
                break;
        }
    },

    // Update marker sizes based on zoom
    updateMarkerSizes: () => {
        const zoom = MapManager.map.getZoom();
        const sizeMultiplier = Math.max(0.8, Math.min(1.5, zoom / 10));
        
        // Update custom CSS untuk marker sizing jika diperlukan
        // Implementasi bisa ditambahkan di sini
    },

    // Buat popup untuk stasiun hujan
    createStationPopup: (station) => {
        const statusClass = station.status === 'online' ? 'online' : 'offline';
        const rainfallText = station.rainfall !== null ? `${station.rainfall.toFixed(1)} mm` : 'No Data';
        
        return `
            <div class="map-popup station-popup">
                <h4>${station.name}</h4>
                <div class="popup-status ${statusClass}">
                    <span class="status-indicator"></span>
                    ${station.status.toUpperCase()}
                </div>
                <div class="popup-data">
                    <div class="data-item">
                        <span class="label">Curah Hujan:</span>
                        <span class="value">${rainfallText}</span>
                    </div>
                    <div class="data-item">
                        <span class="label">Periode:</span>
                        <span class="value">${station.period}</span>
                    </div>
                </div>
            </div>
        `;
    },

    // Buat popup untuk pintu air
    createGatePopup: (gate) => {
        const statusClass = gate.status === 'open' ? 'open' : 'closed';
        
        return `
            <div class="map-popup gate-popup">
                <h4>${gate.name}</h4>
                <div class="popup-status ${statusClass}">
                    <span class="status-indicator"></span>
                    ${gate.status === 'open' ? 'TERBUKA' : 'TERTUTUP'}
                </div>
                <div class="popup-data">
                    <div class="data-item">
                        <span class="label">Tinggi Air:</span>
                        <span class="value">${gate.waterLevel} cm</span>
                    </div>
                    <div class="data-item">
                        <span class="label">Status:</span>
                        <span class="value">${gate.levelText}</span>
                    </div>
                    <div class="data-item">
                        <span class="label">Bukaan Pintu:</span>
                        <span class="value">${gate.opening}%</span>
                    </div>
                    <div class="data-item">
                        <span class="label">Aliran Masuk:</span>
                        <span class="value">${gate.inflow.toFixed(1)} m³/s</span>
                    </div>
                    <div class="data-item">
                        <span class="label">Aliran Keluar:</span>
                        <span class="value">${gate.outflow.toFixed(1)} m³/s</span>
                    </div>
                </div>
            </div>
        `;
    },

    // Update data peta (untuk real-time updates)
    updateMapData: () => {
        // Update stasiun hujan
        MapManager.layers.stations.eachLayer(layer => {
            if (layer.stationId) {
                const stationData = RawaSebakungData.rainStations.find(s => s.id === layer.stationId);
                if (stationData) {
                    layer.setPopupContent(MapManager.createStationPopup(stationData));
                }
            }
        });

        // Update pintu air
        MapManager.layers.waterGates.eachLayer(layer => {
            if (layer.gateId) {
                const gateData = RawaSebakungData.waterGates.find(g => g.id === layer.gateId);
                if (gateData) {
                    layer.setPopupContent(MapManager.createGatePopup(gateData));
                    
                    // Update icon jika perlu
                    const alertColors = {
                        'critical': '#dc2626',
                        'high': '#f59e0b',
                        'normal': '#10b981',
                        'low': '#06b6d4'
                    };
                    
                    const iconColor = alertColors[gateData.alertLevel] || '#6b7280';
                    const newIcon = L.divIcon({
                        html: `<div style="background: ${iconColor}; width: 24px; height: 24px; border-radius: 4px; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-size: 10px; font-weight: bold;">${gateData.opening}%</div>`,
                        iconSize: [24, 24],
                        iconAnchor: [12, 12],
                        className: 'custom-gate-icon'
                    });
                    
                    layer.setIcon(newIcon);
                }
            }
        });
    },

    // Fit peta ke bounds tertentu
    fitToBounds: (bounds) => {
        if (bounds && bounds.length === 2) {
            MapManager.map.fitBounds(bounds, { padding: [20, 20] });
        }
    },

    // Center peta ke lokasi tertentu
    centerTo: (coordinates, zoom = null) => {
        MapManager.map.setView(coordinates, zoom || MapManager.map.getZoom());
    },

    // Destroy peta dengan cleanup yang proper
    destroy: () => {
        if (MapManager.map) {
            // Remove all layers
            Object.values(MapManager.layers).forEach(layer => {
                if (layer) {
                    MapManager.map.removeLayer(layer);
                }
            });

            // Remove all controls
            Object.values(MapManager.controls).forEach(control => {
                if (control) {
                    MapManager.map.removeControl(control);
                }
            });

            // Remove all event listeners
            MapManager.map.off();

            // Clear the map
            MapManager.map.remove();
            MapManager.map = null;
            MapManager.boundsSet = false;

            console.log('Map destroyed and cleaned up');
        }
    },

    // Refresh/reinitialize map
    refresh: () => {
        console.log('Refreshing map...');
        MapManager.destroy();
        setTimeout(() => {
            MapManager.init();
        }, 100);
    },

    // Get map info
    getMapInfo: () => {
        if (!MapManager.map) return null;

        return {
            center: MapManager.map.getCenter(),
            zoom: MapManager.map.getZoom(),
            bounds: MapManager.map.getBounds(),
            size: MapManager.map.getSize(),
            pixelBounds: MapManager.map.getPixelBounds(),
            maxZoom: MapManager.map.getMaxZoom(),
            minZoom: MapManager.map.getMinZoom()
        };
    }
};

// CSS untuk popup styling (inject ke head)
const popupStyles = `
    <style>
        .map-popup {
            min-width: 200px;
            font-family: 'Inter', sans-serif;
        }
        
        .map-popup h4 {
            margin: 0 0 8px 0;
            font-size: 14px;
            font-weight: 600;
            color: #1e293b;
        }
        
        .popup-status {
            display: flex;
            align-items: center;
            gap: 6px;
            margin-bottom: 12px;
            font-size: 12px;
            font-weight: 500;
            text-transform: uppercase;
        }
        
        .status-indicator {
            width: 8px;
            height: 8px;
            border-radius: 50%;
        }
        
        .popup-status.online .status-indicator { background: #10b981; }
        .popup-status.offline .status-indicator { background: #ef4444; }
        .popup-status.open .status-indicator { background: #10b981; }
        .popup-status.closed .status-indicator { background: #ef4444; }
        
        .popup-data {
            display: grid;
            gap: 4px;
        }
        
        .data-item {
            display: flex;
            justify-content: space-between;
            font-size: 12px;
        }
        
        .data-item .label {
            color: #64748b;
        }
        
        .data-item .value {
            font-weight: 500;
            color: #1e293b;
        }
        
        .leaflet-popup-content {
            margin: 12px;
            line-height: 1.4;
        }
    </style>
`;

// Inject styles
document.head.insertAdjacentHTML('beforeend', popupStyles);

// Inisialisasi peta saat DOM ready dengan Leaflet 1.9.4
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing Leaflet map...');
    console.log('Leaflet version:', typeof L !== 'undefined' ? L.version : 'Leaflet not loaded');
    
    // Pastikan container peta sudah ada
    const mapContainer = document.getElementById('map');
    if (mapContainer) {
        console.log('Map container found, initializing...');
        
        // Check if Leaflet is loaded
        if (typeof L === 'undefined') {
            console.error('Leaflet library not loaded! Map initialization failed.');
            return;
        }
        
        setTimeout(() => {
            try {
                MapManager.init();
                console.log('MapManager initialized successfully');
                
                // Debug layer status after initialization
                setTimeout(() => {
                    window.debugMapLayers();
                }, 2000);
                
            } catch (error) {
                console.error('Error initializing MapManager:', error);
                // Try to reinitialize after a delay
                setTimeout(() => {
                    console.log('Attempting to reinitialize map...');
                    try {
                        MapManager.init();
                    } catch (retryError) {
                        console.error('Retry initialization failed:', retryError);
                    }
                }, 3000);
            }
        }, 500);
    } else {
        console.error('Map container not found! Make sure element with id="map" exists.');
    }
});

// Global functions untuk debugging dan control
window.initMap = () => {
    console.log('Manual map initialization triggered');
    MapManager.init();
};

window.refreshMap = () => {
    console.log('Manual map refresh triggered');
    MapManager.refresh();
};

window.getMapInfo = () => {
    return MapManager.getMapInfo();
};

window.toggleMapLayer = (layerName) => {
    MapManager.toggleLayer(layerName);
};

window.getLayerStatus = () => {
    const status = {
        loaded: [],
        failed: [],
        total: 0
    };
    
    // Check preloaded layers
    const allLayers = [
        'Saluran_12', 'Saluran_13', 'Saluran_14', 'Saluran_15', 'Saluran_16',
        'Saluran_17', 'Saluran_18', 'Saluran_19', 'Saluran_20', 'Saluran_21',
        'Saluran_22', 'SaluranPrimer_23', 'GunungIntan_0', 'GunungMakmur_1', 
        'GunungMulia_2', 'Maruat_3', 'Petiku_4', 'RawaMulia_5', 'SebakungJaya_6', 
        'SebakungKampung_7', 'SebakungMakmur_8', 'Sebakungtaka_9', 'SriRaharja_10', 
        'SumberSari_11'
    ];
    
    allLayers.forEach(layer => {
        if (window[`json_${layer}`]) {
            status.loaded.push(layer);
        } else {
            status.failed.push(layer);
        }
    });
    
    status.total = allLayers.length;
    
    return status;
};

window.debugMapLayers = () => {
    const status = window.getLayerStatus();
    console.group('🗺️ Map Layers Debug Status');
    console.log(`✅ Loaded: ${status.loaded.length}/${status.total}`);
    console.log(`❌ Failed: ${status.failed.length}/${status.total}`);
    
    if (status.loaded.length > 0) {
        console.group('✅ Successfully Loaded Layers:');
        status.loaded.forEach(layer => {
            const data = window[`json_${layer}`];
            const featureCount = data && data.features ? data.features.length : 0;
            console.log(`📍 ${layer}: ${featureCount} features`);
        });
        console.groupEnd();
    }
    
    if (status.failed.length > 0) {
        console.group('❌ Failed to Load:');
        status.failed.forEach(layer => {
            console.warn(`❌ ${layer}: Not found`);
        });
        console.groupEnd();
    }
    
    console.groupEnd();
    return status;
};

// Export ke global scope
window.MapManager = MapManager;

// Debug info
console.log('Maps module loaded successfully');
console.log('Available functions: initMap(), refreshMap(), getMapInfo(), toggleMapLayer(), debugMapLayers()');
console.log('Leaflet version:', typeof L !== 'undefined' ? L.version : 'Not loaded');