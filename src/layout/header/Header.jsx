import React, { useEffect, useState } from "react";
import classNames from "classnames";

import Toggle from "../sidebar/Toggle";
import Logo from "../logo/Logo";
import MenuHeader from "../menu/MenuHeader";
import Notification from "./dropdown/notification/Notification";
import LanguageHead from "./dropdown/language/Language";
import User from "./dropdown/user/User";
import { useTheme, useThemeUpdate } from "../provider/Theme";

const Header = ({ fixed, className, menuData = [] }) => {
  const [offset, setOffset] = useState(0);
  const theme = useTheme();
  const themeUpdate = useThemeUpdate();

  const headerClass = classNames({
    "nk-header": true,
    "nk-header-fixed": fixed,
    "has-fixed": true,
    ["is-light"]: theme.header === "white",
    [`is-${theme.header}`]: theme.header !== "white" && theme.header !== "light",
    [`${className}`]: className,
  });

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.pageYOffset);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={headerClass}>
      <div className=" bg-white">
        <div className="nk-header-wrap">
          <div className="nk-menu-trigger d-xl-none ms-n1">
            <Toggle
              className="nk-nav-toggle nk-quick-nav-icon d-xl-none ms-n1 me-3"
              icon="menu"
              click={themeUpdate.sidebarVisibility}
            />
          </div>
          <div className="nk-header-brand d-xl-none">
            <Logo />
          </div>
          <div className="nk-header-menu is-light">
            <div className="nk-header-menu-inner">
              <MenuHeader data={menuData} />
            </div>
          </div>
          <div className="nk-header-tools">
            <ul className="nk-quick-nav">
              <li className="notification-dropdown me-n1">
                <Notification />
              </li>
              <li className="language-dropdown d-none d-sm-block me-n1">
                {/* <LanguageHead /> */}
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
