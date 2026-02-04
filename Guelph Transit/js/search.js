function initSearch() {
  const startInput = document.getElementById("startSearch");
  const endInput = document.getElementById("endSearch");
  const startBox = document.getElementById("startSuggestBox");
  const endBox = document.getElementById("endSuggestBox");

  function showSuggestions(input, box, isStart) {
    const q = input.value.toLowerCase();
    box.innerHTML = "";
    if (!q) return;

    stops.filter(s => s.stop_name?.toLowerCase().includes(q))
      .slice(0, 10)
      .forEach(s => {
        const div = document.createElement("div");
        div.className = "suggest-item";
        div.textContent = s.stop_name;
        div.onclick = () => {
          input.value = s.stop_name;
          box.innerHTML = "";
          if (isStart) selectedStart = s;
          else selectedEnd = s;
          clearMarkers();
          addMarker(s, isStart ? "Start" : "End");
        };
        box.appendChild(div);
      });
  }

  startInput.oninput = () => showSuggestions(startInput, startBox, true);
  endInput.oninput = () => showSuggestions(endInput, endBox, false);
}
