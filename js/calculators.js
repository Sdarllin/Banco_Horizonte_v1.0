/* ==========================================================================
   MÓDULO DE CÁLCULOS FINANCIEROS (PRÉSTAMOS Y DIVISAS) - BANCO HORIZONTE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initLoanSimulator();
  initCurrencyConverter();
});

function formatDOP(amount) {
  return "RD$ " + Number(amount).toLocaleString("es-DO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function initLoanSimulator() {
  const typeSelect = document.getElementById("loan-type");
  const amountRange = document.getElementById("loan-amount");
  const monthsRange = document.getElementById("loan-months");

  const amountDisplay = document.getElementById("loan-amount-display");
  const monthsDisplay = document.getElementById("loan-months-display");
  const monthlyResult = document.getElementById("monthly-payment-result");
  const rateDisplay = document.getElementById("rate-display");
  const interestResult = document.getElementById("total-interest-result");

  if (!typeSelect || !amountRange || !monthsRange) return;

  function calculateLoan() {
    const selectedOption = typeSelect.options[typeSelect.selectedIndex];
    const annualRate = parseFloat(selectedOption.value);
    const maxAmount = parseInt(selectedOption.dataset.max, 10);
    const maxMonths = parseInt(selectedOption.dataset.months, 10);

    // Ajustar topes dinámicos según tipo de préstamo
    amountRange.max = maxAmount;
    if (parseInt(amountRange.value, 10) > maxAmount) {
      amountRange.value = maxAmount;
    }

    monthsRange.max = maxMonths;
    if (parseInt(monthsRange.value, 10) > maxMonths) {
      monthsRange.value = maxMonths;
    }

    const principal = parseFloat(amountRange.value);
    const months = parseInt(monthsRange.value, 10);
    const monthlyRate = (annualRate / 100) / 12;

    // Fórmula francesa de amortización
    const monthlyPayment =
      (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
    const totalPayment = monthlyPayment * months;
    const totalInterest = totalPayment - principal;

    amountDisplay.textContent = "RD$ " + principal.toLocaleString("es-DO");
    monthsDisplay.textContent = months + " meses";
    rateDisplay.textContent = annualRate.toFixed(2) + "% anual";
    monthlyResult.textContent = formatDOP(monthlyPayment);
    interestResult.textContent = formatDOP(totalInterest);
  }

  typeSelect.addEventListener("change", calculateLoan);
  amountRange.addEventListener("input", calculateLoan);
  monthsRange.addEventListener("input", calculateLoan);

  calculateLoan();
}

function initCurrencyConverter() {
  const amountInput = document.getElementById("fx-amount");
  const currencySelect = document.getElementById("fx-currency");
  const operationSelect = document.getElementById("fx-operation");
  const resultDisplay = document.getElementById("fx-result");

  if (!amountInput || !currencySelect || !operationSelect) return;

  const RATES = {
    USD: { buy: 59.85, sell: 60.45 },
    EUR: { buy: 63.90, sell: 65.50 },
    CAD: { buy: 42.80, sell: 44.10 }
  };

  function calculateFX() {
    const amount = parseFloat(amountInput.value) || 0;
    const currency = currencySelect.value;
    const operation = operationSelect.value;
    const rate = RATES[currency][operation];
    const totalDOP = amount * rate;

    resultDisplay.textContent = formatDOP(totalDOP);
  }

  amountInput.addEventListener("input", calculateFX);
  currencySelect.addEventListener("change", calculateFX);
  operationSelect.addEventListener("change", calculateFX);

  calculateFX();
}
