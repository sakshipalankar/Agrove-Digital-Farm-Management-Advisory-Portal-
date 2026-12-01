import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Landing from "./pages/Landing";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

import Fields from "./pages/Fields";
import AddField from "./pages/AddField";
import FieldDetails from "./pages/FieldDetails";
import EditField from "./pages/EditField";

import Activities from "./pages/Activities";
import AddActivity from "./pages/AddActivity";
import EditActivity from "./pages/EditActivity";
import EditProfile from "./pages/EditProfile";
import ChangePassword from "./pages/ChangePassword";
import Timeline from "./pages/Timeline";
import Advisory from "./pages/Advisory";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Landing */}
        <Route path="/" element={<Landing />} />

        {/* Authentication */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />

        {/* Profile */}
        <Route
          path="/profile"
          element={
            <Layout>
              <Profile />
            </Layout>
          }
        />

        <Route
          path="/edit-profile"
          element={
            <Layout>
              <EditProfile />
            </Layout>
          }
        />

        <Route
          path="/change-password"
          element={
            <Layout>
              <ChangePassword />
            </Layout>
          }
        />

        {/* Fields */}
        <Route
          path="/fields"
          element={
            <Layout>
              <Fields />
            </Layout>
          }
        />

        <Route
          path="/add-field"
          element={
            <Layout>
              <AddField />
            </Layout>
          }
        />

        <Route
          path="/field-details"
          element={
            <Layout>
              <FieldDetails />
            </Layout>
          }
        />

        <Route
          path="/edit-field"
          element={
            <Layout>
              <EditField />
            </Layout>
          }
        />

        {/* Activities */}
        <Route
          path="/activities"
          element={
            <Layout>
              <Activities />
            </Layout>
          }
        />

        <Route
          path="/add-activity"
          element={
            <Layout>
              <AddActivity />
            </Layout>
          }
        />

        <Route
          path="/edit-activity"
          element={
            <Layout>
              <EditActivity />
            </Layout>
          }
        />

        {/* Timeline */}
        <Route
          path="/timeline"
          element={
            <Layout>
              <Timeline />
            </Layout>
          }
        />

        {/* Advisory */}
        <Route
          path="/advisory"
          element={
            <Layout>
              <Advisory />
            </Layout>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;