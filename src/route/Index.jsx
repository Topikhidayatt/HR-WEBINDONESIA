import React, { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { UserContextProvider } from "../pages/pre-built/user-manage/UserContext";

import Homepage from "../features/dashboard/Homepage";
import DashboardPrincipal from "../features/dashboard/Principal";
import DashboardEmployee from "../features/dashboard/Employee";
import DashboardAttendance from "../features/dashboard/Attendance";
import DashboardPayroll from "../features/dashboard/Payroll";

import ProjectCardPage from "../pages/pre-built/projects/ProjectCard";
import ProjectListPage from "../pages/pre-built/projects/ProjectList";
// import UserContactCard from "../pages/pre-built/user-manage/UserContactCard";
import EmployeeList from "../features/user-manage/EmployeeList";
import ScheduleList from "../features/user-manage/ScheduleList";
import OvertimeList from "../features/user-manage/OvertimeList";
import LeaveList from "../features/user-manage/LeaveList";
import PermitList from "../features/user-manage/PermitList";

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

const Pages = () => {
  const location = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <Routes>
      {/* No Authorization */}
      <Route path="/" element={<LayoutNoSidebar />}>
        <Route index element={<Login />}></Route>
        <Route path="errors">
          <Route path="404" element={<Error404 />}></Route>
        </Route>
      </Route>

      {/* Authorized User */}
      <Route path="/" element={<Layout />}>
        {/* Dashboard */}
        <Route path="dashboard" element={<Homepage />}></Route>
        <Route path="dashboard">
          <Route path="employee" element={<DashboardEmployee />}></Route>
          <Route path="principal" element={<DashboardPrincipal />}></Route>
          <Route path="attendance" element={<DashboardAttendance />}></Route>
          <Route path="payroll" element={<DashboardPayroll />}></Route>
        </Route>

        <Route path="principal">
          <Route path="company" element={<ProjectListPage />}></Route>
          <Route path="overtime" element={<ProjectListPage />}></Route>
          <Route path="appraisal" element={<ProjectListPage />}></Route>
        </Route>

        <Route path="appraisal-template" element={<ProjectCardPage />}></Route>

        <Route path="recruitment">
          <Route path="request-employee" element={<ProjectListPage />}></Route>
          <Route path="candidate" element={<ProjectListPage />}></Route>
          <Route path="pra-pegawai" element={<ProjectListPage />}></Route>
        </Route>
        <Route path="hr">
          <Route path="employee" element={<EmployeeList />}></Route>
          <Route path="employee-contract" element={<EmployeeList />}></Route>
          <Route path="employee-update" element={<EmployeeList />}></Route>
          <Route path="employee-location" element={<EmployeeList />}></Route>
          <Route path="employee-change" element={<EmployeeList />}></Route>
          <Route path="loan-reimburse" element={<EmployeeList />}></Route>
          <Route path="schedule" element={<ScheduleList />}></Route>
          <Route path="overtime" element={<OvertimeList />}></Route>
          <Route path="leave" element={<LeaveList />}></Route>
          <Route path="permit" element={<PermitList />}></Route>
          <Route path="documents" element={<ProjectListPage />}></Route>
          <Route path="appraisal" element={<ProjectListPage />}></Route>
          <Route path="assets" element={<PermitList />}></Route>
          <Route path="announce" element={<PermitList />}></Route>
          <Route path="todo" element={<PermitList />}></Route>
          <Route path="ticket-support" element={<PermitList />}></Route>
          <Route path="survey" element={<PermitList />}></Route>
          <Route path="non-active" element={<PermitList />}></Route>
        </Route>

        <Route path="grading">
          <Route path="promotion" element={<EmployeeList />}></Route>
          <Route path="rotation" element={<ScheduleList />}></Route>
          <Route path="demotion" element={<OvertimeList />}></Route>
        </Route>

        <Route path="payroll">
          <Route path="commission-benefit" element={<EmployeeList />}></Route>
          <Route path="attendance" element={<EmployeeList />}></Route>
          <Route path="pra-invoice" element={<EmployeeList />}></Route>
          <Route path="invoice" element={<EmployeeList />}></Route>
          <Route path="recapitulation" element={<ScheduleList />}></Route>
          <Route path="payslip" element={<OvertimeList />}></Route>
          <Route path="pph21" element={<OvertimeList />}></Route>
        </Route>

        <Route path="job">
          <Route path="applicants" element={<EmployeeList />}></Route>
          <Route path="vacancy" element={<ScheduleList />}></Route>
        </Route>

        <Route path="report">
          <Route path="recruitment" element={<EmployeeList />}></Route>
          <Route path="employee" element={<ScheduleList />}></Route>
          <Route path="payroll" element={<OvertimeList />}></Route>
          <Route path="pph21" element={<OvertimeList />}></Route>
          <Route path="tax-piece" element={<OvertimeList />}></Route>
        </Route>

        <Route path="notifications" element={<Notification />}></Route>

        {/* TEMPLATE */}

        <Route path="kyc-details-regular/:kycId" element={<KycDetailsRegular />}></Route>
        <Route path="user-profile-notification" element={<UserProfileNotification />} ></Route>
        <Route path="user-profile-regular" element={<UserProfileRegular />}></Route>
        <Route path="user-profile-activity" element={<UserProfileActivity />}></Route>
        <Route path="user-profile-setting" element={<UserProfileSetting />}></Route>
        {/* <Route path="employee" element={<UserContactCard />}></Route> */}
      </Route>
    </Routes >
  );
};
export default Pages;
