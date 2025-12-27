// geoapp2.js

// Initialize map
let map = L.map("map").setView([0, 0], 2);

// Base tile layers
const baseLayers = {
    "osm-standard": L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "© OpenStreetMap contributors"
    }),
    "osm-dark": L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution: "© OpenStreetMap contributors © CARTO",
        subdomains: "abcd",
        maxZoom: 19
    }),
    "osm-satellite": L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: "© Esri & contributors",
        maxZoom: 19
    })
};

// Add default base layer
let currentLayer = baseLayers["osm-standard"];
currentLayer.addTo(map);

// Handle style changes
document.getElementById("map-styles").addEventListener("change", function (e) {
    let selected = e.target.value;

    // Remove only the old tile layer
    if (currentLayer) {
        map.removeLayer(currentLayer);
    }

    // Add the new one, preserving zoom/center
    currentLayer = baseLayers[selected];
    currentLayer.addTo(map);
});

// Marker for user location
let marker;

// Track button logic
document.getElementById("track-button").addEventListener("click", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                let lat = position.coords.latitude;
                let lon = position.coords.longitude;

                // Update table
                document.getElementById("latitude-cell").innerText = lat.toFixed(6);
                document.getElementById("longitude-cell").innerText = lon.toFixed(6);

                // Move map and marker
                map.setView([lat, lon], 15);

                if (marker) {
                    marker.setLatLng([lat, lon]);
                } else {
                    marker = L.marker([lat, lon]).addTo(map);
                }
            },
            (error) => {
                alert("Error: " + error.message);
            }
        );
    } else {
        alert("Geolocation not supported by this browser.");
    }
});
