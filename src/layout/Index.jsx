import React, { useEffect, useState } from "react";

import classNames from "classnames";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import Head from "./head/Head";
import adminMenu from "./menu/adminMenu";
import Appbar from "./appbar/Appbar";
import Header from "./header/Header";
import Footer from "./footer/Footer";
import AppRoot from "./global/AppRoot";
import AppMain from "./global/AppMain";
import AppWrap from "./global/AppWrap";
import Sidebar from "./sidebar/Sidebar";
import clientMenu from "./menu/clientMenu";
import regionalMenu from "./menu/regionalMenu";
import { headerMenu } from "./header/MenuData";
import { selectCurrentToken, selectCurrentUser } from "../store/reducers/authSlice";
import { selectCurrentRoleMenu, setActiveMenu, setRoleMenu } from '../store/reducers/theme'
import { useTheme } from "./provider/Theme";

const Layout = ({ title, app, ...props }) => {
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const roleMenu = useSelector(selectCurrentRoleMenu);
  const hasToken = useSelector(selectCurrentToken);
  const navigate = useNavigate();
  const theme = useTheme();

  // Check Login First
  useEffect(() => {
    if (!hasToken) {
      navigate('/', { replace: true });
    }
  }, [hasToken])

  // Set Role Menu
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
      let getMenu = roleMenu.find((item) => location.pathname.includes(item.link));
      if (!getMenu) {
        roleMenu.map((item) => {
          if (item?.subMenu) {
            const getSubMenu = item?.subMenu.find((item) => location.pathname.includes(item.link));
            if (getSubMenu) {
              dispatch(setActiveMenu(item))
            }
          }
        })
      } else {
        dispatch(setActiveMenu(getMenu))
      }
    }
  }

  useEffect(() => {
    defaultMenu();
  }, [activeMenu, roleMenu])

  useEffect(() => {
    if (roleMenu.length < 1) {
      if (user?.user_type == 'company') {
        dispatch(setRoleMenu(clientMenu));
      } else if (user?.user_type == 'branch') {
        dispatch(setRoleMenu(regionalMenu));
      } else {
        dispatch(setRoleMenu(adminMenu));
      }
    }
  }, []);

  return (
    <>
      <Head title={!title && 'Loading'} />
      <AppRoot className={!activeMenu?.sidebar && "npc-apps apps-only"}>
        {/* <Appbar /> */}
        <AppMain>
          {(activeMenu?.sidebar || theme.sidebarMobile) && <Sidebar fixed />}
          <AppWrap>
            <Header fixed menuData={headerMenu} />
            <div style={{ padding: '0.5rem' }}>
              <Outlet />
            </div>
            <Footer />
          </AppWrap>
        </AppMain>
      </AppRoot>
    </>
  );
};
export default Layout;
