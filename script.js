document.getElementById("predictForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  const payload = Object.fromEntries(formData.entries());

  // Convert all values to numbers
  for (let key in payload) {
    payload[key] = Number(payload[key]);
  }

  try {
    const response = await fetch("https://conception-api.onrender.com/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    document.getElementById("result").innerHTML = `
      <strong>Probability:</strong> ${result.probability}<br/>
      <strong>Prediction:</strong> ${result.prediction === 1 ? "Likely to Conceive" : "Unlikely to Conceive"}
    `;
  } catch (error) {
    document.getElementById("result").innerHTML = "❌ Error: Unable to fetch prediction.";
  }
});
