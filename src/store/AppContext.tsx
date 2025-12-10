import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import {
  Home,
  Location,
  Instructor,
  Vehicle,
  Booking,
  DriveCount,
  DailyPlan,
  Screen,
} from '../types';
import {
  initialHomes,
  initialLocations,
  initialVehicles,
  initialInstructors,
  initialBookings,
  initialDriveCounts,
} from '../data/initialData';

interface AppState {
  homes: Home[];
  locations: Location[];
  instructors: Instructor[];
  vehicles: Vehicle[];
  bookings: Booking[];
  driveCounts: DriveCount[];
  dailyPlans: DailyPlan[];
  selectedDate: string;
  currentScreen: Screen;
}

type Action =
  | { type: 'SET_HOMES'; payload: Home[] }
  | { type: 'ADD_HOME'; payload: Home }
  | { type: 'UPDATE_HOME'; payload: Home }
  | { type: 'DELETE_HOME'; payload: string }
  | { type: 'SET_LOCATIONS'; payload: Location[] }
  | { type: 'ADD_LOCATION'; payload: Location }
  | { type: 'UPDATE_LOCATION'; payload: Location }
  | { type: 'DELETE_LOCATION'; payload: string }
  | { type: 'SET_INSTRUCTORS'; payload: Instructor[] }
  | { type: 'ADD_INSTRUCTOR'; payload: Instructor }
  | { type: 'UPDATE_INSTRUCTOR'; payload: Instructor }
  | { type: 'DELETE_INSTRUCTOR'; payload: string }
  | { type: 'SET_VEHICLES'; payload: Vehicle[] }
  | { type: 'ADD_VEHICLE'; payload: Vehicle }
  | { type: 'UPDATE_VEHICLE'; payload: Vehicle }
  | { type: 'DELETE_VEHICLE'; payload: string }
  | { type: 'SET_BOOKINGS'; payload: Booking[] }
  | { type: 'ADD_BOOKING'; payload: Booking }
  | { type: 'UPDATE_BOOKING'; payload: Booking }
  | { type: 'DELETE_BOOKING'; payload: string }
  | { type: 'SET_DRIVE_COUNTS'; payload: DriveCount[] }
  | { type: 'INCREMENT_DRIVE_COUNT'; payload: { instructorId: string; month: string } }
  | { type: 'SET_DAILY_PLANS'; payload: DailyPlan[] }
  | { type: 'SAVE_DAILY_PLAN'; payload: DailyPlan }
  | { type: 'SET_SELECTED_DATE'; payload: string }
  | { type: 'SET_CURRENT_SCREEN'; payload: Screen }
  | { type: 'LOAD_STATE'; payload: Partial<AppState> };

const STORAGE_KEY = 'ski-shuttle-optimizer';

function loadFromStorage(): Partial<AppState> | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load from localStorage:', e);
  }
  return null;
}

function saveToStorage(state: AppState) {
  try {
    const { currentScreen, ...toSave } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

function getInitialState(): AppState {
  const stored = loadFromStorage();
  const today = new Date().toISOString().split('T')[0];

  return {
    homes: stored?.homes ?? initialHomes,
    locations: stored?.locations ?? initialLocations,
    instructors: stored?.instructors ?? initialInstructors,
    vehicles: stored?.vehicles ?? initialVehicles,
    bookings: stored?.bookings ?? initialBookings,
    driveCounts: stored?.driveCounts ?? initialDriveCounts,
    dailyPlans: stored?.dailyPlans ?? [],
    selectedDate: stored?.selectedDate ?? today,
    currentScreen: 'calendar',
  };
}

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_HOMES':
      return { ...state, homes: action.payload };
    case 'ADD_HOME':
      return { ...state, homes: [...state.homes, action.payload] };
    case 'UPDATE_HOME':
      return {
        ...state,
        homes: state.homes.map((h) => (h.id === action.payload.id ? action.payload : h)),
      };
    case 'DELETE_HOME':
      return { ...state, homes: state.homes.filter((h) => h.id !== action.payload) };

    case 'SET_LOCATIONS':
      return { ...state, locations: action.payload };
    case 'ADD_LOCATION':
      return { ...state, locations: [...state.locations, action.payload] };
    case 'UPDATE_LOCATION':
      return {
        ...state,
        locations: state.locations.map((l) => (l.id === action.payload.id ? action.payload : l)),
      };
    case 'DELETE_LOCATION':
      return { ...state, locations: state.locations.filter((l) => l.id !== action.payload) };

    case 'SET_INSTRUCTORS':
      return { ...state, instructors: action.payload };
    case 'ADD_INSTRUCTOR':
      return { ...state, instructors: [...state.instructors, action.payload] };
    case 'UPDATE_INSTRUCTOR':
      return {
        ...state,
        instructors: state.instructors.map((i) =>
          i.id === action.payload.id ? action.payload : i
        ),
      };
    case 'DELETE_INSTRUCTOR':
      return { ...state, instructors: state.instructors.filter((i) => i.id !== action.payload) };

    case 'SET_VEHICLES':
      return { ...state, vehicles: action.payload };
    case 'ADD_VEHICLE':
      return { ...state, vehicles: [...state.vehicles, action.payload] };
    case 'UPDATE_VEHICLE':
      return {
        ...state,
        vehicles: state.vehicles.map((v) => (v.id === action.payload.id ? action.payload : v)),
      };
    case 'DELETE_VEHICLE':
      return { ...state, vehicles: state.vehicles.filter((v) => v.id !== action.payload) };

    case 'SET_BOOKINGS':
      return { ...state, bookings: action.payload };
    case 'ADD_BOOKING':
      return { ...state, bookings: [...state.bookings, action.payload] };
    case 'UPDATE_BOOKING':
      return {
        ...state,
        bookings: state.bookings.map((b) => (b.id === action.payload.id ? action.payload : b)),
      };
    case 'DELETE_BOOKING':
      return { ...state, bookings: state.bookings.filter((b) => b.id !== action.payload) };

    case 'SET_DRIVE_COUNTS':
      return { ...state, driveCounts: action.payload };
    case 'INCREMENT_DRIVE_COUNT': {
      const { instructorId, month } = action.payload;
      const existing = state.driveCounts.find(
        (dc) => dc.instructorId === instructorId && dc.month === month
      );
      if (existing) {
        return {
          ...state,
          driveCounts: state.driveCounts.map((dc) =>
            dc.instructorId === instructorId && dc.month === month
              ? { ...dc, count: dc.count + 1 }
              : dc
          ),
        };
      }
      return {
        ...state,
        driveCounts: [...state.driveCounts, { instructorId, month, count: 1 }],
      };
    }

    case 'SET_DAILY_PLANS':
      return { ...state, dailyPlans: action.payload };
    case 'SAVE_DAILY_PLAN': {
      const existingIndex = state.dailyPlans.findIndex((p) => p.date === action.payload.date);
      if (existingIndex >= 0) {
        const updated = [...state.dailyPlans];
        updated[existingIndex] = action.payload;
        return { ...state, dailyPlans: updated };
      }
      return { ...state, dailyPlans: [...state.dailyPlans, action.payload] };
    }

    case 'SET_SELECTED_DATE':
      return { ...state, selectedDate: action.payload };
    case 'SET_CURRENT_SCREEN':
      return { ...state, currentScreen: action.payload };

    case 'LOAD_STATE':
      return { ...state, ...action.payload };

    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, undefined, getInitialState);

  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
