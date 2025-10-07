import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import DashboardPage from "./Components/pages/DashboardPage";
import TrackingPage from "./Components/pages/TrackingPage";

// Student modules
import StudentMain from "./Components/pages/students/StudentMain";
import StudentRegister from "./Components/pages/students/StudentRegister";
import ClassManagement from "./Components/pages/students/ClassManagement";
import StudentDeadline from "./Components/pages/students/StudentDeadline";
import StudentPayment from "./Components/pages/students/StudentPayment";
import StudentBook from "./Components/pages/students/StudentBook";
import StudentGraduated from "./Components/pages/students/StudentGraduated";

// Stock modules
import StockMain from "./Components/pages/stock/StockMain";
import Category from "./Components/pages/stock/Category";
import Product from "./Components/pages/stock/Product";
import Pos from "./Components/pages/stock/Pos";
import StockReport from "./Components/pages/stock/StockReport";

// Employee modules
import EmployeeMain from "./Components/pages/employees/EmployeeMain";
import EmployeeRegister from "./Components/pages/employees/EmployeeRegister";
import EmployeeAttendance from "./Components/pages/employees/EmployeeAttendance";
import EmployeeSalary from "./Components/pages/employees/EmployeeSalary";
import EmployeeSchedule from "./Components/pages/employees/EmployeeSchedule";

// Investment modules
import InvestmentMain from "./Components/pages/investment/InvestmentMain";
import Members from "./Components/pages/investment/Members";
import PayingOther from "./Components/pages/investment/PayingOther";
import PayingTable from "./Components/pages/investment/PayingTable";

// Reports modules
import ReportsMain from "./Components/pages/reports/ReportsMain";
import StudentReport from "./Components/pages/reports/StudentReport";
import FinanceReport from "./Components/pages/reports/FinanceReport";
import AttendanceReport from "./Components/pages/reports/AttendanceReport";
import BookReport from "./Components/pages/reports/BookReport";
import ReportsStock from "./Components/pages/reports/ReportsStock";

import LoginPage from "./Components/pages/auth/LoginPage";
import NotFound from "./Components/pages/NotFound";
import { useAuth } from "./Components/utils/authContext.jsx";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={(
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          )}
        >
          <Route index element={<DashboardPage />} />
          <Route path="tracking" element={<TrackingPage />} />

          {/* Student Routes */}
          <Route path="student" element={<StudentMain />} />
          <Route path="student/register" element={<StudentRegister />} />
          <Route path="student/class" element={<ClassManagement />} />
          <Route path="student/deadline" element={<StudentDeadline />} />
          <Route path="student/payment" element={<StudentPayment />} />
          <Route path="student/book" element={<StudentBook />} />
          <Route path="student/graduated" element={<StudentGraduated />} />

          {/* Stock Routes */}
          <Route path="stock" element={<StockMain />} />
          <Route path="stock/category" element={<Category />} />
          <Route path="stock/product" element={<Product />} />
          <Route path="stock/pos" element={<Pos />} />
          <Route path="stock/report" element={<StockReport />} />

          {/* Employee Routes */}
          <Route path="employee" element={<EmployeeMain />} />
          <Route path="employee/register" element={<EmployeeRegister />} />
          <Route path="employee/attendance" element={<EmployeeAttendance />} />
          <Route path="employee/salary" element={<EmployeeSalary />} />
          <Route path="employee/schedule" element={<EmployeeSchedule />} />

          {/* Investment Routes */}
          <Route path="investment" element={<InvestmentMain />} />
          <Route path="investment/members" element={<Members />} />
          <Route path="investment/paying-other" element={<PayingOther />} />
          <Route path="investment/paying-table" element={<PayingTable />} />

          {/* Reports Routes */}
          <Route path="reports" element={<ReportsMain />} />
          <Route path="reports/student" element={<StudentReport />} />
          <Route path="reports/finance" element={<FinanceReport />} />
          <Route path="reports/attendance" element={<AttendanceReport />} />
          <Route path="reports/book" element={<BookReport />} />
          <Route path="reports/stock" element={<ReportsStock />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
