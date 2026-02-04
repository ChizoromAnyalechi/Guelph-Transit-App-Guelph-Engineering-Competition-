document.getElementById("findRoutes").onclick = () => {
  if (!selectedStart || !selectedEnd) {
    alert("Pick start and end stops");
    return;
  }

  clearMarkers();
  addMarker(selectedStart, "Start");
  addMarker(selectedEnd, "End");

  const trip = findTrip(selectedStart.stop_id, selectedEnd.stop_id);
  if (!trip) {
    alert("No direct trip found between stops");
    return;
  }

  drawShape(trip.shape_id);
};

function findTrip(startId, endId) {
  // trips serving start stop
  const tripsAtStart = new Set(
    stopTimes.filter(st => st.stop_id == startId)
             .map(st => st.trip_id)
  );

  // trips serving end stop
  const tripsAtEnd = new Set(
    stopTimes.filter(st => st.stop_id == endId)
             .map(st => st.trip_id)
  );

  // intersection
  for (let tid of tripsAtStart) {
    if (tripsAtEnd.has(tid)) {
      return trips.find(t => t.trip_id == tid);
    }
  }
  return null;
}

function drawShape(shapeId){
  if(routeLine) map.removeLayer(routeLine);

  const pts = shapesById[shapeId];
  if(!pts) {
    alert("No shape data for trip");
    return;
  }

  const latlngs = pts.map(p=>[p.lat, p.lon]);
  routeLine = L.polyline(latlngs, {color:"red", weight:5}).addTo(map);
  map.fitBounds(routeLine.getBounds());
}
