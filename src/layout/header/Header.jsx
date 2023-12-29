import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import classNames from "classnames";
import Toggle from "../sidebar/Toggle";
import User from "./dropdown/user/User";
import Notification from "./dropdown/notification/Notification";
import AppDropdown from "./dropdown/app/App";
import ChatDropdown from "./dropdown/chat/Chat";
import { RSelect, UserAvatar } from "../../components/Component";
import Icon from "../../components/icon/Icon";
import { UncontrolledDropdown, Dropdown, DropdownToggle, DropdownMenu, DropdownItem } from "reactstrap";
import { useSelector } from "react-redux";
import { useTheme, useThemeUpdate } from '../provider/Theme';

const Header = ({ fixed, className }) => {
  const { isOnline, setIsOnline } = useState(false);
  const location = useLocation();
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
              {/* <li className="">
                <div className="custom-control custom-control-sm custom-switch">
                  <input type="checkbox" className="custom-control-input" defaultChecked id="customSwitch2" />
                  <label className="custom-control-label" htmlFor="customSwitch2"> Offline </label>
                </div>
              </li>
              <li className="chats-dropdown hide-mb-xs">
                <a
                  href="#call"
                  onClick={(ev) => {
                    ev.preventDefault();
                  }}
                  className="btn btn-lg btn-icon btn-trigger"
                >
                  <Icon name="call"></Icon>
                </a>
              </li>
              <li className="chats-dropdown hide-mb-xs">
                <ChatDropdown />
              </li> */}
              <li className="notification-dropdown me-n1">
                <Notification />
              </li>
              <li className="list-apps-dropdown d-lg-none">
                <AppDropdown />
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
