import React, { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Appbar from "./appbar/Appbar";
import Sidebar from "./sidebar/Sidebar";
import Head from "./head/Head";
import Header from "./header/Header";
import Footer from "./footer/Footer";
import AppRoot from "./global/AppRoot";
import AppMain from "./global/AppMain";
import AppWrap from "./global/AppWrap";
import menu from "./menu/MenuData";
import { useSelector, useDispatch } from "react-redux";
import { setActiveMenu } from '../store/reducers/theme'
import classNames from "classnames";
import { selectCurrentToken } from "../store/reducers/authSlice";

const Layout = ({ title, app, ...props }) => {
  const dispatch = useDispatch();
  const hasToken = useSelector(selectCurrentToken);
  const navigate = useNavigate();
  useEffect(() => {
    if (!hasToken) {
      navigate('/', { replace: true });
    }
  }, [hasToken])

  const activeMenu = useSelector((state) => state.theme.activeMenu);

  const bodyClass = classNames({
    "nk-body no-touch nk-nio-theme": true,
  }, { "has-apps-sidebar has-sidebar": true });

  useEffect(() => {
    const body = document.querySelector('body');
    body.className = bodyClass;
  }, []);

  const defaultMenu = () => {
    if (activeMenu == null) {
      let getMenu = menu.find((item) => item.link === location.pathname);
      if (!getMenu) {
        menu.map((item) => {
          if (item?.subMenu) {
            const getSubMenu = item?.subMenu.find((item) => item.link === location.pathname);
            if (getSubMenu) {
              dispatch(setActiveMenu(item))
            }
          }
        })
      }
    }
  }

  useEffect(() => {
    defaultMenu();
  }, [activeMenu])

  return (
    <>
      <Head title={!title && 'Loading'} />
      <AppRoot className={!activeMenu?.sidebar && "npc-apps apps-only"}>
        <Appbar />
        <AppMain>
          {activeMenu?.sidebar && <Sidebar fixed />}
          <AppWrap>
            <Header fixed />
            <Outlet />
            {/* <Footer /> */}
          </AppWrap>
        </AppMain>
      </AppRoot>
    </>
  );
};
export default Layout;
