import {
  Instructor,
  Vehicle,
  Booking,
  DriveCount,
  DailyPlan,
  VehicleAssignment,
} from '../types';

interface AutoAssignParams {
  date: string;
  instructors: Instructor[];
  vehicles: Vehicle[];
  bookings: Booking[];
  driveCounts: DriveCount[];
}

export function autoAssignShuttles({
  date,
  instructors,
  vehicles,
  bookings,
  driveCounts,
}: AutoAssignParams): DailyPlan {
  const month = date.substring(0, 7); // YYYY-MM

  // 1. Get all instructors with bookings for selected date
  const todayBookings = bookings.filter((b) => b.date === date);
  const workingInstructorIds = new Set(todayBookings.map((b) => b.instructorId));
  const workingInstructors = instructors.filter((i) => workingInstructorIds.has(i.id));

  // 2. Group instructors by home
  const instructorsByHome = new Map<string, Instructor[]>();
  for (const instructor of workingInstructors) {
    const existing = instructorsByHome.get(instructor.homeId) || [];
    existing.push(instructor);
    instructorsByHome.set(instructor.homeId, existing);
  }

  // 3. Get available drivers (can_drive = true AND working today)
  const availableDrivers = workingInstructors.filter((i) => i.canDrive);

  // 4. Sort drivers by drive_count ascending (lowest first for fair rotation)
  const getDriverCount = (instructorId: string): number => {
    const dc = driveCounts.find((d) => d.instructorId === instructorId && d.month === month);
    return dc?.count ?? 0;
  };

  const sortedDrivers = [...availableDrivers].sort(
    (a, b) => getDriverCount(a.id) - getDriverCount(b.id)
  );

  // Track which instructors have been assigned
  const assignedInstructorIds = new Set<string>();
  const usedDriverIds = new Set<string>();
  const usedVehicleIds = new Set<string>();
  const vehicleAssignments: VehicleAssignment[] = [];

  // Sort vehicles by capacity (smaller first to optimize usage)
  const sortedVehicles = [...vehicles].sort((a, b) => a.capacity - b.capacity);

  // 5. For each home with instructors, assign vehicle and driver
  const homesWithInstructors = Array.from(instructorsByHome.entries()).sort(
    (a, b) => b[1].length - a[1].length // Largest groups first
  );

  for (const [homeId, homeInstructors] of homesWithInstructors) {
    // Skip if all instructors from this home are already assigned
    const unassignedFromHome = homeInstructors.filter((i) => !assignedInstructorIds.has(i.id));
    if (unassignedFromHome.length === 0) continue;

    // Find a vehicle with enough capacity
    const vehicle = sortedVehicles.find(
      (v) => !usedVehicleIds.has(v.id) && v.capacity >= unassignedFromHome.length
    );

    if (!vehicle) continue;

    // Assign driver - prefer from same home, then lowest count
    let driver = sortedDrivers.find(
      (d) => !usedDriverIds.has(d.id) && d.homeId === homeId
    );
    if (!driver) {
      driver = sortedDrivers.find((d) => !usedDriverIds.has(d.id));
    }

    if (!driver) continue;

    // Get the primary destination (most common location for this group)
    const locationCounts = new Map<string, number>();
    for (const instructor of unassignedFromHome) {
      const booking = todayBookings.find((b) => b.instructorId === instructor.id);
      if (booking) {
        const count = locationCounts.get(booking.locationId) || 0;
        locationCounts.set(booking.locationId, count + 1);
      }
    }
    const primaryLocation = Array.from(locationCounts.entries()).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0] || 'loc-1';

    // Create assignment
    const assignment: VehicleAssignment = {
      vehicleId: vehicle.id,
      driverId: driver.id,
      pickupHomeId: homeId,
      pickupTime: '07:45',
      destinationLocationId: primaryLocation,
      instructorIds: [driver.id, ...unassignedFromHome.filter((i) => i.id !== driver!.id).map((i) => i.id)],
    };

    vehicleAssignments.push(assignment);
    usedVehicleIds.add(vehicle.id);
    usedDriverIds.add(driver.id);
    assignment.instructorIds.forEach((id) => assignedInstructorIds.add(id));
  }

  // Find unassigned instructors
  const unassignedInstructorIds = workingInstructors
    .filter((i) => !assignedInstructorIds.has(i.id))
    .map((i) => i.id);

  return {
    date,
    vehicleAssignments,
    unassignedInstructorIds,
  };
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}
