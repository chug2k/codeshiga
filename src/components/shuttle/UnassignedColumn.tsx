import { useDroppable } from '@dnd-kit/core';
import { Instructor, Booking, Home, Location } from '../../types';
import { InstructorCard } from './InstructorCard';

interface UnassignedColumnProps {
  instructors: Instructor[];
  bookings: Booking[];
  homes: Home[];
  locations: Location[];
  date: string;
}

export function UnassignedColumn({
  instructors,
  bookings,
  homes,
  locations,
  date,
}: UnassignedColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: 'unassigned',
    data: { type: 'unassigned' },
  });

  const todayBookings = bookings.filter((b) => b.date === date);

  return (
    <div
      ref={setNodeRef}
      className={`w-[220px] flex-shrink-0 bg-gray-50 rounded-lg border-2 transition-colors ${
        isOver ? 'border-orange-400 bg-orange-50' : 'border-gray-200'
      }`}
    >
      <div className="p-3 border-b border-gray-200 bg-white rounded-t-lg">
        <h3 className="font-semibold text-gray-900">Unassigned</h3>
        <span className="text-sm text-gray-600">({instructors.length})</span>
      </div>

      <div className="p-3 space-y-2 min-h-[200px]">
        {instructors.map((instructor) => {
          const booking = todayBookings.find((b) => b.instructorId === instructor.id);
          const home = homes.find((h) => h.id === instructor.homeId);
          const location = booking
            ? locations.find((l) => l.id === booking.locationId)
            : undefined;
          return (
            <InstructorCard
              key={instructor.id}
              instructor={instructor}
              booking={booking}
              home={home}
              location={location}
            />
          );
        })}
        {instructors.length === 0 && (
          <div className="text-center text-gray-400 py-8 text-sm">
            All instructors assigned
          </div>
        )}
      </div>
    </div>
  );
}
