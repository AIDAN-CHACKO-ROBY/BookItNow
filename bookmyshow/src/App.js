import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Registration from "./pages/Registration";

import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import SeatSelection from "./pages/SeatSelection";
import Payment from "./pages/Payment";
import BookingConfirmation from "./pages/BookingConfirmation";
import BookingHistory from "./pages/BookingHistory";
import EventBooking from "./pages/EventBooking";
import Ticket from "./pages/Ticket";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AddMovie from "./pages/admin/AddMovie";
import EditMovie from "./pages/admin/EditMovie";
import AddEvent from "./pages/admin/AddEvents";
import EditEvent from "./pages/admin/EditEvent"; // ✅ NEW

export default function App() {
  const [userRole, setUserRole] = useState(null);

  return (
    <>
      <Navbar userRole={userRole} setUserRole={setUserRole} />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login setUserRole={setUserRole} />} />
        <Route path="/register" element={<Registration />} />

        <Route
          path="/home"
          element={
            <ProtectedRoute userRole={userRole}>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/movie/:id"
          element={
            <ProtectedRoute userRole={userRole}>
              <MovieDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/seats/:movieId/:theatre/:time"
          element={
            <ProtectedRoute userRole={userRole}>
              <SeatSelection />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment"
          element={
            <ProtectedRoute userRole={userRole}>
              <Payment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/confirm"
          element={
            <ProtectedRoute userRole={userRole}>
              <BookingConfirmation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/bookings"
          element={
            <ProtectedRoute userRole={userRole}>
              <BookingHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/event/:id"
          element={
            <ProtectedRoute userRole={userRole}>
              <EventBooking />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ticket"
          element={
            <ProtectedRoute userRole={userRole}>
              <Ticket />
            </ProtectedRoute>
          }
        />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            userRole === "admin" ? <AdminDashboard /> : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/add"
          element={
            userRole === "admin" ? <AddMovie /> : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/edit/:id"
          element={
            userRole === "admin" ? <EditMovie /> : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/add-event"
          element={
            userRole === "admin" ? <AddEvent /> : <Navigate to="/" />
          }
        />

        {/* ✅ NEW EVENT EDIT ROUTE */}
        <Route
          path="/admin/edit-event/:id"
          element={
            userRole === "admin" ? <EditEvent /> : <Navigate to="/" />
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}
