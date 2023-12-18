import React, { useEffect } from "react";
import LogoSmall from "../../images/logo-small.png";
import LogoDark from "../../images/logo-dark-small.png";
import SimpleBar from "simplebar-react";
import menu from "../menu/MenuData";
import classNames from "classnames";
import { Link, useLocation } from "react-router-dom";
import { Icon, TooltipComponent } from "../../components/Component";

import { useTheme } from '../provider/Theme';
import { useDispatch } from "react-redux";
import { setActiveMenu } from '../../store/reducers/theme'

const Appbar = () => {
  const location = useLocation();
  const theme = useTheme();
  const dispatch = useDispatch();

  let currentUrl;

  if (window.location.pathname !== undefined) {
    currentUrl = window.location.pathname;
  } else {
    currentUrl = null;
  }

  const appSidebarClass = classNames({
    "nk-apps-sidebar": true,
    [`is-light`]: theme.appbar === "white",
    [`is-${theme.appbar}`]: theme.appbar !== "white" && theme.appbar !== "light",
  });

  const menuClick = () => {
    const getMenu = menu.find((item) => item.link === location.pathname);
    dispatch(setActiveMenu(getMenu))
  }
  
  useEffect(() => {
    menuClick();
  }, [location.pathname])

  return (
    <div className={appSidebarClass}>
      <div className="nk-apps-brand">
        <Link to={`${import.meta.env.VITE_PUBLIC_URL}/`} className="logo-link">
          <img className="logo-light logo-img" src={LogoSmall} alt="logo" />
          <img className="logo-dark logo-img" src={LogoDark} alt="logo-dark" />
        </Link>
      </div>
      <div className="nk-sidebar-element">
        <div className="nk-sidebar-body">
          <SimpleBar className="nk-sidebar-content">
            <div className="nk-sidebar-menu">
              <ul className="nk-menu apps-menu">
                {menu.map((item, index) => {
                  return (
                    <React.Fragment key={index}>
                      {
                        item.divider && <li className="nk-menu-hr"></li>
                      }
                      <TooltipComponent id={"crm" + index} text={item.text} direction="right" />
                      <li
                        className={`nk-menu-item ${
                          currentUrl === import.meta.env.VITE_PUBLIC_URL + item.link ? "active current-page" : ""
                        }`}
                        key={index}
                        id={"crm" + index}
                      >
                        <Link to={`${import.meta.env.VITE_PUBLIC_URL + item.link}`} className="nk-menu-link" onClick={() => menuClick()}>
                          <span className="nk-menu-icon">
                            <Icon name={item.icon}></Icon>
                          </span>
                        </Link>
                      </li>
                    </React.Fragment>
                  );
                })}
                {/* <li className="nk-menu-hr"></li>
                <TooltipComponent id={"componentTooltip"} text="Go to component" direction="right" />
                <li
                  className={`nk-menu-item ${
                    currentUrl === import.meta.env.VITE_PUBLIC_URL + "/components" ? "active current-page" : ""
                  }`}
                  id="componentTooltip"
                >
                  <Link to={`${import.meta.env.VITE_PUBLIC_URL}/components`} className="nk-menu-link">
                    <span className="nk-menu-icon">
                      <Icon name="layers"></Icon>
                    </span>
                  </Link>
                </li> */}
              </ul>
            </div>
            <div className="nk-sidebar-footer">
              {/* <ul className="nk-menu">
                <TooltipComponent id={"settingsTooltip"} text="Settings" direction="right" />
                <li className="nk-menu-item" id="settingsTooltip">
                  <Link to={`${import.meta.env.VITE_PUBLIC_URL}/user-profile-setting`} className="nk-menu-link">
                    <span className="nk-menu-icon">
                      <Icon name="setting"></Icon>
                    </span>
                  </Link>
                </li>
              </ul> */}
            </div>
          </SimpleBar>
          {/* <UncontrolledDropdown className="nk-sidebar-profile nk-sidebar-profile-fixed" direction="right">
            <DropdownToggle
              tag="a"
              href="#toggle"
              className="dropdown-toggle"
              onClick={(ev) => {
                ev.preventDefault();
              }}
            >
              <UserAvatar text="AB" theme="blue" />
            </DropdownToggle>
            <DropdownMenu end className="dropdown-menu-md ms-4">
              <div className="dropdown-inner user-card-wrap bg-lighter d-none d-md-block">
                <div className="user-card sm">
                  <UserAvatar text="AB" theme="blue" />
                  <div className="user-info">
                    <span className="lead-text">Abu Bin Ishtiyak</span>
                    <span className="sub-text">info@softnio.com</span>
                  </div>
                </div>
              </div>
              <div className="dropdown-inner">
                <LinkList>
                  <LinkItem link="/user-profile-regular" icon="user-alt">
                    View Profile
                  </LinkItem>
                  <LinkItem link="/user-profile-setting" icon="setting-alt">
                    Account Setting
                  </LinkItem>
                  <LinkItem link="/user-profile-activity" icon="activity-alt">
                    Login Activity
                  </LinkItem>
                </LinkList>
              </div>
              <div className="dropdown-inner">
                <LinkList>
                  <a href={`${import.meta.env.VITE_PUBLIC_URL}/auth-login`}>
                    <Icon name="signout"></Icon>
                    <span>Sign Out</span>
                  </a>
                </LinkList>
              </div>
            </DropdownMenu>
          </UncontrolledDropdown> */}
        </div>
      </div>
    </div>
  );
};

export default Appbar;
