#!/usr/bin/env python3
"""
Advanced IDW Rainfall Interpolation for Rawa Sebakung
Generates high-quality PNG overlays for web mapping interface
"""

import numpy as np
import matplotlib.pyplot as plt
from matplotlib.colors import LinearSegmentedColormap
from scipy.spatial.distance import cdist
import json
import os
from datetime import datetime, timedelta
import warnings
warnings.filterwarnings('ignore')

class RainfallIDW:
    def __init__(self):
        # Load boundary data and calculate bounds
        self.boundary_data = self.load_boundary_data()
        
        # Rawa Sebakung geographic bounds (degrees) - calculated from actual stations and boundary
        station_lats = [-1.51419, -1.52216, -1.60405, -1.5629, -1.59715, -1.52608]
        station_lngs = [116.41218, 116.49939, 116.39077, 116.44518, 116.49146, 116.32558]
        
        # Add buffer around stations and boundary
        buffer = 0.02  # ~2km buffer
        self.bounds = {
            'north': max(station_lats) + buffer,
            'south': min(station_lats) - buffer, 
            'east': max(station_lngs) + buffer,
            'west': min(station_lngs) - buffer
        }
        
        # Medium resolution grid (approximately 100m spacing) for better performance
        self.grid_resolution = 0.001
        
        # Rainfall stations coordinates (updated with actual positions)
        self.stations = [
            {'id': 'PCH-01', 'name': 'Gunung Intan', 'lat': -1.51419, 'lng': 116.41218},
            {'id': 'PCH-02', 'name': 'Maruat', 'lat': -1.52216, 'lng': 116.49939},
            {'id': 'PCH-03', 'name': 'Dewi Sri', 'lat': -1.60405, 'lng': 116.39077},
            {'id': 'PCH-04', 'name': 'Sebakung Jaya', 'lat': -1.5629, 'lng': 116.44518},
            {'id': 'PCH-05', 'name': 'Gunung Makmur', 'lat': -1.59715, 'lng': 116.49146},
            {'id': 'PCH-06', 'name': 'Sebakung Tengah', 'lat': -1.52608, 'lng': 116.32558}
        ]
        
        # Create output directory
        self.output_dir = os.path.join(os.path.dirname(__file__), '..', 'assets', 'images', 'rainfall')
        os.makedirs(self.output_dir, exist_ok=True)
        
        # Create custom rainfall colormap
        self.create_rainfall_colormap()
        
    def load_boundary_data(self):
        """Load Rawa Sebakung boundary from GeoJSON"""
        try:
            boundary_path = os.path.join(os.path.dirname(__file__), '..', 'data', 'batas_rawa.geojson')
            with open(boundary_path, 'r') as f:
                return json.load(f)
        except Exception as e:
            print(f"Warning: Could not load boundary data: {e}")
            return None
        
    def create_rainfall_colormap(self):
        """Create rainfall intensity colormap matching the new legend"""
        # Colors matching the new legend exactly:
        # 0 mm/hari: Light blue-grey (#E8F4FD)
        # 5-20 mm/hari: Green (#6BCF7F)  
        # 20-50 mm/hari: Yellow (#FFD93D)
        # 50-100 mm/hari: Orange (#FF9500)
        # >100 mm/hari: Red (#FF6B6B)
        
        colors = [
            '#E8F4FD',    # Light blue-grey for 0 mm/hari
            '#E8F4FD',    # Light blue-grey for very light rain
            '#6BCF7F',    # Green for 5-20 mm/hari
            '#FFD93D',    # Yellow for 20-50 mm/hari  
            '#FF9500',    # Orange for 50-100 mm/hari
            '#FF6B6B',    # Red for >100 mm/hari
            '#FF4444',    # Deeper red for very heavy rain
            '#CC0000'     # Dark red for extreme rain
        ]
        
        # Define specific breakpoints matching legend categories
        boundaries = [0, 1, 5, 20, 50, 100, 150, 200]
        
        self.rainfall_cmap = LinearSegmentedColormap.from_list(
            'rainfall_legend', colors, N=256
        )
        
    def generate_rainfall_data(self):
        """Generate realistic 11-day rainfall data for all stations"""
        base_date = datetime(2025, 11, 2)
        rainfall_data = {}
        
        for station in self.stations:
            station_id = station['id']
            rainfall_data[station_id] = {}
            
            # Station-specific characteristics
            elevation_factor = {
                'PCH-01': 1.15,  # Gunung Intan - higher elevation
                'PCH-02': 0.85,  # Maruat - lower lying area
                'PCH-03': 1.05,  # Dewi Sri - moderate elevation
                'PCH-04': 0.90,  # Sebakung Jaya - river valley
                'PCH-05': 1.20,  # Gunung Makmur - highest elevation
                'PCH-06': 1.00   # Sebakung Tengah - central area
            }[station_id]
            
            proximity_to_water = {
                'PCH-01': 0.95,  # Moderate distance from main water
                'PCH-02': 1.10,  # Close to water bodies
                'PCH-03': 0.90,  # Farther from main water
                'PCH-04': 1.15,  # Very close to river
                'PCH-05': 0.85,  # Mountain area, less water influence
                'PCH-06': 1.05   # Central wetland area
            }[station_id]
            
            for offset in range(-5, 6):  # -5 to +5 days
                date = base_date + timedelta(days=offset)
                date_key = date.strftime('%Y-%m-%d')
                
                # Base rainfall pattern
                if offset < 0:
                    # Historical data - seasonal pattern with natural variation
                    seasonal_base = 25 + 15 * np.sin((date.timetuple().tm_yday / 365.0) * 2 * np.pi)
                    weather_pattern = np.random.gamma(2, 1) * 8  # Gamma distribution for realistic patterns
                    rainfall = seasonal_base + weather_pattern
                    
                elif offset == 0:
                    # Today - current conditions with some uncertainty
                    rainfall = 18 + np.random.exponential(12)  # Exponential for weather variability
                    
                else:
                    # Forecast - decreasing confidence with time
                    forecast_uncertainty = 1.0 + (offset * 0.2)
                    base_forecast = 15 + np.random.gamma(2.5, 1) * 10
                    rainfall = base_forecast * forecast_uncertainty
                
                # Apply station-specific modifiers
                rainfall *= elevation_factor * proximity_to_water
                
                # Add spatial correlation (nearby stations have similar patterns)
                spatial_noise = np.random.normal(0, 3)
                rainfall += spatial_noise
                
                # Ensure non-negative and reasonable bounds
                rainfall = max(0, min(rainfall, 100))
                
                rainfall_data[station_id][date_key] = round(rainfall, 1)
                
        return rainfall_data
    
    def idw_interpolation(self, points, values, grid_points, power=2.5):
        """
        Advanced IDW interpolation with optimized parameters for rainfall
        
        Args:
            points: Array of station coordinates (N, 2)
            values: Array of rainfall values (N,)
            grid_points: Array of grid coordinates (M, 2)
            power: IDW power parameter (higher = more localized)
        """
        # Calculate distances between all grid points and stations
        distances = cdist(grid_points, points)
        
        # Handle exact matches (avoid division by zero)
        exact_matches = distances == 0
        distances[exact_matches] = 1e-10
        
        # Calculate weights using IDW formula
        weights = 1.0 / (distances ** power)
        
        # Handle exact matches - give full weight to exact location
        for i, has_exact in enumerate(exact_matches.any(axis=1)):
            if has_exact:
                exact_idx = np.where(exact_matches[i])[0][0]
                weights[i, :] = 0
                weights[i, exact_idx] = 1
        
        # Normalize weights
        weight_sums = weights.sum(axis=1)
        weights = weights / weight_sums[:, np.newaxis]
        
        # Calculate interpolated values
        interpolated = np.dot(weights, values)
        
        return interpolated
    
    def create_interpolation_grid(self):
        """Create high-resolution grid for interpolation"""
        lats = np.arange(self.bounds['south'], self.bounds['north'], self.grid_resolution)
        lngs = np.arange(self.bounds['west'], self.bounds['east'], self.grid_resolution)
        
        lat_grid, lng_grid = np.meshgrid(lats, lngs, indexing='ij')
        grid_points = np.column_stack([lat_grid.ravel(), lng_grid.ravel()])
        
        return lat_grid, lng_grid, grid_points
    
    def apply_boundary_mask(self, lat_grid, lng_grid, rainfall_grid):
        """Apply boundary mask to limit IDW to Rawa Sebakung area using shapely clipping"""
        if not self.boundary_data:
            print("Warning: No boundary data available")
            return rainfall_grid
        
        try:
            from shapely.geometry import Polygon, MultiPolygon, Point
            from shapely.ops import unary_union
            import numpy as np
            
            # Get boundary polygon from GeoJSON
            polygons = []
            print(f"Processing {len(self.boundary_data['features'])} features...")
            
            for feature in self.boundary_data['features']:
                geom_type = feature['geometry']['type']
                print(f"Found geometry type: {geom_type}")
                
                if geom_type == 'MultiPolygon':
                    # Handle MultiPolygon
                    for polygon_coords in feature['geometry']['coordinates']:
                        exterior_coords = polygon_coords[0]  # Exterior ring
                        # Convert from [lng, lat, z] to [lng, lat] format for shapely
                        coords = []
                        for coord in exterior_coords:
                            if len(coord) >= 2:
                                coords.append((coord[0], coord[1]))  # lng, lat for shapely
                        if len(coords) >= 3:  # Valid polygon needs at least 3 points
                            polygons.append(Polygon(coords))
                            
                elif geom_type == 'Polygon':
                    exterior_coords = feature['geometry']['coordinates'][0]  # Exterior ring
                    # Convert from [lng, lat] to [lng, lat] format for shapely
                    coords = []
                    for coord in exterior_coords:
                        if len(coord) >= 2:
                            coords.append((coord[0], coord[1]))  # lng, lat for shapely
                    if len(coords) >= 3:  # Valid polygon needs at least 3 points
                        polygons.append(Polygon(coords))
            
            if not polygons:
                print("Warning: No valid polygons found in boundary data")
                return rainfall_grid
            
            # Combine all polygons into single geometry
            if len(polygons) == 1:
                boundary_polygon = polygons[0]
            else:
                boundary_polygon = unary_union(polygons)
            
            print(f"Created boundary polygon with bounds: {boundary_polygon.bounds}")
            
            # Create mask for grid points using shapely
            mask = np.zeros_like(rainfall_grid, dtype=bool)
            points_inside = 0
            
            # Vectorized approach for better performance
            lat_flat = lat_grid.ravel()
            lng_flat = lng_grid.ravel()
            
            for idx in range(len(lat_flat)):
                # Create point in shapely format (lng, lat)
                point = Point(lng_flat[idx], lat_flat[idx])
                if boundary_polygon.contains(point) or boundary_polygon.touches(point):
                    i, j = np.unravel_index(idx, lat_grid.shape)
                    mask[i, j] = True
                    points_inside += 1
                
                # Progress indicator for large grids
                if idx % 10000 == 0:
                    print(f"Processing point {idx}/{len(lat_flat)} ({idx/len(lat_flat)*100:.1f}%)")
            
            print(f"Grid points inside boundary: {points_inside} / {mask.size} ({points_inside/mask.size*100:.1f}%)")
            
            # Apply strict mask - set outside boundary to NaN
            masked_rainfall = rainfall_grid.copy()
            masked_rainfall[~mask] = np.nan
            
            # Additional step: ensure no values outside polygon bounds
            bounds = boundary_polygon.bounds  # minx, miny, maxx, maxy
            lat_bounds_mask = (lat_grid < bounds[1]) | (lat_grid > bounds[3])  # miny, maxy
            lng_bounds_mask = (lng_grid < bounds[0]) | (lng_grid > bounds[2])  # minx, maxx
            masked_rainfall[lat_bounds_mask | lng_bounds_mask] = np.nan
            
            return masked_rainfall
            
        except Exception as e:
            print(f"Error applying boundary mask: {e}")
            import traceback
            traceback.print_exc()
            return rainfall_grid
    
    def generate_rainfall_overlay(self, rainfall_data, date_key, day_offset):
        """Generate PNG overlay for specific date"""
        print(f"Generating overlay for {date_key} (offset: {day_offset})")
        
        # Get rainfall values for this date
        station_coords = []
        rainfall_values = []
        
        for station in self.stations:
            station_id = station['id']
            if date_key in rainfall_data[station_id]:
                station_coords.append([station['lat'], station['lng']])
                rainfall_values.append(rainfall_data[station_id][date_key])
        
        if len(station_coords) == 0:
            print(f"No data available for {date_key}")
            return None
        
        station_coords = np.array(station_coords)
        rainfall_values = np.array(rainfall_values)
        
        # Create interpolation grid
        lat_grid, lng_grid, grid_points = self.create_interpolation_grid()
        
        # Perform IDW interpolation
        interpolated_rainfall = self.idw_interpolation(
            station_coords, rainfall_values, grid_points, power=2.5
        )
        
        # Reshape to grid
        rainfall_grid = interpolated_rainfall.reshape(lat_grid.shape)
        
        # Apply boundary mask to limit IDW to Rawa Sebakung area
        rainfall_grid = self.apply_boundary_mask(lat_grid, lng_grid, rainfall_grid)
        
        # Create figure with transparent background
        fig, ax = plt.subplots(figsize=(12, 10), dpi=150)
        fig.patch.set_alpha(0)
        ax.set_facecolor('none')
        
        # Create strict rainfall visualization with boundary clipping
        # Mask low values and areas outside boundary (more aggressive masking)
        rainfall_masked = np.ma.masked_where(
            (rainfall_grid < 0.1) | np.isnan(rainfall_grid), 
            rainfall_grid
        )
        
        # Plot with high quality interpolation and boundary clipping
        # Use levels that match the legend: 0, 5-20, 20-50, 50-100, >100 mm/hari
        levels = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 120, 150, 200]
        
        im = ax.contourf(
            lng_grid, lat_grid, rainfall_masked,
            levels=levels,
            cmap=self.rainfall_cmap,
            alpha=0.8,
            extend='max'
        )
        
        # Add boundary clipping to contour plot
        try:
            from matplotlib.patches import Polygon as MPLPolygon
            from shapely.geometry import Polygon
            
            if self.boundary_data:
                for feature in self.boundary_data['features']:
                    geom_type = feature['geometry']['type']
                    
                    if geom_type == 'MultiPolygon':
                        for polygon_coords in feature['geometry']['coordinates']:
                            exterior_coords = polygon_coords[0]
                            coords = [(coord[0], coord[1]) for coord in exterior_coords if len(coord) >= 2]
                            if len(coords) >= 3:
                                # Create clip path
                                boundary_patch = MPLPolygon(coords, fill=False, edgecolor='none')
                                for collection in im.collections:
                                    collection.set_clip_path(boundary_patch)
                                break
                    elif geom_type == 'Polygon':
                        exterior_coords = feature['geometry']['coordinates'][0]
                        coords = [(coord[0], coord[1]) for coord in exterior_coords if len(coord) >= 2]
                        if len(coords) >= 3:
                            # Create clip path  
                            boundary_patch = MPLPolygon(coords, fill=False, edgecolor='none')
                            for collection in im.collections:
                                collection.set_clip_path(boundary_patch)
                            break
        except Exception as e:
            print(f"Warning: Could not apply matplotlib clipping: {e}")
        
        # Add station points
        scatter = ax.scatter(
            station_coords[:, 1], station_coords[:, 0],
            c=rainfall_values, 
            cmap=self.rainfall_cmap,
            s=80, 
            edgecolors='white',
            linewidth=2,
            zorder=10,
            alpha=0.9
        )
        
        # Set map bounds exactly
        ax.set_xlim(self.bounds['west'], self.bounds['east'])
        ax.set_ylim(self.bounds['south'], self.bounds['north'])
        
        # Remove axes and margins
        ax.set_xticks([])
        ax.set_yticks([])
        ax.axis('off')
        
        # Save as high-quality PNG with transparency
        filename = f'rainfall_day_{day_offset:+03d}_{date_key}.png'
        filepath = os.path.join(self.output_dir, filename)
        
        plt.savefig(
            filepath,
            bbox_inches='tight',
            pad_inches=0,
            transparent=True,
            dpi=150,
            format='png'
        )
        plt.close()
        
        print(f"Saved: {filename}")
        return filepath
    
    def generate_all_overlays(self):
        """Generate all 11 rainfall overlay images"""
        print("Generating 11-day rainfall data...")
        rainfall_data = self.generate_rainfall_data()
        
        # Save rainfall data as JSON for JavaScript access
        json_path = os.path.join(self.output_dir, 'rainfall_data.json')
        with open(json_path, 'w') as f:
            json.dump(rainfall_data, f, indent=2)
        print(f"Rainfall data saved to: {json_path}")
        
        base_date = datetime(2025, 11, 2)
        generated_files = []
        
        print("Generating IDW interpolation overlays...")
        for offset in range(-5, 6):
            date = base_date + timedelta(days=offset)
            date_key = date.strftime('%Y-%m-%d')
            
            filepath = self.generate_rainfall_overlay(rainfall_data, date_key, offset)
            if filepath:
                generated_files.append({
                    'offset': offset,
                    'date': date_key,
                    'filename': os.path.basename(filepath)
                })
        
        # Create index file for JavaScript
        index_data = {
            'bounds': self.bounds,
            'generated_files': generated_files,
            'stations': self.stations,
            'generation_time': datetime.now().isoformat()
        }
        
        index_path = os.path.join(self.output_dir, 'overlay_index.json')
        with open(index_path, 'w') as f:
            json.dump(index_data, f, indent=2)
        
        print(f"\n✅ Generated {len(generated_files)} rainfall overlay images")
        print(f"📁 Output directory: {self.output_dir}")
        print(f"📊 Index file: {index_path}")
        
        return generated_files

def main():
    """Main execution function"""
    print("🌧️ Rawa Sebakung Advanced Rainfall IDW Generator")
    print("=" * 50)
    
    # Create IDW processor
    idw_processor = RainfallIDW()
    
    # Generate all overlays
    generated_files = idw_processor.generate_all_overlays()
    
    print("\n🎯 Generation Complete!")
    print(f"Ready for web integration with {len(generated_files)} overlay files")

if __name__ == "__main__":
    main()