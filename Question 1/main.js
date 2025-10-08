const inputField = document.getElementById("inputString");
const submitButton = document.getElementById("button");
const outputField = document.getElementById("output");

submitButton.addEventListener("click", () => {
  const userInput = inputField.value;
  let result = "";
  switch (userInput) {
    case null:
    case undefined:
    case "":
      outputField.innerHTML = "isNullOrEmpty: true";
      break;

    default:
      outputField.innerHTML = "isNullOrEmpty: false";
      break;
  }
});
