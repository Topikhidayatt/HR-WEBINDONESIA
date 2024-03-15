import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import classNames from "classnames";
import Toggle from "../sidebar/Toggle";
import User from "./dropdown/user/User";
import Notification from "./dropdown/notification/Notification";
import Birthday from "./dropdown/birthday";
import Announce from "./dropdown/announce";
import AppDropdown from "./dropdown/app/App";
import Icon from "../../components/icon/Icon";
import { useSelector } from "react-redux";
import { useTheme, useThemeUpdate } from '../provider/Theme';
import { Dropdown, DropdownToggle } from "reactstrap";

const Header = ({ fixed, className }) => {
  const theme = useTheme();
  const themeUpdate = useThemeUpdate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => { setDropdownOpen(!dropdownOpen) };
  const headerClass = classNames({
    "nk-header": true,
    "nk-header-fixed": fixed,
    [`is-light`]: theme.header === "white",
    [`is-${theme.header}`]: theme.header !== "white" && theme.header !== "light",
    [`${className}`]: className,
  });
  let currentUrl;

  const defaultOptions = [
    {
      label: "Projects",
      options: [
        { value: "1", label: "Main Project", default: true },
        { value: "2", label: "Booking Hotel" },
        { value: "3", label: "Traveling Campaign" },
      ],
    }
  ];
  const defaultValue = defaultOptions[0].options.find((item) => item.default);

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
              {window.location.pathname == 'hr/documents/view' && (
                <></>
              )}
              <li className="notification-dropdown me-n1">
                <Birthday />
              </li>
              <li className="notification-dropdown me-n1">
                <Notification />
              </li>
              <li className="notification-dropdown me-n1">
                <Announce />
              </li>
              {/* <li className="list-apps-dropdown d-lg-none">
                <AppDropdown />
              </li> */}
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
