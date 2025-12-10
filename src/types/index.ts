export interface Home {
  id: string;
  name: string;
}

export interface Location {
  id: string;
  name: string;
}

export interface Instructor {
  id: string;
  name: string;
  phone: string;
  homeId: string;
  canDrive: boolean;
}

export interface Vehicle {
  id: string;
  name: string;
  capacity: number;
}

export interface Booking {
  id: string;
  date: string; // ISO date string (YYYY-MM-DD)
  instructorId: string;
  clientName: string;
  lessonTime: string; // HH:MM format
  locationId: string;
}

export interface DailyAssignment {
  id: string;
  date: string; // ISO date string (YYYY-MM-DD)
  vehicleId: string;
  instructorId: string;
  isDriver: boolean;
}

export interface DriveCount {
  instructorId: string;
  month: string; // YYYY-MM format
  count: number;
}

export interface VehicleAssignment {
  vehicleId: string;
  driverId: string | null;
  pickupHomeId: string | null;
  pickupTime: string;
  destinationLocationId: string;
  instructorIds: string[];
}

export interface DailyPlan {
  date: string;
  vehicleAssignments: VehicleAssignment[];
  unassignedInstructorIds: string[];
}

export type Screen = 'calendar' | 'shuttle' | 'settings';
