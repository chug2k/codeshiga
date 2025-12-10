import { format, parseISO } from 'date-fns';
import { useApp } from '../../store/AppContext';
import { Booking } from '../../types';

interface BookingsListProps {
  onEdit: (booking: Booking) => void;
}

export function BookingsList({ onEdit }: BookingsListProps) {
  const { state, dispatch } = useApp();
  const { selectedDate, bookings, instructors, locations } = state;

  const todayBookings = bookings
    .filter((b) => b.date === selectedDate)
    .sort((a, b) => a.lessonTime.localeCompare(b.lessonTime));

  const handleDelete = (bookingId: string) => {
    if (confirm('Are you sure you want to delete this booking?')) {
      dispatch({ type: 'DELETE_BOOKING', payload: bookingId });
    }
  };

  const dateFormatted = format(parseISO(selectedDate), 'MMM d');

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900">
          Bookings for {dateFormatted}
        </h3>
        <p className="text-sm text-gray-600">
          {todayBookings.length} booking{todayBookings.length !== 1 ? 's' : ''}
        </p>
      </div>

      {todayBookings.length === 0 ? (
        <div className="p-8 text-center text-gray-500">
          No bookings for this date
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {todayBookings.map((booking) => {
            const instructor = instructors.find((i) => i.id === booking.instructorId);
            const location = locations.find((l) => l.id === booking.locationId);

            return (
              <div
                key={booking.id}
                className="p-4 flex items-center justify-between hover:bg-gray-50"
              >
                <div className="flex items-center gap-4">
                  <div className="font-medium text-gray-900 w-20">
                    {instructor?.name || 'Unknown'}
                  </div>
                  <div className="text-sm text-gray-600 w-16">
                    {booking.lessonTime}
                  </div>
                  <div className="text-sm text-gray-600 w-20">
                    {location?.name || 'Unknown'}
                  </div>
                  <div className="text-sm text-gray-700">
                    {booking.clientName}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onEdit(booking)}
                    className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                    title="Edit"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(booking.id)}
                    className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
