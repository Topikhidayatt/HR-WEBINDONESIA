import React, { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Error404 from "../features/error/404-modern";
import Login from "../features/authentication/Login";
import LayoutNoSidebar from "../layout/Index-nosidebar";
import HrmsRoute from "./hrms";

const Pages = () => {
  const location = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <Routes>
      // ? Public Routes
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
