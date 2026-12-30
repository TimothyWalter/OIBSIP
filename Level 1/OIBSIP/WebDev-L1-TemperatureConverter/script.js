const form = document.getElementById("converterForm");
const input = document.getElementById("temperature");
const inputError = document.getElementById("inputError");
const inputSuffix = document.getElementById("inputSuffix");
const resultsStatus = document.getElementById("resultsStatus");
const resultSummary = document.getElementById("resultSummary");
const scaleMarker = document.getElementById("scaleMarker");
const resetButton = document.getElementById("resetButton");

const outputs = {
  C: document.getElementById("resultC"),
  F: document.getElementById("resultF"),
  K: document.getElementById("resultK"),
};

const resultCards = {
  C: document.getElementById("cardC"),
  F: document.getElementById("cardF"),
  K: document.getElementById("cardK"),
};

const unitNames = { C: "Celsius", F: "Fahrenheit", K: "Kelvin" };
const unitSymbols = { C: "°C", F: "°F", K: "K" };
const absoluteZero = { C: -273.15, F: -459.67, K: 0 };

const getSelectedUnit = () => {
  const checked = form.querySelector('input[name="fromUnit"]:checked');
  return checked ? checked.value : "C";
};

const toCelsius = (value, unit) => {
  if (unit === "F") return (value - 32) * (5 / 9);
  if (unit === "K") return value - 273.15;
  return value;
};

const fromCelsius = (value, unit) => {
  if (unit === "F") return value * (9 / 5) + 32;
  if (unit === "K") return value + 273.15;
  return value;
};

const formatValue = (value) => {
  const cleanValue = Math.abs(value) < 0.005 ? 0 : value;
  return cleanValue.toFixed(2);
};

const clearResults = () => {
  Object.keys(outputs).forEach((unit) => {
    outputs[unit].textContent = "—";
    resultCards[unit].classList.remove("is-ready");
  });
  resultSummary.textContent = "Enter a temperature and press Convert to see the results.";
  resultsStatus.textContent = "Waiting for input";
  resultsStatus.dataset.state = "idle";
  scaleMarker.style.left = "0%";
};

const showError = (message) => {
  inputError.textContent = message;
  inputError.hidden = false;
  input.setAttribute("aria-invalid", "true");
  clearResults();
  resultsStatus.textContent = "Check your input";
  resultsStatus.dataset.state = "error";
};

const updateSuffix = () => {
  inputSuffix.textContent = unitSymbols[getSelectedUnit()];
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const rawValue = input.value.trim();
  const value = Number(rawValue);

  if (rawValue === "" || !Number.isFinite(value)) {
    showError("Please enter a valid number before converting.");
    input.focus();
    return;
  }

  const unit = getSelectedUnit();

  if (value < absoluteZero[unit]) {
    showError(`That value is below absolute zero (${formatValue(absoluteZero[unit])} ${unitSymbols[unit]}). Please enter a temperature at or above absolute zero.`);
    input.focus();
    return;
  }

  inputError.textContent = "";
  inputError.hidden = true;
  input.removeAttribute("aria-invalid");

  const celsius = toCelsius(value, unit);
  const converted = {};

  Object.keys(outputs).forEach((key) => {
    const result = fromCelsius(celsius, key);
    converted[key] = result;
    outputs[key].textContent = `${formatValue(result)} ${unitSymbols[key]}`;
    resultCards[key].classList.add("is-ready");
  });

  resultSummary.textContent = `${formatValue(value)} ${unitSymbols[unit]} equals ${formatValue(converted.C)} ${unitSymbols.C}, ${formatValue(converted.F)} ${unitSymbols.F}, and ${formatValue(converted.K)} ${unitSymbols.K}.`;
  resultsStatus.textContent = "Converted";
  resultsStatus.dataset.state = "success";

  const kelvin = Math.max(0, converted.K);
  scaleMarker.style.left = `${Math.min(100, (kelvin / 373.15) * 100)}%`;
});

form.addEventListener("reset", () => {
  inputError.textContent = "";
  inputError.hidden = true;
  input.removeAttribute("aria-invalid");
  clearResults();
  window.setTimeout(updateSuffix, 0);
});

input.addEventListener("input", () => {
  if (!inputError.hidden) {
    inputError.textContent = "";
    inputError.hidden = true;
    input.removeAttribute("aria-invalid");
  }
});

form.querySelectorAll('input[name="fromUnit"]').forEach((radio) => {
  radio.addEventListener("change", updateSuffix);
});

document.querySelectorAll(".example-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    input.value = chip.dataset.value;
    const targetRadio = form.querySelector(`input[name="fromUnit"][value="${chip.dataset.unit}"]`);
    if (targetRadio) targetRadio.checked = true;
    updateSuffix();
    form.requestSubmit();
  });
});

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());

updateSuffix();
