import React, { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Homepage from "../features/dashboard/Homepage";
import DashboardPrincipal from "../features/dashboard/Principal";
import DashboardEmployee from "../features/dashboard/Employee";
import DashboardAttendance from "../features/dashboard/Attendance";
import DashboardPayroll from "../features/dashboard/Payroll";

import ProjectCardPage from "../pages/pre-built/projects/ProjectCard";
import ProjectListPage from "../pages/pre-built/projects/ProjectList";
// import UserContactCard from "../pages/pre-built/user-manage/UserContactCard";
import EmployeeList from "../features/employee";
import EmployeeContract from "../features/employee/contract";
import EmployeeUpdate from "../features/employee/update";
import ScheduleList from "../features/data-list/ScheduleList";
import OvertimeList from "../features/overtime";
import LeaveList from "../features/leave";
import PermitList from "../features/data-list/PermitList";

import UserProfileRegular from "../pages/pre-built/user-manage/UserProfileRegular";
import UserProfileSetting from "../pages/pre-built/user-manage/UserProfileSetting";
import UserProfileNotification from "../pages/pre-built/user-manage/UserProfileNotification";
import UserProfileActivity from "../pages/pre-built/user-manage/UserProfileActivity";
import KycDetailsRegular from "../pages/pre-built/kyc-list-regular/kycDetailsRegular";
import Notification from "../features/notification/Inbox";

import Error404 from "../features/error/404-modern";

import Login from "../features/authentication/Login";

import Layout from "../layout/Index";
import LayoutNoSidebar from "../layout/Index-nosidebar";
import LayoutApp from "../layout/Index-app";
import HrmsRoute from "./hrms";

const Pages = () => {
  const location = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <Routes>
      <Route path="/" element={<LayoutNoSidebar />}>
        <Route index element={<Login />}></Route>
        <Route path="errors">
        <Route path="404" element={<Error404 />}></Route>
        </Route>
      </Route>
      {HrmsRoute()}
    </Routes >
  );
};
export default Pages;
