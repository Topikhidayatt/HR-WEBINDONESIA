import React, { useEffect, useState } from "react";

import { Dropdown, DropdownMenu, DropdownToggle, Spinner } from "reactstrap";

import Icon from "../../../../components/icon/Icon";
import { formatNumber } from "../../../../utils/Utils";
import { useThemeUpdate } from "../../../provider/Theme";
import { useLazyDocumentGetBalanceQuery } from "../../../../features/hrms/document/document/documentApi";

const Balance = () => {
    const themeUpdate = useThemeUpdate();
    const [open, setOpen] = useState(false);
    const [balance, setBalance] = useState(null);

    const toggle = () => {
        themeUpdate.sidebarHide();
        setOpen((prevState) => !prevState)
    };

    const [getDocumentBalance, { isFetching }] = useLazyDocumentGetBalanceQuery();

    useEffect(() => {
        if (open) {
            const getData = async () => {
                const { data: balance } = await getDocumentBalance();
                setBalance(balance);
            }

            getData();
        } else {
            setBalance(null);
        }
    }, [open])

    return (
        <Dropdown isOpen={open} className="user-dropdown" toggle={toggle}>
            <DropdownToggle tag="a" className="dropdown-toggle nk-quick-nav-icon">
                <Icon name="wallet" />
            </DropdownToggle>
            <DropdownMenu end className="dropdown-menu-md dropdown-menu-s1">
                <div className="dropdown-head d-flex flex-column">
                    <span className="sub-title nk-dropdown-title fw-soft mb-3 ">Sign Balance</span>
                    <div className="fs-16px fw-bold text-center">
                        {/*  */}
                        {isFetching && <Spinner color="dark" size='sm' />}
                        {(balance && !isNaN(balance)) ? `${formatNumber(balance)} Stamp` : balance}
                    </div>
                </div>
            </DropdownMenu>
        </Dropdown>
    );
};

export default Balance;
