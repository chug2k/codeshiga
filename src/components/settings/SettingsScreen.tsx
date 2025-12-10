import { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { generateId } from '../../utils/autoAssign';
import { Instructor, Vehicle, Home, Location } from '../../types';

type EditingItem = {
  type: 'instructor' | 'vehicle' | 'home' | 'location';
  item?: Instructor | Vehicle | Home | Location;
};

export function SettingsScreen() {
  const { state, dispatch } = useApp();
  const { instructors, vehicles, homes, locations } = state;

  const [editing, setEditing] = useState<EditingItem | null>(null);

  // Instructor form state
  const [instructorForm, setInstructorForm] = useState({
    name: '',
    phone: '',
    homeId: homes[0]?.id || '',
    canDrive: false,
  });

  // Vehicle form state
  const [vehicleForm, setVehicleForm] = useState({
    name: '',
    capacity: 8,
  });

  // Simple name form state (for homes and locations)
  const [nameForm, setNameForm] = useState('');

  const openInstructorForm = (instructor?: Instructor) => {
    if (instructor) {
      setInstructorForm({
        name: instructor.name,
        phone: instructor.phone,
        homeId: instructor.homeId,
        canDrive: instructor.canDrive,
      });
      setEditing({ type: 'instructor', item: instructor });
    } else {
      setInstructorForm({ name: '', phone: '', homeId: homes[0]?.id || '', canDrive: false });
      setEditing({ type: 'instructor' });
    }
  };

  const openVehicleForm = (vehicle?: Vehicle) => {
    if (vehicle) {
      setVehicleForm({ name: vehicle.name, capacity: vehicle.capacity });
      setEditing({ type: 'vehicle', item: vehicle });
    } else {
      setVehicleForm({ name: '', capacity: 8 });
      setEditing({ type: 'vehicle' });
    }
  };

  const openHomeForm = (home?: Home) => {
    setNameForm(home?.name || '');
    setEditing({ type: 'home', item: home });
  };

  const openLocationForm = (location?: Location) => {
    setNameForm(location?.name || '');
    setEditing({ type: 'location', item: location });
  };

  const handleSaveInstructor = () => {
    if (!instructorForm.name.trim()) return;
    if (editing?.item) {
      dispatch({
        type: 'UPDATE_INSTRUCTOR',
        payload: { id: (editing.item as Instructor).id, ...instructorForm },
      });
    } else {
      dispatch({
        type: 'ADD_INSTRUCTOR',
        payload: { id: `inst-${generateId()}`, ...instructorForm },
      });
    }
    setEditing(null);
  };

  const handleSaveVehicle = () => {
    if (!vehicleForm.name.trim()) return;
    if (editing?.item) {
      dispatch({
        type: 'UPDATE_VEHICLE',
        payload: { id: (editing.item as Vehicle).id, ...vehicleForm },
      });
    } else {
      dispatch({
        type: 'ADD_VEHICLE',
        payload: { id: `veh-${generateId()}`, ...vehicleForm },
      });
    }
    setEditing(null);
  };

  const handleSaveHome = () => {
    if (!nameForm.trim()) return;
    if (editing?.item) {
      dispatch({
        type: 'UPDATE_HOME',
        payload: { id: (editing.item as Home).id, name: nameForm },
      });
    } else {
      dispatch({
        type: 'ADD_HOME',
        payload: { id: `home-${generateId()}`, name: nameForm },
      });
    }
    setEditing(null);
  };

  const handleSaveLocation = () => {
    if (!nameForm.trim()) return;
    if (editing?.item) {
      dispatch({
        type: 'UPDATE_LOCATION',
        payload: { id: (editing.item as Location).id, name: nameForm },
      });
    } else {
      dispatch({
        type: 'ADD_LOCATION',
        payload: { id: `loc-${generateId()}`, name: nameForm },
      });
    }
    setEditing(null);
  };

  const handleDelete = (type: string, id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    switch (type) {
      case 'instructor':
        dispatch({ type: 'DELETE_INSTRUCTOR', payload: id });
        break;
      case 'vehicle':
        dispatch({ type: 'DELETE_VEHICLE', payload: id });
        break;
      case 'home':
        dispatch({ type: 'DELETE_HOME', payload: id });
        break;
      case 'location':
        dispatch({ type: 'DELETE_LOCATION', payload: id });
        break;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>

      {/* Instructors Section */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Instructors</h2>
          <button
            onClick={() => openInstructorForm()}
            className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            + Add
          </button>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-100">
          {instructors.map((instructor) => {
            const home = homes.find((h) => h.id === instructor.homeId);
            return (
              <div key={instructor.id} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <span className="font-medium w-24">{instructor.name}</span>
                  <span className="text-sm text-gray-600 w-28">{home?.name}</span>
                  {instructor.canDrive && (
                    <span className="text-sm text-blue-600">🚐 Can drive</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openInstructorForm(instructor)}
                    className="text-gray-400 hover:text-blue-600"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete('instructor', instructor.id)}
                    className="text-gray-400 hover:text-red-600"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Vehicles Section */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Vehicles</h2>
          <button
            onClick={() => openVehicleForm()}
            className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            + Add
          </button>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-100">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <span className="font-medium w-32">{vehicle.name}</span>
                <span className="text-sm text-gray-600">{vehicle.capacity} seats</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => openVehicleForm(vehicle)}
                  className="text-gray-400 hover:text-blue-600"
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDelete('vehicle', vehicle.id)}
                  className="text-gray-400 hover:text-red-600"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Homes Section */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Homes</h2>
          <button
            onClick={() => openHomeForm()}
            className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            + Add
          </button>
        </div>
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 flex flex-wrap gap-4">
            {homes.map((home) => (
              <div
                key={home.id}
                className="px-4 py-2 bg-gray-50 rounded-lg flex items-center gap-2 group"
              >
                <span>{home.name}</span>
                <button
                  onClick={() => openHomeForm(home)}
                  className="text-gray-400 hover:text-blue-600 opacity-0 group-hover:opacity-100"
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDelete('home', home.id)}
                  className="text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Lesson Locations</h2>
          <button
            onClick={() => openLocationForm()}
            className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            + Add
          </button>
        </div>
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 flex flex-wrap gap-4">
            {locations.map((location) => (
              <div
                key={location.id}
                className="px-4 py-2 bg-gray-50 rounded-lg flex items-center gap-2 group"
              >
                <span>{location.name}</span>
                <button
                  onClick={() => openLocationForm(location)}
                  className="text-gray-400 hover:text-blue-600 opacity-0 group-hover:opacity-100"
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDelete('location', location.id)}
                  className="text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                {editing.item ? 'Edit' : 'Add'}{' '}
                {editing.type.charAt(0).toUpperCase() + editing.type.slice(1)}
              </h2>
              <button
                onClick={() => setEditing(null)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ✕
              </button>
            </div>

            <div className="p-4 space-y-4">
              {editing.type === 'instructor' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={instructorForm.name}
                      onChange={(e) =>
                        setInstructorForm({ ...instructorForm, name: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone
                    </label>
                    <input
                      type="text"
                      value={instructorForm.phone}
                      onChange={(e) =>
                        setInstructorForm({ ...instructorForm, phone: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Home
                    </label>
                    <select
                      value={instructorForm.homeId}
                      onChange={(e) =>
                        setInstructorForm({ ...instructorForm, homeId: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      {homes.map((home) => (
                        <option key={home.id} value={home.id}>
                          {home.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="canDrive"
                      checked={instructorForm.canDrive}
                      onChange={(e) =>
                        setInstructorForm({ ...instructorForm, canDrive: e.target.checked })
                      }
                      className="w-4 h-4"
                    />
                    <label htmlFor="canDrive" className="text-sm text-gray-700">
                      Can drive
                    </label>
                  </div>
                </>
              )}

              {editing.type === 'vehicle' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={vehicleForm.name}
                      onChange={(e) =>
                        setVehicleForm({ ...vehicleForm, name: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Capacity
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={vehicleForm.capacity}
                      onChange={(e) =>
                        setVehicleForm({ ...vehicleForm, capacity: parseInt(e.target.value) || 1 })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </>
              )}

              {(editing.type === 'home' || editing.type === 'location') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={nameForm}
                    onChange={(e) => setNameForm(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setEditing(null)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (editing.type === 'instructor') handleSaveInstructor();
                    else if (editing.type === 'vehicle') handleSaveVehicle();
                    else if (editing.type === 'home') handleSaveHome();
                    else if (editing.type === 'location') handleSaveLocation();
                  }}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
