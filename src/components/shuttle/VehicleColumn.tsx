import { useDroppable } from '@dnd-kit/core';
import { Vehicle, VehicleAssignment, Instructor, Home, Location, Booking, DriveCount } from '../../types';
import { InstructorCard } from './InstructorCard';

interface VehicleColumnProps {
  vehicle: Vehicle;
  assignment?: VehicleAssignment;
  instructors: Instructor[];
  homes: Home[];
  locations: Location[];
  bookings: Booking[];
  driveCounts: DriveCount[];
  date: string;
}

export function VehicleColumn({
  vehicle,
  assignment,
  instructors,
  homes,
  locations,
  bookings,
  driveCounts,
  date,
}: VehicleColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: `vehicle-${vehicle.id}`,
    data: { vehicle },
  });

  const month = date.substring(0, 7);
  const assignedInstructors = assignment?.instructorIds
    .map((id) => instructors.find((i) => i.id === id))
    .filter(Boolean) as Instructor[];

  const driver = assignment?.driverId
    ? instructors.find((i) => i.id === assignment.driverId)
    : null;

  const pickupHome = assignment?.pickupHomeId
    ? homes.find((h) => h.id === assignment.pickupHomeId)
    : null;

  const destination = assignment?.destinationLocationId
    ? locations.find((l) => l.id === assignment.destinationLocationId)
    : null;

  const todayBookings = bookings.filter((b) => b.date === date);
  const passengerCount = assignedInstructors?.length || 0;

  const getDriverCount = (instructorId: string): number => {
    const dc = driveCounts.find((d) => d.instructorId === instructorId && d.month === month);
    return dc?.count ?? 0;
  };

  return (
    <div
      ref={setNodeRef}
      className={`flex-1 min-w-[280px] max-w-[320px] bg-gray-50 rounded-lg border-2 transition-colors ${
        isOver ? 'border-blue-400 bg-blue-50' : 'border-gray-200'
      }`}
    >
      <div className="p-3 border-b border-gray-200 bg-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">{vehicle.name}</h3>
          <span
            className={`text-sm font-medium ${
              passengerCount > vehicle.capacity ? 'text-red-600' : 'text-gray-600'
            }`}
          >
            {passengerCount}/{vehicle.capacity}
          </span>
        </div>
        {assignment && pickupHome && destination && (
          <div className="text-sm text-gray-600 mt-1">
            <span>📍 {pickupHome.name} {assignment.pickupTime}</span>
            <span className="mx-1">→</span>
            <span>{destination.name}</span>
          </div>
        )}
      </div>

      <div className="p-3 space-y-2 min-h-[200px]">
        {driver && (
          <InstructorCard
            instructor={driver}
            booking={todayBookings.find((b) => b.instructorId === driver.id)}
            isDriver
            driveCount={getDriverCount(driver.id)}
            location={locations.find(
              (l) => l.id === todayBookings.find((b) => b.instructorId === driver.id)?.locationId
            )}
          />
        )}
        {assignedInstructors
          ?.filter((i) => i.id !== assignment?.driverId)
          .map((instructor) => {
            const booking = todayBookings.find((b) => b.instructorId === instructor.id);
            return (
              <InstructorCard
                key={instructor.id}
                instructor={instructor}
                booking={booking}
                location={locations.find((l) => l.id === booking?.locationId)}
              />
            );
          })}
      </div>
    </div>
  );
}
