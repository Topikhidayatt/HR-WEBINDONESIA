import React, { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "../store/reducers/authSlice";
import Error404 from "../features/error/404-modern";
import Login from "../features/authentication/Login";
import LayoutNoSidebar from "../layout/Index-nosidebar";
import UserProfileRegular from "../pages/pre-built/user-manage/UserProfileRegular";
import UserProfileSetting from "../pages/pre-built/user-manage/UserProfileSetting";
import UserProfileNotification from "../pages/pre-built/user-manage/UserProfileNotification";
import UserProfileActivity from "../pages/pre-built/user-manage/UserProfileActivity";
import KycDetailsRegular from "../pages/pre-built/kyc-list-regular/kycDetailsRegular";
import Notification from "../features/notification/Inbox";
import Layout from "../layout/Index";
import HrmsRoute from "./hrms";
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
      { user.user_type === 'admin' && HrmsRoute() }
      { user.user_type === 'branch' && BranchRoute() }
      { user.user_type === 'client' && ClientRoute() }

      {/* TEMPLATE */}

      <Route element={<Layout />}>
        <Route path="notifications" element={<Notification />}></Route>

        <Route path="kyc-details-regular/:kycId" element={<KycDetailsRegular />}></Route>
        <Route path="user-profile-notification" element={<UserProfileNotification />} ></Route>
        <Route path="user-profile-regular" element={<UserProfileRegular />}></Route>
        <Route path="user-profile-activity" element={<UserProfileActivity />}></Route>
        <Route path="user-profile-setting" element={<UserProfileSetting />}></Route>
        {/* <Route path="employee" element={<UserContactCard />}></Route> */}
      </Route >
    </Routes >
  );
};
export default Pages;
