import React, { useLayoutEffect } from "react";

import { useSelector } from "react-redux";
import { Route, Routes, useLocation } from "react-router-dom";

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

const Pages = () => {
  const user = useSelector(selectCurrentUser);
  const location = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<LayoutNoSidebar />}>
          <Route index element={<Login />}></Route>
        </Route>

        <Route path="/payslip/:id" element={<LayoutNoSidebar />}>
          <Route index element={<h1>Hello World!</h1>}></Route>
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
