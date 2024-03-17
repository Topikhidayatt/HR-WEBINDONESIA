import React from "react";

import classNames from "classnames";
import { Link } from 'react-router-dom';
import { useSelector } from "react-redux";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useNavigate } from 'react-router';

import Toggle from "../sidebar/Toggle";
import User from "./dropdown/user/User";
import Balance from "./dropdown/balance";
import Birthday from "./dropdown/birthday";
import Announce from "./dropdown/announce";
import Icon from "../../components/icon/Icon";
import Icon from "../../components/icon/Icon";
import { setActiveMenu } from '../../store/reducers/theme'
import { useTheme, useThemeUpdate } from '../provider/Theme';
import { useTheme, useThemeUpdate } from '../provider/Theme';
import Notification from "./dropdown/notification/Notification";

const Header = ({ fixed, className }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const themeUpdate = useThemeUpdate();
  const headerClass = classNames({
    "nk-header": true,
    "nk-header-fixed": fixed,
    [`is-light`]: theme.header === "white",
    [`is-${theme.header}`]: theme.header !== "white" && theme.header !== "light",
    [`${className}`]: className,
  });
  let currentUrl;

  if (window.location.pathname !== undefined) {
    currentUrl = window.location.pathname;
  } else {
    currentUrl = null;
  }

  const getActiveMenu = useSelector((state) => state.theme.activeMenu)

  return (
    <div className={headerClass}>
      <div className="container-fluid">
        <div className="nk-header-wrap">
          {(getActiveMenu?.subMenu && getActiveMenu?.subMenu.length > 0) && <div className="nk-menu-trigger d-xl-none ms-n1">
            <Toggle className="nk-nav-toggle nk-quick-nav-icon" icon="menu" click={themeUpdate.sidebarVisibility} />
          </div>}

          <div className="nk-header-app-logo">
            <Icon name="dashlite" className="bg-purple-dim"></Icon>
          </div>
          <div className="nk-header-app-info">
            <span className="sub-text">MARS-HR</span>
            <span className="lead-text">{getActiveMenu?.text}</span>
          </div>
          <div className="nk-header-menu is-light">
            <div className="nk-header-menu-inner">
            </div>
          </div>
          <div className="nk-header-tools">
            <ul className="nk-quick-nav">
              {window.location.pathname == '/hr/documents/view' && (
                <li className="notification-dropdown me-n1">
                  <Balance />
                </li>
              )}
              <li className="notification-dropdown me-n1">
                <Link onClick={(e) => {
                  e.preventDefault();
                  navigate('/inbox');
                  dispatch(setActiveMenu('/inbox'))
                }}
                className="nk-quick-nav-icon"
                >
                <div className="icon-status icon-status-info">
                    <Icon name="mail" />
                </div>
                </Link>
              </li>
              <li className="user-dropdown">
                <User />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Header;
