import "./App.css";
import Login from "./Login";
import { BrowserRouter, Routes, Route, Outlet, useNavigate } from "react-router-dom";
import Signup from "./Signup";
import Home from "./Home";
import Sidebar from "./components/ui/Sidebar.component";
import Header from "./components/ui/Header.component";
import InformationPage from "./pages/Information.page";
import AddInformationPage from "./pages/AddInformation.page";
import EditInformation from "./pages/editinformation";
import DetailPage from "./pages/Detail";
import EditDetail from "./pages/editdetail";

import AdminOnly from "./AdminOnly";
import UserOnly from "./UserOnly";
import AdminSidebar from "./components/admin/Sidebar.component";
import AdminHeader from "./components/admin/Header.component";
import AdminHome from "./AdminHome";
import StaffPage from "./components/admin/staff.component";
import AddStaffPage from "./components/admin/AddStaff.component";
import RegionPage from "./components/admin/region.component";
import EditStaff from "./components/admin/editstaff.component";


const AppLayout = () => {
  return (
    <div className="d-flex">
      <Sidebar />

      <div className="flex-grow-1">
        <Header />
        <div className="p-4">
          <Outlet />
        </div>
      </div>

    </div>
  );
};
const AdminLayout = () => {
  return (
    <div className="d-flex">
      <AdminSidebar />

      <div className="flex-grow-1">
        <AdminHeader />
        <div className="p-4">
          <Outlet />
        </div>
      </div>

    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages (NO sidebar/navbar) */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected/App pages (WITH sidebar/navbar) */}
        <Route element={<UserOnly />}>
          <Route element={<AppLayout />}>
            <Route path="/home" element={<Home />} />
            <Route path="/detail" element={<DetailPage />} />
            <Route path="/detail/edit/:id" element={<EditDetail />} />
            <Route path="/information" element={<InformationPage />} />
            <Route path="/information/add" element={<AddInformationPage />} />
            <Route path="/information/edit/:id" element={<EditInformation />} />


          </Route>
        </Route>
        <Route element={<AdminOnly />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminHome />} />
            {/* <Route path="/detail" element={<DetailPage />} /> */}
            <Route path="/staff" element={<StaffPage />} />
            <Route path="/staff/add" element={<AddStaffPage />} />
            <Route path="/staff/edit/:id" element={<EditStaff />} />
            <Route path="/region" element={<RegionPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
