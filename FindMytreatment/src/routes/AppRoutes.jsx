import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Auth from '../pages/Auth';
import AddHospital from '../pages/AddHospital';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/add-hospital" element={<AddHospital />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
