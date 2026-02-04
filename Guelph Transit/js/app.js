let stops = [];
let stopTimes = [];
let trips = [];
let shapes = [];
let shapesById = {};
let selectedStart = null;
let selectedEnd = null;

initMap();

function parseCSV(file){
  return new Promise(resolve=>{
    Papa.parse(file,{
      header:true,
      dynamicTyping:true,
      complete:r=>resolve(r.data)
    });
  });
}

document.getElementById("loadFilesBtn").onclick = async () => {
  stops = await parseCSV(document.getElementById("stopsFile").files[0]);
  stopTimes = await parseCSV(document.getElementById("stopTimesFile").files[0]);
  trips = await parseCSV(document.getElementById("tripsFile").files[0]);
  shapes = await parseCSV(document.getElementById("shapesFile").files[0]);

  buildShapes();
  alert("GTFS Loaded!");
  initSearch();
};

function buildShapes(){
  shapesById = {};
  shapes.forEach(s=>{
    if(!shapesById[s.shape_id]) shapesById[s.shape_id] = [];
    shapesById[s.shape_id].push({
      lat: s.shape_pt_lat,
      lon: s.shape_pt_lon,
      seq: s.shape_pt_sequence
    });
  });

  // sort points
  Object.values(shapesById).forEach(arr =>
    arr.sort((a,b)=>a.seq-b.seq)
  );
}
