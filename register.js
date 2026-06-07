const axios = require("axios");

async function register() {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/register",
      {
        email: "snb@gitam.in",
        name: "sindhu n b",
        mobileNo: "8618464530",
        githubUsername: "Sindhu121212",
        rollNo: "2023006975",
        accessCode: "wgKtgZ"
      }
    );

    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.log(error.response?.data || error.message);
  }
}

register();