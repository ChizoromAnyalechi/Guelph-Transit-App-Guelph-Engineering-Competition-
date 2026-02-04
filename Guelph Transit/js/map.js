let map;
let markers = [];
let routeLine = null;

function initMap() {
  map = L.map("map").setView([43.5448, -80.2482], 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap"
  }).addTo(map);
}

function clearMarkers() {
  markers.forEach(m => map.removeLayer(m));
  markers = [];
}

function drawRoute(start, end) {
  if (routeLine) map.removeLayer(routeLine);

  const path = [
    [start.stop_lat, start.stop_lon],
    [end.stop_lat, end.stop_lon]
  ];

  routeLine = L.polyline(path, {color:"red", weight:6}).addTo(map);
  map.fitBounds(routeLine.getBounds());
}

function addMarker(stop, label) {
  const m = L.marker([stop.stop_lat, stop.stop_lon])
    .addTo(map)
    .bindPopup(label);
  markers.push(m);
}
