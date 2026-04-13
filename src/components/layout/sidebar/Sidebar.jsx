import React, { useMemo } from "react";
import classNames from "classnames";
import SimpleBar from "simplebar-react";
import { useSelector } from "react-redux";

import Menu from "../menu/Menu";
import { memoizedUserSelector } from "@store/reducers/authSlice";
import { selectCurrentRoleMenu } from "@store/reducers/theme";
import { useTheme, useThemeUpdate } from "../provider/Theme";

const transformSidebarMenu = (items = [], privileges = [], role, isChild = false) => {
  const result = [];

  items.forEach((item) => {
    const roleMatch = !item?.user_role || item.user_role === role;
    const privilegeMatch = !item?.privilege || privileges.includes(item.privilege);
    const children = transformSidebarMenu(item?.subMenu || [], privileges, role, true);

    if (!roleMatch && !privilegeMatch && children.length === 0) {
      return;
    }

    if (!isChild && item?.sidebar && children.length > 0) {
      result.push({ heading: item.text });
      result.push(...children);
      return;
    }

    const entry = {
      icon: item?.icon,
      text: item?.text,
      badge: item?.badge,
      newTab: item?.newTab,
      subMenu: children,
    };

    entry.link = children.length > 0 ? undefined : item?.link;

    if (!entry.link && entry.subMenu.length === 0) {
      return;
    }

    result.push(entry);
  });

  return result;
};

const Sidebar = ({ fixed, className }) => {
  const theme = useTheme();
  const themeUpdate = useThemeUpdate();
  const roleMenu = useSelector(selectCurrentRoleMenu);
  const user = useSelector(memoizedUserSelector);
  const privileges = user?.privileges || [];

  const menuData = useMemo(
    () => transformSidebarMenu(roleMenu, privileges, user?.user_role),
    [roleMenu, privileges, user?.user_role]
  );

  const classes = classNames({
    "nk-sidebar": true,
    "nk-sidebar-fixed": fixed,
    "nk-sidebar-active": theme.sidebarVisibility,
    "nk-sidebar-mobile": theme.sidebarMobile,
    [`is-light`]: theme.sidebar === "white",
    [`is-${theme.sidebar}`]: theme.sidebar !== "white" && theme.sidebar !== "light",
    [`${className}`]: className,
  });
  return (
    <>
      <div className={classes}>
        <SimpleBar className="nk-sidebar-inner">
          <Menu data={menuData} />
        </SimpleBar>
      </div>
      {theme.sidebarVisibility && (
        <div onClick={themeUpdate.sidebarVisibility} className="nk-sidebar-overlay"></div>
      )}
    </>
  );
};
export default Sidebar;
