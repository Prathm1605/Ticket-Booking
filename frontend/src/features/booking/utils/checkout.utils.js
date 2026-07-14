// Utility functions for checkout

export const calculateTaxes = (subtotal) => {
  // Mock tax calculation (e.g. 10%)
  return subtotal * 0.10;
};

export const calculateConvenienceFee = () => {
  // Flat fee or percentage
  return 5.00; // $5 flat fee for example, or based on tickets
};

export const calculateGrandTotal = (subtotal) => {
  return subtotal + calculateTaxes(subtotal) + calculateConvenienceFee(subtotal);
};
