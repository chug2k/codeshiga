import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Instructor, Booking, Home, Location } from '../../types';

interface InstructorCardProps {
  instructor: Instructor;
  booking?: Booking;
  home?: Home;
  location?: Location;
  isDriver?: boolean;
  driveCount?: number;
  isDragging?: boolean;
}

export function InstructorCard({
  instructor,
  booking,
  home,
  location,
  isDriver,
  driveCount,
}: InstructorCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: instructor.id,
    data: { instructor, booking },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`p-3 bg-white border rounded-lg shadow-sm cursor-grab active:cursor-grabbing transition-shadow hover:shadow-md ${
        isDragging ? 'shadow-lg ring-2 ring-blue-400' : ''
      } ${isDriver ? 'border-amber-400 bg-amber-50' : 'border-gray-200'}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {isDriver && <span className="text-amber-500">⭐</span>}
          <span className="font-medium text-gray-900">{instructor.name}</span>
          {isDriver && driveCount !== undefined && (
            <span className="text-xs text-gray-500">({driveCount})</span>
          )}
        </div>
        {booking?.lessonTime && (
          <span className="text-sm text-gray-600">{booking.lessonTime}</span>
        )}
      </div>
      {isDriver && (
        <div className="text-xs text-amber-600 mt-1">DRIVER</div>
      )}
      {!isDriver && home && (
        <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
          <span>🏠</span>
          <span>{home.name}</span>
        </div>
      )}
      {location && booking && (
        <div className="text-xs text-gray-500 mt-1">
          → {location.name}
        </div>
      )}
    </div>
  );
}
