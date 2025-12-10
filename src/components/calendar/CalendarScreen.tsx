import { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { useApp } from '../../store/AppContext';
import { Booking } from '../../types';
import { Calendar } from './Calendar';
import { BookingsList } from './BookingsList';
import { BookingModal } from './BookingModal';

export function CalendarScreen() {
  const { state, dispatch } = useApp();
  const { selectedDate, bookings } = state;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);

  const handleDateSelect = (date: string) => {
    dispatch({ type: 'SET_SELECTED_DATE', payload: date });
  };

  const handleAddBooking = () => {
    setEditingBooking(null);
    setIsModalOpen(true);
  };

  const handleEditBooking = (booking: Booking) => {
    setEditingBooking(booking);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBooking(null);
  };

  const handlePlanShuttles = () => {
    dispatch({ type: 'SET_CURRENT_SCREEN', payload: 'shuttle' });
  };

  const todayBookings = bookings.filter((b) => b.date === selectedDate);
  const uniqueInstructorIds = new Set(todayBookings.map((b) => b.instructorId));
  const dateFormatted = format(parseISO(selectedDate), 'MMM d');

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Calendar & Bookings</h1>
        <button
          onClick={handleAddBooking}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <span>+</span>
          <span>Add Booking</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Calendar onDateSelect={handleDateSelect} />
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 text-lg mb-2">{dateFormatted}</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p>{todayBookings.length} bookings</p>
              <p>{uniqueInstructorIds.size} instructors</p>
            </div>
            <button
              onClick={handlePlanShuttles}
              disabled={todayBookings.length === 0}
              className={`mt-4 w-full px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors ${
                todayBookings.length > 0
                  ? 'bg-purple-600 text-white hover:bg-purple-700'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <span>Plan Shuttles</span>
              <span>→</span>
            </button>
          </div>

          <BookingsList onEdit={handleEditBooking} />
        </div>
      </div>

      <BookingModal
        booking={editingBooking}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
