const axios = require("axios");

async function getDepots(token) {
  console.log("Calling Depots API...");

  const response = await axios.get(
    "http://4.224.186.213/evaluation-service/depots",
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  console.log("Depots Success");
  return response.data.depots;
}

async function getVehicles(token) {
  console.log("Calling Vehicles API...");

  const response = await axios.get(
    "http://4.224.186.213/evaluation-service/vehicles",
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  console.log("Vehicles Success");
  return response.data.vehicles;
}

module.exports = { getDepots, getVehicles };