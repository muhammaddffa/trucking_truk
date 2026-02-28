import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DashboardPage } from './pages/Dashboard';
import { VehiclesPage } from './pages/Vehicles';
import { FuelManagementPage } from './pages/FuelManagement';
import { TripTrackingPage } from './pages/TripTracking';
import { MaintenancePage } from './pages/Maintenance';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/vehicles" element={<VehiclesPage />} />
        <Route path="/fuel" element={<FuelManagementPage />} />
        <Route path="/tracking" element={<TripTrackingPage />} />
        <Route path="/maintenance" element={<MaintenancePage />} />
      </Routes>
    </Router>
  );
}

export default App;