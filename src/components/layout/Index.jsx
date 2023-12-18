import React, {useEffect} from "react";
import { Outlet } from "react-router-dom";
import Appbar from "./appbar/Appbar";
import Sidebar from "./sidebar/Sidebar";
import Head from "./head/Head";
import Header from "./header/Header";
import Footer from "./footer/Footer";
import AppRoot from "./global/AppRoot";
import AppMain from "./global/AppMain";
import AppWrap from "./global/AppWrap";
import classNames from "classnames";

const Layout = ({title, app, ...props}) => {  

  const bodyClass = classNames({
    "nk-body no-touch nk-nio-theme": true,
  }, {"has-apps-sidebar has-sidebar": true});
  
  useEffect(() => {
    const body = document.querySelector('body');
    body.className = bodyClass;
  }, []);

  
  return (
      <>
        <Head title={!title && 'Loading'} />
        <AppRoot>fdfssfdsdf
          <Appbar />
          <AppMain>
            <Sidebar fixed />
            <AppWrap>
              <Header fixed />
              <Outlet />
              <Footer />
            </AppWrap>
          </AppMain>
        </AppRoot>
      </>
  );
};
export default Layout;
