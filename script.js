const exchangeRates = {
  USD: 1,
  INR: 83.2,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 155.4,
  AUD: 1.52,
  CAD: 1.36
};

// Select DOM elements
const amountInput = document.getElementById('amount');
const fromCurrencyDropdown = document.getElementById('fromCurrency');
const toCurrencyDropdown = document.getElementById('toCurrency');
const convertBtn = document.getElementById('convertBtn');
const swapBtn = document.getElementById('swapBtn');
const resultText = document.getElementById('resultText');

convertBtn.addEventListener('click', () => {
    let amount = parseFloat(amountInput.value);

    // BUG 4: Invalid input handling is partially implemented
    // TODO: Handle invalid input edge cases
    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid positive amount!");
        resultText.innerHTML = "" ;
        return;
    }
    // Note: It doesn't handle empty strings, NaN, or negative inputs properly!

    let fromCurrency = fromCurrencyDropdown.value;
    let toCurrency = toCurrencyDropdown.value;

    // BUG 1: Slight bug in conversion calculation logic
    // TODO: Fix incorrect conversion calculation logic
    // The correct formula should be: (amount / exchangeRates[fromCurrency]) * exchangeRates[toCurrency];
    let convertedAmount = (amount / exchangeRates[fromCurrency]) * exchangeRates[toCurrency];

    // TODO: Fix decimal precision
    // It currently displays very long decimal strings
    convertedAmount = convertedAmount.toFixed(2) ;
    resultText.innerHTML = `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
});

// BUG 2: Currency swap button exists but functionality is incomplete
// TODO: Complete swap currency functionality
swapBtn.addEventListener('click', () => {
    // It only swaps the dropdown values, but doesn't trigger a new calculation
    let temp = fromCurrencyDropdown.value;
    fromCurrencyDropdown.value = toCurrencyDropdown.value;
    toCurrencyDropdown.value = temp;
    
    // Hint: Maybe we should run the conversion automatically after swapping?
    convertBtn.click() ; // I Uncommented this line to trigger conversion after swapping currencies 
});
