console.log(coordinates);

const map = L.map("map").setView(
    [coordinates[1], coordinates[0]],
    13
);

L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: "&copy; OpenStreetMap contributors"
    }
).addTo(map);
const marker = L.marker([
    coordinates[1],
    coordinates[0]
]).addTo(map);

marker.bindPopup(`<b>welcome to ${listingTitle}</b>`);

marker.openPopup();
L.marker([
    coordinates[1],
    coordinates[0]
]).addTo(map);