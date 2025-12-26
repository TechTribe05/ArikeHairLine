// src/utils/currency.js
export const convertToNaira = (amountInUSD) => {
  // Using approximate exchange rate: 1 USD = 1500 NGN
  const exchangeRate = 1500;
  return Math.round(amountInUSD * exchangeRate);
};

export const formatNaira = (amount) => {
  return `₦${amount.toLocaleString('en-NG')}`;
};

export const formatPrice = (amountInUSD) => {
  const nairaAmount = convertToNaira(amountInUSD);
  return formatNaira(nairaAmount);
};

// Convert price range for filters
export const convertPriceRangeToNaira = (range) => {
  return range.map(price => convertToNaira(price));
};

// For product data
export const convertProductsToNaira = (products) => {
  return products.map(product => ({
    ...product,
    price: convertToNaira(product.price),
    originalPrice: product.originalPrice ? convertToNaira(product.originalPrice) : null
  }));
};