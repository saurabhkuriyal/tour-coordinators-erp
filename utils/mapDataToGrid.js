export function mapDataToGrid(coordinators, dateRange) {
  const dateStrs = dateRange.map(d => d.dateStr);

  return coordinators.map(coord => {
    const freeSlots = [];
    const mappedTrips = [];
    
    const isFree = Array(10).fill(true);

    coord.trips.forEach(trip => {
      // Find intersection with current date range
      const overlappingIndices = [];
      trip.busyDates.forEach(date => {
        const idx = dateStrs.indexOf(date);
        if (idx !== -1) {
          overlappingIndices.push(idx);
          isFree[idx] = false;
        }
      });

      if (overlappingIndices.length > 0) {
        // Find continuous segments or just min/max. 
        // Assuming busyDates for a trip are continuous.
        const minIdx = Math.min(...overlappingIndices);
        const maxIdx = Math.max(...overlappingIndices);

        mappedTrips.push({
          id: trip.tripId,
          name: trip.tripName,
          status: trip.status,
          startCol: minIdx + 1,
          endCol: maxIdx + 2, // +1 for 1-based index, +1 for span end
        });
      }
    });

    // Collect free slots
    isFree.forEach((free, idx) => {
      if (free) {
        freeSlots.push({
          dateStr: dateStrs[idx],
          colIndex: idx + 1,
        });
      }
    });

    return {
      id: coord.id,
      name: coord.name,
      freeSlots,
      trips: mappedTrips,
    };
  });
}
