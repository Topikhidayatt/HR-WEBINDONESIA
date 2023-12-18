import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Head from "./head/Head";
import classNames from "classnames";

const Layout = ({title, ...props}) => {

  const bodyClass = classNames({
    "nk-body no-touch nk-nio-theme": true,
  }, {"has-apps-sidebar has-sidebar": false});
  
  useEffect(() => {
    const body = document.querySelector('body');
    body.className = bodyClass;
  }, []);

  return (
    <>
      <Head title={!title && 'Loading'} />
      <div className="nk-app-root">
        <div className="nk-wrap nk-wrap-nosidebar">
          <div className="nk-content">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
};
export default Layout;
