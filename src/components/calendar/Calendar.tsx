import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  format,
  isSameMonth,
  isSameDay,
  parseISO,
  addMonths,
  subMonths,
} from 'date-fns';
import { useApp } from '../../store/AppContext';

interface CalendarProps {
  onDateSelect: (date: string) => void;
}

export function Calendar({ onDateSelect }: CalendarProps) {
  const { state, dispatch } = useApp();
  const { selectedDate, bookings } = state;

  const currentDate = parseISO(selectedDate);
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days: Date[] = [];
  let day = startDate;
  while (day <= endDate) {
    days.push(day);
    day = addDays(day, 1);
  }

  const goToPrevMonth = () => {
    const newDate = subMonths(currentDate, 1);
    dispatch({ type: 'SET_SELECTED_DATE', payload: format(newDate, 'yyyy-MM-dd') });
  };

  const goToNextMonth = () => {
    const newDate = addMonths(currentDate, 1);
    dispatch({ type: 'SET_SELECTED_DATE', payload: format(newDate, 'yyyy-MM-dd') });
  };

  const getBookingsForDate = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return bookings.filter((b) => b.date === dateStr);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <button
          onClick={goToPrevMonth}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          ←
        </button>
        <h2 className="text-lg font-semibold text-gray-900">
          {format(currentDate, 'MMMM yyyy')}
        </h2>
        <button
          onClick={goToNextMonth}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          →
        </button>
      </div>

      <div className="grid grid-cols-7">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((dayName) => (
          <div
            key={dayName}
            className="p-2 text-center text-sm font-medium text-gray-600 border-b border-gray-200"
          >
            {dayName}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {days.map((day, idx) => {
          const dateStr = format(day, 'yyyy-MM-dd');
          const isSelected = isSameDay(day, currentDate);
          const isCurrentMonth = isSameMonth(day, monthStart);
          const dayBookings = getBookingsForDate(day);
          const hasBookings = dayBookings.length > 0;

          return (
            <button
              key={idx}
              onClick={() => onDateSelect(dateStr)}
              className={`p-2 min-h-[60px] border-b border-r border-gray-100 text-left transition-colors ${
                isSelected
                  ? 'bg-blue-50 ring-2 ring-inset ring-blue-500'
                  : 'hover:bg-gray-50'
              } ${!isCurrentMonth ? 'text-gray-400' : ''}`}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`text-sm ${
                    isSelected ? 'font-bold text-blue-700' : 'font-medium'
                  }`}
                >
                  {format(day, 'd')}
                </span>
                {hasBookings && (
                  <span className="w-2 h-2 bg-blue-500 rounded-full" />
                )}
              </div>
              {hasBookings && (
                <div className="text-xs text-gray-500 mt-1">
                  {dayBookings.length} booking{dayBookings.length > 1 ? 's' : ''}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
