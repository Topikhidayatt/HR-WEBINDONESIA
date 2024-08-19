import React, { useLayoutEffect } from "react";

import { useSelector } from "react-redux";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";

import AdminRoute from "./admin";
import ClientRoute from "./client";
import Layout from "../layout/Index";
import BranchRoute from "./regional";
import Inbox from "../features/hrms/inbox";
import Login from "../features/authentication/Login";
import LayoutNoSidebar from "../layout/Index-nosidebar";
import ErrorBoundary from "../features/error/ErrorBoundary";
import UserProfile from "../features/user-manage/UserProfile";
import UserSetting from "../features/user-manage/UserSetting";
import { selectCurrentUser } from "../store/reducers/authSlice";
import UserActivity from "../features/user-manage/UserActivity";
import Payslip from "../features/public/Payslip";

const Pages = () => {
  const user = useSelector(selectCurrentUser);
  const location = useLocation();
  const navigate = useNavigate();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  const onClose = () => {
    if (window.history?.length && window.history.length > 1) {
      navigate(-1);
    } else {
      window.close();
    }
  }

  return (
    <ErrorBoundary onClose={onClose}>
      <Routes>
        <Route path="/" element={<LayoutNoSidebar />}>
          <Route index element={<Login />}></Route>
        </Route>

        <Route path="/payslip/:id" >
          <Route index element={<Payslip />}></Route>
        </Route>

        {user?.user_type === 'admin' && AdminRoute()}
        {user?.user_type === 'branch' && BranchRoute()}
        {user?.user_type === 'company' && ClientRoute()}

        {/* TEMPLATE */}
        <Route element={<Layout />}>
          <Route path="inbox" element={<Inbox />} />

          <Route path="user-profile" element={<UserProfile />}></Route>
          <Route path="user-activity" element={<UserActivity />}></Route>
          <Route path="user-setting" element={<UserSetting />}></Route>
        </Route>
      </Routes>
    </ErrorBoundary>
  );
};
export default Pages;
