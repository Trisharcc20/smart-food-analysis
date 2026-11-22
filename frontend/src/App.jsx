import { Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/layout/AppShell.jsx';
import DashboardPage from './features/dashboard/pages/DashboardPage.jsx';
import FoodExplorerPage from './features/foods/pages/FoodExplorerPage.jsx';
import FeaturePage from './components/ui/FeaturePage.jsx';
import { featurePages } from './config/featurePages.js';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/foods" element={<FoodExplorerPage />} />
        {featurePages.map((page) => (
          <Route key={page.path} path={page.path} element={<FeaturePage title={page.title} description={page.description} />} />
        ))}
        <Route path="*" element={<FeaturePage title="Page not found" description="Choose a section from the navigation menu." />} />
      </Route>
    </Routes>
  );
}
