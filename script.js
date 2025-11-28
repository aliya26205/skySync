const url = "https://weatherapi-com.p.rapidapi.com/alerts.json?q=London";
const options = {
  method: "GET",
  headers: {
    "x-rapidapi-key": "6f4317fad5mshf3b8e12e4446d3fp1f53e0jsn26814c850e40",
    "x-rapidapi-host": "weatherapi-com.p.rapidapi.com",
  },
};
fetch(url, options)
  .then((response) => response.json())
  .then((data) => {
    const loc = data.location;
    document.getElementById("city").textContent = loc.name;
    document.getElementById("region").textContent = loc.region;
    document.getElementById("country").textContent = loc.country;
    document.getElementById("lat").textContent = loc.lat;
    document.getElementById("lon").textContent = loc.lon;
    document.getElementById("tz").textContent = loc.tz_id;
    document.getElementById("localtime").textContent = loc.localtime;
  })
  .catch((error) => {
    console.error("Error:", error);
  });





  // these values come from data.location
// const name = data.location.name;
// const region = data.location.region;
// const country = data.location.country;
// const lat = data.location.lat;
// const lon = data.location.lon;
// const tz_id = data.location.tz_id;
// const localtime_epoch = data.location.localtime_epoch;
// const localtime = data.location.localtime;

// console.log("Name:", name);
// console.log("Region:", region);
// console.log("Country:", country);
// console.log("Lat:", lat);
// console.log("Lon:", lon);
// console.log("Timezone:", tz_id);
// console.log("Localtime epoch:", localtime_epoch);
// console.log("Localtime:", localtime);
