import { Instructor, DriveCount } from '../../types';

interface DriveCountBarProps {
  instructors: Instructor[];
  driveCounts: DriveCount[];
  month: string;
}

export function DriveCountBar({ instructors, driveCounts, month }: DriveCountBarProps) {
  const drivers = instructors.filter((i) => i.canDrive);

  const driverCounts = drivers
    .map((driver) => {
      const dc = driveCounts.find(
        (d) => d.instructorId === driver.id && d.month === month
      );
      return {
        instructor: driver,
        count: dc?.count ?? 0,
      };
    })
    .sort((a, b) => a.count - b.count);

  const maxCount = Math.max(...driverCounts.map((d) => d.count), 1);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h4 className="text-sm font-medium text-gray-700 mb-3">
        Drives ({month}):
      </h4>
      <div className="flex flex-wrap gap-3">
        {driverCounts.map(({ instructor, count }) => (
          <div key={instructor.id} className="flex items-center gap-2">
            <span className="text-sm text-gray-700">{instructor.name}</span>
            <span className="text-sm font-medium text-gray-900">{count}</span>
            <div className="flex gap-0.5">
              {Array.from({ length: Math.ceil(count / 2) }).map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 bg-blue-500 rounded-sm"
                  style={{
                    opacity: 0.4 + (count / maxCount) * 0.6,
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
