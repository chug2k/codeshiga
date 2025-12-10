import { useApp } from '../../store/AppContext';
import { Screen } from '../../types';

export function Navigation() {
  const { state, dispatch } = useApp();

  const tabs: { id: Screen; label: string }[] = [
    { id: 'calendar', label: 'Calendar' },
    { id: 'settings', label: 'Settings' },
  ];

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <h1 className="text-lg font-semibold text-gray-900">Ski Shuttle</h1>
          <div className="flex space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => dispatch({ type: 'SET_CURRENT_SCREEN', payload: tab.id })}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  state.currentScreen === tab.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
