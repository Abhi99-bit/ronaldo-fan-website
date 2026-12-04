// Validate the demonstration form without transmitting personal information.
const fanForm = document.querySelector("#fan-form");
const fanResult = document.querySelector("#fan-result");
fanForm.addEventListener("submit", function (event) {
    event.preventDefault();
    fanResult.textContent = "Thank you! Your feedback passed validation. Nothing was sent or stored.";
});
fanForm.addEventListener("reset", function () {
    fanResult.textContent = "";
});
