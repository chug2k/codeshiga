import { useState, useEffect } from 'react';
import { Booking } from '../../types';
import { useApp } from '../../store/AppContext';
import { generateId } from '../../utils/autoAssign';

interface BookingModalProps {
  booking?: Booking | null;
  isOpen: boolean;
  onClose: () => void;
}

const LESSON_TIMES = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
];

export function BookingModal({ booking, isOpen, onClose }: BookingModalProps) {
  const { state, dispatch } = useApp();
  const { selectedDate, instructors, locations } = state;

  const [formData, setFormData] = useState({
    date: selectedDate,
    instructorId: '',
    lessonTime: '09:00',
    locationId: locations[0]?.id || '',
    clientName: '',
  });

  useEffect(() => {
    if (booking) {
      setFormData({
        date: booking.date,
        instructorId: booking.instructorId,
        lessonTime: booking.lessonTime,
        locationId: booking.locationId,
        clientName: booking.clientName,
      });
    } else {
      setFormData({
        date: selectedDate,
        instructorId: instructors[0]?.id || '',
        lessonTime: '09:00',
        locationId: locations[0]?.id || '',
        clientName: '',
      });
    }
  }, [booking, selectedDate, instructors, locations]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.instructorId || !formData.clientName.trim()) {
      return;
    }

    if (booking) {
      dispatch({
        type: 'UPDATE_BOOKING',
        payload: { id: booking.id, ...formData },
      });
    } else {
      dispatch({
        type: 'ADD_BOOKING',
        payload: { id: `book-${generateId()}`, ...formData },
      });
    }

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            {booking ? 'Edit Booking' : 'Add Booking'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Instructor
            </label>
            <select
              value={formData.instructorId}
              onChange={(e) => setFormData({ ...formData, instructorId: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select instructor...</option>
              {instructors.map((instructor) => (
                <option key={instructor.id} value={instructor.id}>
                  {instructor.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Lesson time
            </label>
            <select
              value={formData.lessonTime}
              onChange={(e) => setFormData({ ...formData, lessonTime: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {LESSON_TIMES.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <select
              value={formData.locationId}
              onChange={(e) => setFormData({ ...formData, locationId: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {locations.map((location) => (
                <option key={location.id} value={location.id}>
                  {location.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Client name
            </label>
            <input
              type="text"
              value={formData.clientName}
              onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
              placeholder="e.g., Smith family"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
