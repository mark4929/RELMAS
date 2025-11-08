import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import PrivateRoute from './utils/PrivateRoute';
import ServicesList from './pages/ServicesList';
import AddService from './pages/AddService';
import EditService from './pages/EditService';
import Estimate from './pages/Estimate';
import BookService from './pages/BookService';
import ClientBookings from './pages/ClientBookings';
import MoverBookings from './pages/MoverBookings';
import AdminDashboard from './pages/AdminDashboard';
import MoverDashboard from './pages/MoverDashboard';
import ClientDashboard from './pages/ClientDashboard';
import ServiceReviews from './pages/ServiceReviews';


const App = () => {
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<PrivateRoute user={user}><Profile /></PrivateRoute>} />
        <Route path="/services" element={<ServicesList user={user} />} />
        <Route path="/services/add" element={<PrivateRoute user={user}><AddService /></PrivateRoute>} />
        <Route path="/services/edit/:id" element={<PrivateRoute user={user}><EditService /></PrivateRoute>} />
        <Route path="/estimate" element={<Estimate />} />
        <Route path="/services/book/:id" element={<PrivateRoute user={user}><BookService /></PrivateRoute>} />
        <Route path="/my-bookings" element={<PrivateRoute user={user}><ClientBookings /></PrivateRoute>} />
        <Route path="/assigned-bookings" element={<PrivateRoute user={user}><MoverBookings /></PrivateRoute>} />
        <Route path="/dashboard/admin" element={<PrivateRoute user={user}><AdminDashboard /></PrivateRoute>} />
        <Route path="/dashboard/mover" element={<PrivateRoute user={user}><MoverDashboard /></PrivateRoute>} />
        <Route path="/dashboard/client" element={<PrivateRoute user={user}><ClientDashboard /></PrivateRoute>} />
        <Route path="/services/:id/reviews" element={<ServiceReviews user={user} />} />

      </Routes>
    </BrowserRouter>
  );
};

export default App;
