import React, { useState } from "react";

import Swal from "sweetalert2";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Dropdown, DropdownMenu, DropdownToggle } from "reactstrap";

import { Icon } from "../../../../components/Component";
import UserAvatar from "../../../../components/user/UserAvatar";
import { useTheme, useThemeUpdate } from "../../../provider/Theme";
import { LinkItem, LinkList } from "../../../../components/links/Links";
import { logOut, selectCurrentUser } from "../../../../store/reducers/authSlice";

const User = () => {
  const user = useSelector(selectCurrentUser);
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const theme = useTheme();
  const themeUpdate = useThemeUpdate();
  const [open, setOpen] = useState(false);
  const toggle = () => {
    themeUpdate.sidebarHide();
    setOpen((prevState) => !prevState)
  };

  const handleLogout = (e) => {
    setOpen(false);
    e.preventDefault();

    Swal.fire({
      title: "Are you sure?",
      text: "Are you sure, you want to sign out?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, sign out!"
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(logOut());
        navigate('/', { replace: true });
      }
    });
  }

  return (
    <Dropdown isOpen={open} className="user-dropdown" toggle={toggle}>
      <DropdownToggle
        tag="a"
        href="#toggle"
        className="dropdown-toggle"
        onClick={(ev) => {
          ev.preventDefault();
        }}
      >
        {/* <UserAvatar icon="user-alt" className="sm" /> */}
        <div className="user-card sm">
          <div className="user-avatar">
            <span>AB</span>
          </div>
          <div className="user-info">
            <span className="lead-text">{user?.user_name}</span>
            <span className="sub-text">info@softnio.com</span>
          </div>
        </div>
      </DropdownToggle>
      <DropdownMenu end className="dropdown-menu-md dropdown-menu-s1">
        <div className="dropdown-inner user-card-wrap bg-lighter d-none d-md-block py-1">
          <div className="user-card sm">
            <div className="user-avatar">
              <span>AB</span>
            </div>
            <div className="user-info">
              <span className="lead-text">{user?.user_name}</span>
              <span className="sub-text">info@softnio.com</span>
              <span className="badge bg-outline-primary">{user?.user_role}</span>
            </div>
          </div>
        </div>
        <div className="dropdown-inner">
          <LinkList>
            <LinkItem link="/user-profile-regular" icon="user-alt" onClick={toggle}>
              View Profile
            </LinkItem>
            <LinkItem link="/user-profile-activity" icon="meter" onClick={toggle}>
              Package Usage
            </LinkItem>
            <LinkItem link="/user-profile-activity" icon="invest" onClick={toggle}>
              Subcription
            </LinkItem>
            <LinkItem link="/user-profile-setting" icon="setting-alt" onClick={toggle}>
              Account Setting
            </LinkItem>
            <li>
              <a className={`dark-switch ${theme.skin === 'dark' ? 'active' : ''}`} href="#"
                onClick={(ev) => {
                  ev.preventDefault();
                  themeUpdate.skin(theme.skin === 'dark' ? 'light' : 'dark');
                }}>
                {theme.skin === 'dark' ?
                  <><em className="icon ni ni-sun"></em><span>Light Mode</span></>
                  :
                  <><em className="icon ni ni-moon"></em><span>Dark Mode</span></>
                }
              </a>
            </li>
          </LinkList>
        </div>
        <div className="dropdown-inner">
          <LinkList on>
            <a href="#" onClick={handleLogout}>
              <Icon name="signout"></Icon>
              <span>Sign Out</span>
            </a>
          </LinkList>
        </div>
      </DropdownMenu>
    </Dropdown>
  );
};

export default User;
