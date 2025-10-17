let map;
let service;
let markers = [];
let infoWindow;

function initMap() {
  const center = { lat: 40.7128, lng: -74.006 }; // New York City default
  map = new google.maps.Map(document.getElementById("map"), {
    center,
    zoom: 13,
  });
  infoWindow = new google.maps.InfoWindow();

  const input = document.getElementById("searchInput");
  input.addEventListener("change", () => {
    searchPlaces(input.value);
  });
}

function clearMarkers() {
  markers.forEach(marker => marker.setMap(null));
  markers = [];
}

function searchPlaces(query) {
  if (!query) return;

  clearMarkers();
  const request = {
    query,
    fields: ["name", "geometry", "formatted_address"],
  };

  service = new google.maps.places.PlacesService(map);
  service.textSearch(request, (results, status) => {
    if (status === google.maps.places.PlacesServiceStatus.OK) {
      const top5 = results.slice(0, 5);
      displayResults(top5);
      placeMarkers(top5);
      map.setCenter(top5[0].geometry.location);
    }
  });
}

function displayResults(places) {
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";
  places.forEach((place, i) => {
    const card = document.createElement("div");
    card.className = "card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Focus map on ${place.name}`);
    card.innerHTML = `
      <h3>${place.name}</h3>
      <p>${place.formatted_address}</p>
    `;
    card.addEventListener("click", () => {
      map.panTo(place.geometry.location);
      map.setZoom(15);
      infoWindow.setContent(`<strong>${place.name}</strong><br>${place.formatted_address}`);
      infoWindow.open(map, markers[i]);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.click();
      }
    });
    resultsDiv.appendChild(card);
  });
}

function placeMarkers(places) {
  places.forEach((place) => {
    const marker = new google.maps.Marker({
      map,
      position: place.geometry.location,
      title: place.name,
    });
    markers.push(marker);
  });
}
