import React, { useState } from 'react';
import { Nav, NavItem, NavLink } from 'reactstrap';
import { Icon } from '../../../../components/Component';
import classnames from 'classnames';

export default function NavTabs({ activeTab, toggleTab }) {

    return (
        <Nav tabs className="nav-tabs-mb-icon nav-tabs-card">
            <NavItem >
                <NavLink
                    tag="a"
                    href="#tab"
                    className={classnames({ active: activeTab === "tab-directorat" })}
                    onClick={(ev) => {
                        ev.preventDefault();
                        toggleTab("tab-directorat");
                    }}
                >
                    <Icon name="link-group"></Icon>
                    <span>Directorat</span>
                </NavLink>
            </NavItem>
            <NavItem >
                <NavLink
                    tag="a"
                    href="#tab"
                    className={classnames({ active: activeTab === "tab-branch" })}
                    onClick={(ev) => {
                        ev.preventDefault();
                        toggleTab("tab-branch");
                    }}
                >
                    <Icon name="network"></Icon>
                    <span>Branch</span>
                </NavLink>
            </NavItem>
            <NavItem >
                <NavLink
                    tag="a"
                    href="#tab"
                    className={classnames({ active: activeTab === "tab-position" })}
                    onClick={(ev) => {
                        ev.preventDefault();
                        toggleTab("tab-position");
                    }}
                >
                    <Icon name="arrow-up-round"></Icon>
                    <span>Job Title</span>
                </NavLink>
            </NavItem>
            <NavItem >
                <NavLink
                    tag="a"
                    href="#tab"
                    className={classnames({ active: activeTab === "tab-payroll" })}
                    onClick={(ev) => {
                        ev.preventDefault();
                        toggleTab("tab-payroll");
                    }}
                >
                    <Icon name="report-profit"></Icon>
                    <span>Payroll</span>
                </NavLink>
            </NavItem>
            <NavItem >
                <NavLink
                    tag="a"
                    href="#tab"
                    className={classnames({ active: activeTab === "tab-leave" })}
                    onClick={(ev) => {
                        ev.preventDefault();
                        toggleTab("tab-leave");
                    }}
                >
                    <Icon name="signout"></Icon>
                    <span>Leave</span>
                </NavLink>
            </NavItem>
            <NavItem >
                <NavLink
                    tag="a"
                    href="#tab"
                    className={classnames({ active: activeTab === "tab-reprimand" })}
                    onClick={(ev) => {
                        ev.preventDefault();
                        toggleTab("tab-reprimand");
                    }}
                >
                    <Icon name="alert"></Icon>
                    <span>Reprimand</span>
                </NavLink>
            </NavItem>
            {/* <NavItem >
                <NavLink
                    tag="a"
                    href="#tab"
                    className={classnames({ active: activeTab === "tab-contract" })}
                    onClick={(ev) => {
                        ev.preventDefault();
                        toggleTab("tab-contract");
                    }}
                >
                    <Icon name="file-docs"></Icon>
                    <span>Contract</span>
                </NavLink>
            </NavItem> */}
            <NavItem>
                <NavLink
                    tag="a"
                    href="#tab"
                    className={classnames({ active: activeTab === "tab-schedule" })}
                    onClick={(ev) => {
                        ev.preventDefault();
                        toggleTab("tab-schedule");
                    }}
                >
                    <Icon name="calendar"></Icon>
                    <span>Schedule</span>
                </NavLink>
            </NavItem>
            <NavItem >
                <NavLink
                    tag="a"
                    href="#tab"
                    className={classnames({ active: activeTab === "tab-contact" })}
                    onClick={(ev) => {
                        ev.preventDefault();
                        toggleTab("tab-contact");
                    }}
                >
                    <Icon name="user-circle"></Icon>
                    <span>Contacts</span>
                </NavLink>
            </NavItem>
        </Nav>
    )
}
