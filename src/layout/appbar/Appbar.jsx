import React, { useEffect } from "react";

import classNames from "classnames";
import SimpleBar from "simplebar-react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";

import { useTheme } from '../provider/Theme';
import LogoSmall from "@images/marshr-small.png";
import LogoDark from "@images/marshr-small.png";
import { Icon, TooltipComponent } from "../../components/Component";
import { selectCurrentRoleMenu, setActiveMenu } from '../../store/reducers/theme';
import { memoizedUserSelector } from '../../store/reducers/authSlice';

const Appbar = () => {
  const location = useLocation();
  const theme = useTheme();
  const dispatch = useDispatch();
  const roleMenu = useSelector(selectCurrentRoleMenu);
  const user = useSelector(memoizedUserSelector);
  const appSidebarClass = classNames({
    "nk-apps-sidebar": true,
    [`is-light`]: theme.appbar === "white",
    [`is-${theme.appbar}`]: theme.appbar !== "white" && theme.appbar !== "light",
  });

  const menuClick = () => {
    const getMenu = roleMenu.find((item) => item.link === location.pathname);
    if (!getMenu) {
      roleMenu.map((item) => {
        if (item?.subMenu) {
          const getSubMenu = item?.subMenu.find((item) => item.link === location.pathname);
          if (getSubMenu) {
            dispatch(setActiveMenu(item))
          }
        }
      })
    } else {
      dispatch(setActiveMenu(getMenu))
    }
  }

  useEffect(() => {
    menuClick();
  }, [location.pathname])

  return (
    <div className={appSidebarClass}>
      <div className="nk-apps-brand">
        <Link to={`/`} className="logo-link">
          <img className="logo-light logo-img" src={LogoSmall} alt="logo" />
          <img className="logo-dark logo-img" src={LogoDark} alt="logo-dark" />
        </Link>
      </div>
      <div className="nk-sidebar-element">
        <div className="nk-sidebar-body">
          <SimpleBar className="nk-sidebar-content">
            <div className="nk-sidebar-menu">
              <ul className="nk-menu apps-menu">
                {roleMenu?.map((item, index) => {
                  // Check if the submenu in the item is available in user.privileges
                  const hasSubMenuPrivileges = item.subMenu?.some(subItem => user.privileges.includes(subItem.privilege));

                  // Find the first submenu item that the user has access to
                  const firstAccessibleSubMenu = item.subMenu?.find(subItem => user.privileges.includes(subItem.privilege)) ?? item;

                  return (
                    (item?.user_role === user?.user_role || user?.privileges.includes(item?.privilege) || hasSubMenuPrivileges) && (
                      <React.Fragment key={index}>
                        {item.divider && <li className="nk-menu-hr"></li>}
                        <TooltipComponent id={"crm" + index} text={item.text} direction="right" />
                        <li
                          className={`nk-menu-item ${location.pathname.includes(item.groupMenu + '/') || location.pathname === item.link
                            ? "active current-page"
                            : ""
                            }`}
                          key={index}
                          id={"crm" + index}
                        >
                          <Link to={firstAccessibleSubMenu.link} className="nk-menu-link" onClick={() => menuClick()}>
                            <span className="nk-menu-icon">
                              <Icon name={item.icon}></Icon>
                            </span>
                          </Link>
                        </li>
                      </React.Fragment>
                    )
                  );
                })}
              </ul>
            </div>
          </SimpleBar>
        </div>
      </div>
    </div>
  );
};

export default Appbar;
