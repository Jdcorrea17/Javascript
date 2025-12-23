/*  JavaScript 7th Edition
    Chapter 2
    Project: Service Cost Estimator
    Author: Joshua Correa
    Date: 09/07/25

    Filename: estimator.js
*/
function calculateEstimate() {
  let checkboxes = document.querySelectorAll('input[name="service"]:checked');
  let total = 0;
  let breakdown = "";

  checkboxes.forEach((service) => {
    let cost = parseInt(service.value);
    total += cost;
    breakdown += `${service.dataset.label}: $${cost}<br>`;
  });

  let resultBox = document.getElementById("result");
  if (total > 0) {
    let message = "";

    if (total < 300) {
      message = "This is a minor project, projected to be completed within 2–3 days";
    } else if (total < 600) {
      message = "This is a moderate project, expected to be completed within 5–6 days";
    } else {
      message = "This is a substantial project, anticipated to conclude within 1–2 weeks";
    }

    resultBox.style.display = "block";
    resultBox.innerHTML = `
      <h3>Estimate Breakdown:</h3>
      ${breakdown}
      <strong>Total: $${total}</strong><br><br>
      <em>${message}</em>`;
  } else {
    resultBox.style.display = "block";
    resultBox.innerHTML = "Please select at least one service.";
  }
}