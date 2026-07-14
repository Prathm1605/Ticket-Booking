/**
 * Pricing Utilities
 */

/**
 * Calculates the subtotal of the selected seats
 * @param {Array} selectedSeats - Array of seat objects
 * @returns {number} Subtotal
 */
export const calculateSubtotal = (selectedSeats) => {
  if (!selectedSeats || !Array.isArray(selectedSeats)) return 0;
  return selectedSeats.reduce((total, seat) => total + (seat.price || 0), 0);
};

/**
 * Calculates the number of selected seats
 * @param {Array} selectedSeats 
 * @returns {number} Count
 */
export const calculateSeatCount = (selectedSeats) => {
  if (!selectedSeats || !Array.isArray(selectedSeats)) return 0;
  return selectedSeats.length;
};

/**
 * Groups seats by category and counts them
 * @param {Array} selectedSeats
 * @returns {Object} { 'Premium': { count: 2, total: 500, price: 250 }, 'Standard': { count: 1, total: 150, price: 150 } }
 */
export const groupSeatsByCategory = (selectedSeats) => {
  if (!selectedSeats || !Array.isArray(selectedSeats)) return {};
  
  return selectedSeats.reduce((acc, seat) => {
    const category = seat.category || 'Standard';
    if (!acc[category]) {
      acc[category] = { count: 0, total: 0, price: seat.price || 0 };
    }
    acc[category].count += 1;
    acc[category].total += (seat.price || 0);
    return acc;
  }, {});
};
