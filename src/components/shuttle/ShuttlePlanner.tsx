import { useState, useEffect } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  pointerWithin,
} from '@dnd-kit/core';
import { format, parseISO } from 'date-fns';
import { useApp } from '../../store/AppContext';
import { DailyPlan, Instructor } from '../../types';
import { VehicleColumn } from './VehicleColumn';
import { UnassignedColumn } from './UnassignedColumn';
import { DriveCountBar } from './DriveCountBar';
import { InstructorCard } from './InstructorCard';
import { autoAssignShuttles } from '../../utils/autoAssign';
import { generateWhatsAppMessage, shareToWhatsApp } from '../../utils/whatsappShare';

export function ShuttlePlanner() {
  const { state, dispatch } = useApp();
  const { selectedDate, vehicles, instructors, bookings, homes, locations, driveCounts, dailyPlans } = state;

  const [currentPlan, setCurrentPlan] = useState<DailyPlan | null>(null);
  const [activeInstructor, setActiveInstructor] = useState<Instructor | null>(null);

  const month = selectedDate.substring(0, 7);
  const todayBookings = bookings.filter((b) => b.date === selectedDate);
  const workingInstructorIds = new Set(todayBookings.map((b) => b.instructorId));
  const workingInstructors = instructors.filter((i) => workingInstructorIds.has(i.id));

  // Load existing plan or create empty one
  useEffect(() => {
    const existingPlan = dailyPlans.find((p) => p.date === selectedDate);
    if (existingPlan) {
      setCurrentPlan(existingPlan);
    } else {
      setCurrentPlan({
        date: selectedDate,
        vehicleAssignments: vehicles.map((v) => ({
          vehicleId: v.id,
          driverId: null,
          pickupHomeId: null,
          pickupTime: '07:45',
          destinationLocationId: 'loc-1',
          instructorIds: [],
        })),
        unassignedInstructorIds: workingInstructors.map((i) => i.id),
      });
    }
  }, [selectedDate, dailyPlans, vehicles, workingInstructors]);

  const handleDragStart = (event: DragStartEvent) => {
    const instructor = instructors.find((i) => i.id === event.active.id);
    setActiveInstructor(instructor || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveInstructor(null);

    if (!currentPlan || !event.over) return;

    const instructorId = event.active.id as string;
    const dropZoneId = event.over.id as string;

    // Remove instructor from current location
    let newPlan = { ...currentPlan };
    newPlan.vehicleAssignments = newPlan.vehicleAssignments.map((va) => ({
      ...va,
      instructorIds: va.instructorIds.filter((id) => id !== instructorId),
      driverId: va.driverId === instructorId ? null : va.driverId,
    }));
    newPlan.unassignedInstructorIds = newPlan.unassignedInstructorIds.filter(
      (id) => id !== instructorId
    );

    // Add to new location
    if (dropZoneId === 'unassigned') {
      newPlan.unassignedInstructorIds = [...newPlan.unassignedInstructorIds, instructorId];
    } else if (dropZoneId.startsWith('vehicle-')) {
      const vehicleId = dropZoneId.replace('vehicle-', '');
      newPlan.vehicleAssignments = newPlan.vehicleAssignments.map((va) => {
        if (va.vehicleId === vehicleId) {
          const instructor = instructors.find((i) => i.id === instructorId);
          const newInstructorIds = [...va.instructorIds, instructorId];

          // If no driver and this instructor can drive, make them driver
          let newDriverId = va.driverId;
          if (!newDriverId && instructor?.canDrive) {
            newDriverId = instructorId;
          }

          // Set pickup home based on new instructor if not set
          let newPickupHomeId = va.pickupHomeId;
          if (!newPickupHomeId && instructor) {
            newPickupHomeId = instructor.homeId;
          }

          return {
            ...va,
            instructorIds: newInstructorIds,
            driverId: newDriverId,
            pickupHomeId: newPickupHomeId,
          };
        }
        return va;
      });
    }

    setCurrentPlan(newPlan);
  };

  const handleAutoAssign = () => {
    const plan = autoAssignShuttles({
      date: selectedDate,
      instructors,
      vehicles,
      bookings,
      driveCounts,
    });
    setCurrentPlan(plan);
  };

  const handleSave = () => {
    if (currentPlan) {
      dispatch({ type: 'SAVE_DAILY_PLAN', payload: currentPlan });

      // Increment drive counts for drivers
      currentPlan.vehicleAssignments.forEach((va) => {
        if (va.driverId && va.instructorIds.length > 0) {
          dispatch({
            type: 'INCREMENT_DRIVE_COUNT',
            payload: { instructorId: va.driverId, month },
          });
        }
      });
    }
  };

  const handleShare = () => {
    if (currentPlan) {
      const message = generateWhatsAppMessage({
        plan: currentPlan,
        vehicles,
        instructors,
        homes,
        locations,
        bookings,
      });
      shareToWhatsApp(message);
    }
  };

  const handleBack = () => {
    dispatch({ type: 'SET_CURRENT_SCREEN', payload: 'calendar' });
  };

  if (!currentPlan) return null;

  const unassignedInstructors = currentPlan.unassignedInstructorIds
    .map((id) => instructors.find((i) => i.id === id))
    .filter(Boolean) as Instructor[];

  const dateFormatted = format(parseISO(selectedDate), 'MMM d');

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <span>←</span>
            <span className="font-semibold text-lg">{dateFormatted}</span>
          </button>
          <button
            onClick={handleAutoAssign}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
          >
            <span>Auto-Assign</span>
            <span>🪄</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4">
        <DriveCountBar
          instructors={instructors}
          driveCounts={driveCounts}
          month={month}
        />
      </div>

      <DndContext
        collisionDetection={pointerWithin}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex gap-4 overflow-x-auto pb-4">
            <UnassignedColumn
              instructors={unassignedInstructors}
              bookings={bookings}
              homes={homes}
              locations={locations}
              date={selectedDate}
            />
            {vehicles.map((vehicle) => {
              const assignment = currentPlan.vehicleAssignments.find(
                (va) => va.vehicleId === vehicle.id
              );
              return (
                <VehicleColumn
                  key={vehicle.id}
                  vehicle={vehicle}
                  assignment={assignment}
                  instructors={instructors}
                  homes={homes}
                  locations={locations}
                  bookings={bookings}
                  driveCounts={driveCounts}
                  date={selectedDate}
                />
              );
            })}
          </div>
        </div>

        <DragOverlay>
          {activeInstructor ? (
            <InstructorCard
              instructor={activeInstructor}
              booking={todayBookings.find((b) => b.instructorId === activeInstructor.id)}
              home={homes.find((h) => h.id === activeInstructor.homeId)}
              isDragging
            />
          ) : null}
        </DragOverlay>
      </DndContext>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-7xl mx-auto flex justify-center gap-4">
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Save
          </button>
          <button
            onClick={handleShare}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
          >
            <span>Share to WhatsApp</span>
            <span>📱</span>
          </button>
        </div>
      </div>
    </div>
  );
}
