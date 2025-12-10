import { Home, Location, Instructor, Vehicle, Booking, DriveCount } from '../types';

export const initialHomes: Home[] = [
  { id: 'home-1', name: 'Pink House' },
  { id: 'home-2', name: 'OG House' },
  { id: 'home-3', name: 'Monkey House' },
  { id: 'home-4', name: 'HQ' },
];

export const initialLocations: Location[] = [
  { id: 'loc-1', name: 'Ichinose' },
  { id: 'loc-2', name: 'Yokote' },
];

export const initialVehicles: Vehicle[] = [
  { id: 'veh-1', name: 'Voxy', capacity: 8 },
  { id: 'veh-2', name: 'Hiace Blue', capacity: 10 },
  { id: 'veh-3', name: 'Hiace White', capacity: 10 },
];

export const initialInstructors: Instructor[] = [
  { id: 'inst-1', name: 'Bronte', phone: '+81-90-1234-0001', homeId: 'home-1', canDrive: true },
  { id: 'inst-2', name: 'Mikey', phone: '+81-90-1234-0002', homeId: 'home-1', canDrive: true },
  { id: 'inst-3', name: 'Eduardo', phone: '+81-90-1234-0003', homeId: 'home-1', canDrive: true },
  { id: 'inst-4', name: 'Victoria', phone: '+81-90-1234-0004', homeId: 'home-1', canDrive: true },
  { id: 'inst-5', name: 'Joey', phone: '+81-90-1234-0005', homeId: 'home-2', canDrive: true },
  { id: 'inst-6', name: 'Lucy', phone: '+81-90-1234-0006', homeId: 'home-2', canDrive: false },
  { id: 'inst-7', name: 'Kamil', phone: '+81-90-1234-0007', homeId: 'home-2', canDrive: false },
  { id: 'inst-8', name: 'David', phone: '+81-90-1234-0008', homeId: 'home-2', canDrive: false },
  { id: 'inst-9', name: 'Tyler', phone: '+81-90-1234-0009', homeId: 'home-2', canDrive: false },
  { id: 'inst-10', name: 'Luca', phone: '+81-90-1234-0010', homeId: 'home-4', canDrive: true },
  { id: 'inst-11', name: 'Hannah', phone: '+81-90-1234-0011', homeId: 'home-4', canDrive: false },
  { id: 'inst-12', name: 'Tomas', phone: '+81-90-1234-0012', homeId: 'home-4', canDrive: false },
  { id: 'inst-13', name: 'Genaro', phone: '+81-90-1234-0013', homeId: 'home-4', canDrive: false },
  { id: 'inst-14', name: 'Celyn', phone: '+81-90-1234-0014', homeId: 'home-4', canDrive: false },
  { id: 'inst-15', name: 'Erin', phone: '+81-90-1234-0015', homeId: 'home-3', canDrive: false },
  { id: 'inst-16', name: 'Laith', phone: '+81-90-1234-0016', homeId: 'home-1', canDrive: false },
];

export const initialBookings: Booking[] = [
  { id: 'book-1', date: '2024-12-11', instructorId: 'inst-1', clientName: 'Smith family', lessonTime: '15:00', locationId: 'loc-1' },
  { id: 'book-2', date: '2024-12-11', instructorId: 'inst-2', clientName: 'Lee group', lessonTime: '11:00', locationId: 'loc-1' },
  { id: 'book-3', date: '2024-12-11', instructorId: 'inst-3', clientName: 'Tanaka', lessonTime: '09:00', locationId: 'loc-1' },
  { id: 'book-4', date: '2024-12-11', instructorId: 'inst-4', clientName: 'Wilson', lessonTime: '10:00', locationId: 'loc-1' },
  { id: 'book-5', date: '2024-12-11', instructorId: 'inst-5', clientName: 'Park family', lessonTime: '14:00', locationId: 'loc-1' },
  { id: 'book-6', date: '2024-12-11', instructorId: 'inst-6', clientName: 'Thompson', lessonTime: '15:00', locationId: 'loc-1' },
  { id: 'book-7', date: '2024-12-11', instructorId: 'inst-7', clientName: 'Garcia', lessonTime: '15:00', locationId: 'loc-1' },
  { id: 'book-8', date: '2024-12-11', instructorId: 'inst-8', clientName: 'Brown', lessonTime: '15:00', locationId: 'loc-1' },
  { id: 'book-9', date: '2024-12-11', instructorId: 'inst-9', clientName: 'Martinez', lessonTime: '13:00', locationId: 'loc-1' },
  { id: 'book-10', date: '2024-12-11', instructorId: 'inst-10', clientName: 'Anderson', lessonTime: '10:00', locationId: 'loc-1' },
  { id: 'book-11', date: '2024-12-11', instructorId: 'inst-11', clientName: 'White', lessonTime: '11:00', locationId: 'loc-1' },
  { id: 'book-12', date: '2024-12-11', instructorId: 'inst-12', clientName: 'Harris', lessonTime: '13:00', locationId: 'loc-1' },
  { id: 'book-13', date: '2024-12-11', instructorId: 'inst-13', clientName: 'Chen family', lessonTime: '13:00', locationId: 'loc-2' },
  { id: 'book-14', date: '2024-12-11', instructorId: 'inst-14', clientName: 'Kim', lessonTime: '12:30', locationId: 'loc-1' },
  { id: 'book-15', date: '2024-12-11', instructorId: 'inst-16', clientName: 'Roberts', lessonTime: '15:00', locationId: 'loc-1' },
];

export const initialDriveCounts: DriveCount[] = [
  { instructorId: 'inst-4', month: '2024-12', count: 4 },
  { instructorId: 'inst-10', month: '2024-12', count: 6 },
  { instructorId: 'inst-5', month: '2024-12', count: 6 },
  { instructorId: 'inst-3', month: '2024-12', count: 8 },
];
