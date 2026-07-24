const fetchJSON = require("./fetchJSON");

async function weatherRequest() {
  let url =
    "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m";

  const response = await fetchJSON(url);
}

module.exports = weatherRequest;
