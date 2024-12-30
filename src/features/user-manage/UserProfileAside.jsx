import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Icon, UserAvatar } from "../../components/Component";
import { findUpper } from "../../utils/utils";
import { memoizedUserSelector } from "../../store/reducers/authSlice";
import { useSelector } from "react-redux";

const UserProfileAside = ({ updateSm, sm }) => {
    const user = useSelector(memoizedUserSelector);

    useEffect(() => {
        sm ? document.body.classList.add("toggle-shown") : document.body.classList.remove("toggle-shown");
    }, [sm])

    return (
        <div className="card-inner-group">
            <div className="card-inner">
                <div className="user-card">
                    <UserAvatar className="sq" text={findUpper(user?.user_name)} theme="primary" />
                    <div className="user-info">
                        <span className="lead-text">{user?.user_name}</span>
                        <span className="sub-text">{user?.user_account}</span>
                    </div>
                    {/* <div className="user-action">
                        <UncontrolledDropdown>
                            <DropdownToggle tag="a" className="btn btn-icon btn-trigger me-n2">
                                <Icon name="more-v"></Icon>
                            </DropdownToggle>
                            <DropdownMenu end>
                                <ul className="link-list-opt no-bdr">
                                    <li>
                                        <DropdownItem
                                            tag="a"
                                            href="#dropdownitem"
                                            onClick={(ev) => {
                                                ev.preventDefault();
                                            }}
                                        >
                                            <Icon name="camera-fill"></Icon>
                                            <span>Change Photo</span>
                                        </DropdownItem>
                                    </li>
                                    <li>
                                        <DropdownItem
                                            tag="a"
                                            href="#dropdownitem"
                                            onClick={(ev) => {
                                                ev.preventDefault();
                                            }}
                                        >
                                            <Icon name="edit-fill"></Icon>
                                            <span>Update Profile</span>
                                        </DropdownItem>
                                    </li>
                                </ul>
                            </DropdownMenu>
                        </UncontrolledDropdown>
                    </div> */}
                </div>
            </div>
            <div className="card-inner p-0">
                <ul className="link-list-menu">
                    <li onClick={() => updateSm(false)}>
                        <Link
                            to={`/user-profile`}
                            className={
                                window.location.pathname === `/user-profile` ? "active" : ""
                            }
                        >
                            <Icon name="user-fill-c"></Icon>
                            <span>Account Detail</span>
                        </Link>
                    </li>
                    {/* <li onClick={() => updateSm(false)}>
                        <Link
                            to={`/user-activity`}
                            className={
                                window.location.pathname === `/user-activity` ? "active" : ""
                            }
                        >
                            <Icon name="activity-round-fill"></Icon>
                            <span>Account Activity</span>
                        </Link>
                    </li> */}
                    <li onClick={() => updateSm(false)}>
                        <Link
                            to={`/user-setting`}
                            className={
                                window.location.pathname === `/user-setting` ? "active" : ""
                            }
                        >
                            <Icon name="lock-alt-fill"></Icon>
                            <span>Account Setting</span>
                        </Link>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default UserProfileAside;
