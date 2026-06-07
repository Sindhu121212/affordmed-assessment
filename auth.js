const axios = require("axios");

async function getToken() {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/auth",
      {
        email: "snb@gitam.in",
        name: "sindhu n b",
        rollNo: "2023006975",
        accessCode: "wgKtgZ",
        clientID: "29aebbc9-8763-4496-abb4-f4a3dd734748",
        clientSecret: "MNmAufyvBWteKCKe"
      }
    );

    console.log(response.data);
  } catch (error) {
    console.log(error.response?.data || error.message);
  }
}

getToken();