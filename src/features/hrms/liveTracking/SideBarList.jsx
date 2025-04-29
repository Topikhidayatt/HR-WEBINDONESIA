import React, { useState } from "react";

import moment from "moment";
import SimpleBar from "simplebar-react";
import DatePicker from "react-datepicker";
import { Dropdown, DropdownToggle, Input } from "reactstrap";

import { findUpper } from "../../../utils/utils";
import { Icon, UserAvatar } from "../../../components/Component";

const SideBarList = ({
    filterSearchChanges,
    date,
    trackings,
    isFetching,
    filters,
    setDate,
    zoomToMarker,
    filterSearch,
    setModalFilter,
    modalFilter
}) => {
    const [searchTerm, setSearchTerm] = useState(filterSearch);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        filterSearchChanges(e);
    }

    return (
        <SimpleBar className="nk-chat-aside-body border-right border-left mt-4">
            <div className="nk-chat-aside-search">
                <div className="form-group d-flex justify-content-between">
                    <div className="form-control-wrap flex-grow-1">
                        <div className="form-icon form-icon-left">
                            <Icon name="search"></Icon>
                        </div>
                        <Input
                            type="text"
                            placeholder="Search by Name or NIP"
                            onChange={handleSearchChange}
                            value={searchTerm}
                        />
                    </div>
                    <Dropdown isOpen={false} toggle={() => setModalFilter(!modalFilter)}>
                        <DropdownToggle color="light" className="btn-icon ms-2">
                            <Icon name="filter-fill"></Icon>
                            {(filters?.company || filters?.group || filters?.branch.length > 0 || filters?.positions.length > 0) && (
                                <div className="position-absolute bg-primary rounded-circle" style={{ width: '8px', height: '8px', top: '5px', right: '5px' }}></div>
                            )}
                        </DropdownToggle>
                    </Dropdown>
                </div>
                <DatePicker
                    selected={date}
                    className="form-control date-picker text-center"
                    placeholderText="Enter Birth Date"
                    onChange={(val) => setDate(val)}
                    dateFormat={"dd MMMM y"}
                    maxDate={new Date()}
                    minDate={moment().subtract(56, 'year').toDate()}
                    showMonthDropdown
                    showYearDropdown
                    scrollableYearDropdown
                    dropdownMode="select"
                />
            </div>
            <div className="nk-chat-list">
                <h6 className="title overline-title-alt">Tracked Employees</h6>
                {isFetching ? (
                    <div className="text-center d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : (
                    trackings.length > 0 ? (
                        trackings.map((item, index) => {
                            const isDisabled = item.latitude == null || item.longitude == null;
                            const employeeCase = item.employee_case;
                            return (
                                <ul className="chat-list" key={index}>
                                    <li className="chat-item">
                                        <a
                                            className={`chat-link ${employeeCase ? 'case' : isDisabled ? 'disabled' : ''}`}
                                            href="#chat-link"
                                            onClick={(ev) => {
                                                ev.preventDefault();
                                                if (!isDisabled) {
                                                    zoomToMarker(item.latitude, item.longitude, item.employee_id);
                                                }
                                            }}
                                        >
                                            <UserAvatar
                                                theme=""
                                                text={findUpper(item.employee_name)}
                                                image={item.employee_image}
                                                className="chat-media sq"
                                            />
                                            <div className="chat-info">
                                                <div className="chat-from">
                                                    <div className="name text-truncate">{item.employee_name}</div>
                                                    <span className="time">{isDisabled ? 'Disabled' : moment(item.created_at).format('H:mm')}</span>
                                                </div>
                                                <div className="chat-context">
                                                    <div className="text">
                                                        <p>{item.employee_nip} - {item.position.position_name}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </a>
                                    </li>
                                </ul>
                            );
                        })
                    ) : (
                        <div
                            style={{ height: '80vh' }}
                            className="d-flex justify-content-center align-items-center fw-semibold">
                            No Data Found
                        </div>
                    )
                )}
            </div>
        </SimpleBar>
    );
};

export default SideBarList;
