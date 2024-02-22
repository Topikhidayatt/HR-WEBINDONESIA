import React, { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "../store/reducers/authSlice";
import Error404 from "../features/error/404-modern";
import Login from "../features/authentication/Login";
import LayoutNoSidebar from "../layout/Index-nosidebar";
import UserProfile from "../features/user-manage/UserProfile";
import UserSetting from "../features/user-manage/UserSetting";
import UserActivity from "../features/user-manage/UserActivity";
import Notification from "../features/notification";
import Layout from "../layout/Index";
import AdminRoute from "./admin";
import BranchRoute from "./regional";
import ClientRoute from "./client";

const Pages = () => {
  const user = useSelector(selectCurrentUser);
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
      { user?.user_type === 'admin' && AdminRoute() }
      { user?.user_type === 'branch' && BranchRoute() }
      { user?.user_type === 'company' && ClientRoute() }

      {/* TEMPLATE */}

      <Route element={<Layout />}>
        <Route path="notifications" element={<Notification />}></Route>

        <Route path="user-profile" element={<UserProfile />}></Route>
        <Route path="user-activity" element={<UserActivity />}></Route>
        <Route path="user-setting" element={<UserSetting />}></Route>
        {/* <Route path="employee" element={<UserContactCard />}></Route> */}
      </Route >
    </Routes >
  );
};
export default Pages;
