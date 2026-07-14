/**
 * Maps backend seat layout DTOs to stable frontend models.
 */

export const mapSeatItem = (apiSeat) => {
  if (!apiSeat) return null;

  return {
    id: apiSeat._id || apiSeat.id,
    row: apiSeat.row,
    col: apiSeat.col, // Numeric column index or string
    seatNumber: apiSeat.seatNumber,
    category: apiSeat.category?.name || 'Standard',
    price: apiSeat.category?.price || apiSeat.price || 0,
    status: apiSeat.status || 'AVAILABLE',
  };
};

export const mapSeatLayout = (apiLayoutResponse) => {
  if (!apiLayoutResponse) return { seats: [], categories: [] };

  const seats = (apiLayoutResponse.seats || []).map(mapSeatItem);
  
  // Extract unique categories for legend
  const categoriesMap = new Map();
  seats.forEach(seat => {
    if (!categoriesMap.has(seat.category)) {
      categoriesMap.set(seat.category, seat.price);
    }
  });

  const categories = Array.from(categoriesMap.entries()).map(([name, price]) => ({
    name,
    price
  }));

  return {
    seats,
    categories,
    // Provide a reference to raw layout info if needed
    layoutId: apiLayoutResponse.layoutId,
  };
};
