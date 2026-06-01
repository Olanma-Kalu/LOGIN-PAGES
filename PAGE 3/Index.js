const yearlyButton = document.querySelector('.yearly-button');
const monthlyButton = document.querySelector('.monthly-button');
const prices = document.querySelectorAll('.text');

const monthlyPrices = [9.99, 19.99, 29.99];

yearlyButton.addEventListener('click', () => {
  prices.forEach((price, index) => {
    const yearlyPrice = monthlyPrices[index] * 12 * 0.8;
    price.textContent = `$${yearlyPrice.toFixed(2)}/year`;
  });
});

monthlyButton.addEventListener('click', () => {
  prices.forEach((price, index) => {
    price.textContent = `$${monthlyPrices[index]}/month`;
  });
});