/**
 * Seat Sorting & Grouping Utilities
 */

/**
 * Sorts seat rows logically (e.g. A, B, C, ..., AA, AB)
 * Typically, rows closer to screen are A, moving backwards.
 * If row strings are complex, a simple localeCompare works for most cases,
 * but custom logic might be needed for specific venue naming conventions.
 */
export const sortRows = (rowNames) => {
  if (!rowNames || !Array.isArray(rowNames)) return [];
  return [...rowNames].sort((a, b) => {
    // If they are pure numbers, sort numerically
    if (!isNaN(a) && !isNaN(b)) {
      return Number(a) - Number(b);
    }
    // Simple lexicographical sort for strings
    return a.localeCompare(b);
  });
};

/**
 * Sorts seats within a row by their column or seat number.
 * Ensures numerical order (e.g. 1, 2, 3, 10) instead of string order (1, 10, 2).
 */
export const sortSeats = (seats) => {
  if (!seats || !Array.isArray(seats)) return [];
  return [...seats].sort((a, b) => {
    // We expect seats to have a col or number property
    // Prefer col index if available, else try to parse seatNumber
    const aVal = a.col !== undefined ? a.col : parseInt(a.seatNumber, 10);
    const bVal = b.col !== undefined ? b.col : parseInt(b.seatNumber, 10);
    
    if (!isNaN(aVal) && !isNaN(bVal)) {
      return aVal - bVal;
    }
    return String(a.seatNumber || '').localeCompare(String(b.seatNumber || ''));
  });
};

/**
 * Groups a flat array of seats into a structured layout object grouped by rows.
 * Example return: { "A": [{seat1}, {seat2}], "B": [{seat3}, {seat4}] }
 */
export const groupByRow = (seats) => {
  if (!seats || !Array.isArray(seats)) return {};
  
  return seats.reduce((acc, seat) => {
    const row = seat.row || 'Unknown';
    if (!acc[row]) {
      acc[row] = [];
    }
    acc[row].push(seat);
    return acc;
  }, {});
};
