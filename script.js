function convertTemp() {
  const input = document.getElementById("degrees");
  const type = document.getElementById("type");
  const result = document.getElementById("result");

  let value = input.value.trim();

  if (value === "") {
    result.textContent = "Enter a value first!";
    return;
  }

  value = Number(value);
  let converted;

  if (type.value === "fahrenheit") {
    converted = (value - 32) * 5 / 9;
    result.textContent = converted.toFixed(4) + " °C";
  } else {
    converted = (value * 9 / 5) + 32;
    result.textContent = converted.toFixed(4) + " °F";
  }

  result.style.animation = "none";
  result.offsetHeight; 
  result.style.animation = "fadeUp 0.4s ease";
}
