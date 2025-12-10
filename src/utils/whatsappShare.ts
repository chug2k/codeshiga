import { format, parseISO } from 'date-fns';
import {
  DailyPlan,
  Vehicle,
  Instructor,
  Home,
  Location,
  Booking,
} from '../types';

interface GenerateMessageParams {
  plan: DailyPlan;
  vehicles: Vehicle[];
  instructors: Instructor[];
  homes: Home[];
  locations: Location[];
  bookings: Booking[];
}

export function generateWhatsAppMessage({
  plan,
  vehicles,
  instructors,
  homes,
  locations,
  bookings,
}: GenerateMessageParams): string {
  const dateObj = parseISO(plan.date);
  const dayName = format(dateObj, 'EEE');
  const dateStr = format(dateObj, 'MMM d');

  const lines: string[] = [];
  lines.push(`🚐 SHUTTLES - ${dayName} ${dateStr}`);
  lines.push('');

  const todayBookings = bookings.filter((b) => b.date === plan.date);

  for (const assignment of plan.vehicleAssignments) {
    const vehicle = vehicles.find((v) => v.id === assignment.vehicleId);
    const driver = instructors.find((i) => i.id === assignment.driverId);
    const home = homes.find((h) => h.id === assignment.pickupHomeId);
    const destination = locations.find((l) => l.id === assignment.destinationLocationId);

    if (!vehicle || !driver) continue;

    lines.push(`${vehicle.name} (${driver.name} driving)`);
    lines.push(`📍 ${home?.name || 'Unknown'} ${assignment.pickupTime} → ${destination?.name || 'Unknown'}`);

    // List passengers with their lesson times
    for (const instructorId of assignment.instructorIds) {
      if (instructorId === assignment.driverId) continue; // Skip driver in passenger list

      const instructor = instructors.find((i) => i.id === instructorId);
      if (!instructor) continue;

      const booking = todayBookings.find((b) => b.instructorId === instructorId);
      const bookingLocation = booking ? locations.find((l) => l.id === booking.locationId) : null;

      let line = `• ${instructor.name}`;
      if (booking?.lessonTime) {
        line += ` (${booking.lessonTime})`;
      }
      // Show different destination if not same as vehicle's main destination
      if (bookingLocation && bookingLocation.id !== assignment.destinationLocationId) {
        line += ` → ${bookingLocation.name}`;
      }
      lines.push(line);
    }

    lines.push('');
  }

  // List unassigned instructors
  if (plan.unassignedInstructorIds.length > 0) {
    const unassignedNames = plan.unassignedInstructorIds
      .map((id) => instructors.find((i) => i.id === id)?.name)
      .filter(Boolean)
      .join(', ');
    lines.push(`⚠️ Not assigned: ${unassignedNames}`);
  }

  return lines.join('\n');
}

export function shareToWhatsApp(message: string): void {
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/?text=${encoded}`, '_blank');
}
