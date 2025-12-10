import { useApp } from './store/AppContext';
import { Navigation } from './components/common/Navigation';
import { CalendarScreen } from './components/calendar/CalendarScreen';
import { ShuttlePlanner } from './components/shuttle/ShuttlePlanner';
import { SettingsScreen } from './components/settings/SettingsScreen';

function App() {
  const { state } = useApp();
  const { currentScreen } = state;

  return (
    <div className="min-h-screen bg-gray-100">
      {currentScreen !== 'shuttle' && <Navigation />}
      {currentScreen === 'calendar' && <CalendarScreen />}
      {currentScreen === 'shuttle' && <ShuttlePlanner />}
      {currentScreen === 'settings' && <SettingsScreen />}
    </div>
  );
}

export default App;
