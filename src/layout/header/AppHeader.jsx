import React from "react";
import classNames from "classnames";
import Toggle from "../sidebar/Toggle";
import User from "./dropdown/user/User";
import Notification from "./dropdown/notification/Notification";
import ChatDropdown from "./dropdown/chat/Chat";
import AppDropdown from "./dropdown/app/App";
import { Icon } from "../../components/Component";
import { RSelect, UserAvatar } from "../../components/Component";
// import Icon from "../../components/icon/Icon";
import { UncontrolledDropdown, Dropdown, DropdownToggle, DropdownMenu, DropdownItem } from "reactstrap";

import { useTheme, useThemeUpdate } from '../provider/Theme';

const AppHeader = ({ fixed, className, app }) => {

  const theme = useTheme();
  const themeUpdate = useThemeUpdate();

  const headerClass = classNames({
    "nk-header": true,
    "nk-header-fixed": fixed,
    [`is-light`]: theme.header === "white",
    [`is-${theme.header}`]: theme.header !== "white" && theme.header !== "light",
    [`${className}`]: className,
  });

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

  return (
    <div className={headerClass}>
      <div className="container-fluid">
        <div className="nk-header-wrap">
          <div className="nk-menu-trigger d-xl-none ms-n1">
            <Toggle className="nk-nav-toggle nk-quick-nav-icon" icon="menu" click={themeUpdate.sidebarVisibility} />
          </div>
          <div className="" style={{ width: '220px' }} >
            <div className="form-group">
              <RSelect
              options={defaultOptions}
              defaultValue={defaultValue}
              onChange={(e) => console.log(e.value)}
              />
            </div>
            
            {/* <div className="nk-header-app-logo">
              <Icon name="dashlite" className="bg-purple-dim"></Icon>
            </div>
            <div className="nk-header-app-info">
              <span className="sub-text">ClickSales</span>
              <span className="lead-text">Dashboard</span>
            </div> */}
          </div>
          <div className="nk-header-menu is-light">
            <div className="nk-header-menu-inner">
              <UncontrolledDropdown>
                <DropdownToggle className="dropdown-toggle btn btn-icon btn-light">
                  <Icon name="more-h"></Icon>
                </DropdownToggle>
                <DropdownMenu end={true}>
                  <ul className="link-check">
                    <li>
                      <a href="#links" onClick={(ev) => ev.preventDefault()}>
                        <Icon name="plus-c" /> Add Project
                      </a>
                    </li>
                    <li>
                      <a href="#links" onClick={(ev) => ev.preventDefault()}>
                      <Icon name="grid" />Manage Project
                      </a>
                    </li>
                  </ul>
                </DropdownMenu>
              </UncontrolledDropdown>
              {/* <ul className="nk-menu nk-menu-main">
                <li
                  className={`nk-menu-item ${currentUrl === import.meta.env.VITE_PUBLIC_URL + "/" ? "active current-page" : ""}`}
                >
                  <Link to={`${import.meta.env.VITE_PUBLIC_URL}/`} className="nk-menu-link">
                    <span className="nk-menu-text">Overview</span>
                  </Link>
                </li>
                <li
                  className={`nk-menu-item ${
                    currentUrl === import.meta.env.VITE_PUBLIC_URL + "/components" ? "active current-page" : ""
                  }`}
                >
                  <Link to={`${import.meta.env.VITE_PUBLIC_URL}/components`} className="nk-menu-link">
                    <span className="nk-menu-text">Components</span>
                  </Link>
                </li>
              </ul> */}
            </div>
          </div>
          {/* <div className="nk-header-app-name">
            <div className="nk-header-app-logo">
              <Icon name={app.icon} className={app.theme}></Icon>
            </div>
            <div className="nk-header-app-info">
              <span className="sub-text">ClickSales</span>
              <span className="lead-text">{app.text}</span>
            </div>
          </div> */}
          <div className="nk-header-tools">
            <ul className="nk-quick-nav">
              <li className="">
                <div className="custom-control custom-control-sm custom-switch">
                  <input type="checkbox" className="custom-control-input" defaultChecked id="customSwitch2"/>
                  <label className="custom-control-label" htmlFor="customSwitch2"> Offline </label>
                </div>
              </li>
              <li className="chats-dropdown hide-mb-xs">
                <ChatDropdown />
              </li>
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
export default AppHeader;
