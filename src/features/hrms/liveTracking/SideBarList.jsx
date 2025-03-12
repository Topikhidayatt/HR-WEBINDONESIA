import React, { useEffect, useState } from "react";

import moment from "moment";
import SimpleBar from "simplebar-react";
import DatePicker from "react-datepicker";
import { Button, Dropdown, DropdownMenu, DropdownToggle, Input } from "reactstrap";

import { findUpper } from "../../../utils/utils";
import { useLazyCompanyMiscAdminQuery } from "../../../utils/miscHrmsApi";
import { Col, Icon, Row, RSelect, UserAvatar } from "../../../components/Component";

const SideBarList = ({
    filterSearchChanges,
    date,
    trackings,
    isFetching,
    filters,
    setDate,
    setFilters,
    zoomToMarker,
    filterSearch
}) => {
    const [searchTerm, setSearchTerm] = useState(filterSearch);
    const [companiesTemp, setCompaniesTemp] = useState([]);
    const [groupsTemp, setGroupsTemp] = useState([]);
    const [branchesTemp, setBranchesTemp] = useState([]);
    const [positionsTemp, setPositionsTemp] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        company: filters?.company || null,
        group: filters?.group || null,
        branch: filters?.branch || [],
        positions: filters?.positions || [],
        employee: filters?.employee || [],
    });

    const [getDataCompanyApi] = useLazyCompanyMiscAdminQuery();

    const getData = async () => {
        const { data: companies } = await getDataCompanyApi();
        setCompaniesTemp(companies);
    }

    useEffect(() => {
        getData();

        if (filters?.company) {
            handleCompanyChange(filters?.company);
        }

        if (filters?.group) {
            handleGroupChange(filters?.group);
        }

        if (filters?.branch) {
            setFormData({ ...formData, branch: filters?.branch });
        }

        if (filters?.positions) {
            setFormData({ ...formData, positions: filters?.positions });
        }
    }, [filters]);

    const handleCompanyChange = async (val) => {
        setFormData({ ...formData, branch: [], group: null, positions: [], employee: [], company: val });
        setGroupsTemp(val.groups);
        setPositionsTemp(val.positions);
        setBranchesTemp([]);
    }

    const handleGroupChange = (val) => {
        setFormData({ ...formData, branch: [], group: val });
        setBranchesTemp(val.branches);
    }

    const resetFilter = () => {
        setFormData({ ...formData, branch: [], group: null, positions: [], employee: [], company: null });
        setFilters({ ...filters, company: null, group: null, branch: [], positions: [], employee: [] });
        setIsOpen(false);
    }

    const applyFilter = () => {
        setFilters({ ...filters, company: formData.company, group: formData.group, branch: formData.branch, positions: formData.positions, employee: formData.employee });

        // close dropdown
        setIsOpen(false);
    }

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
                    <Dropdown isOpen={isOpen} toggle={() => setIsOpen(!isOpen)}>
                        <DropdownToggle color="light" className="btn-icon ms-2">
                            <Icon name="filter-fill"></Icon>
                            {(filters?.company || filters?.group || filters?.branch.length > 0 || filters?.positions.length > 0) && (
                                <div className="position-absolute bg-primary rounded-circle" style={{ width: '8px', height: '8px', top: '5px', right: '5px' }}></div>
                            )}
                        </DropdownToggle>
                        <DropdownMenu end className="filter-wg dropdown-menu-xl">
                            <div className="dropdown-head">
                                <span className="sub-title dropdown-title">Filter Users</span>
                            </div>
                            <div className="dropdown-body dropdown-body-rg">
                                <div className="form-group">
                                    <label className="form-label">Company <sup className="text-danger">*</sup></label>
                                    <div className="form-wrap">
                                        <RSelect
                                            options={companiesTemp?.map((item) => ({
                                                label: item.company_name,
                                                value: item.company_id,
                                                groups: item.groups,
                                                positions: item.positions,
                                            }))}
                                            value={formData.company}
                                            className="w-full"
                                            placeholder="Select Company"
                                            onChange={(val) => handleCompanyChange(val)}
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Group</label>
                                    <div className="form-wrap">
                                        <RSelect
                                            isDisabled={groupsTemp.length == 0}
                                            options={groupsTemp?.map((item) => ({
                                                label: item.company_group_name,
                                                value: item.company_group_id,
                                                branches: item.branches,
                                            }))}
                                            className="w-full"
                                            placeholder="Select Group"
                                            value={formData.group}
                                            onChange={(val) => handleGroupChange(val)}
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Branch</label>
                                    <div className="form-wrap">
                                        <RSelect
                                            isMulti
                                            isDisabled={branchesTemp.length == 0}
                                            options={branchesTemp?.map((item) => ({
                                                label: item.branch_name,
                                                value: item.branch_id,
                                            }))}
                                            className="w-full"
                                            placeholder="Select Branch"
                                            value={formData.branch}
                                            onChange={(val) => setFormData({ ...formData, branch: val })}
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Position</label>
                                    <div className="form-wrap">
                                        <RSelect
                                            isMulti
                                            isDisabled={positionsTemp.length == 0}
                                            options={positionsTemp?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                                            className="w-full"
                                            placeholder="Select Position"
                                            value={formData.positions}
                                            onChange={(val) => setFormData({ ...formData, positions: val })}
                                        />
                                    </div>
                                </div>
                                <Row className="gx-6 gy-3">
                                    <Col size="12">
                                        <div className="form-group">
                                            <Button color="secondary" className="me-2" onClick={() => applyFilter()}>Filter</Button>
                                            <Button color="danger" onClick={() => resetFilter()}>Reset</Button>
                                        </div>
                                    </Col>
                                </Row>
                            </div>
                        </DropdownMenu>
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
                        trackings.map((item, index) => (
                            <ul className="chat-list" key={index}>
                                <li className="chat-item">
                                    <a className="chat-link" href="#chat-link" onClick={(ev) => {
                                        ev.preventDefault();
                                        zoomToMarker(item.latitude, item.longitude, item.employee_id);
                                    }}>
                                        <UserAvatar theme={""} text={findUpper(item.employee_name)} image={item.employee_image} className="chat-media sq" />
                                        <div className="chat-info">
                                            <div className="chat-from">
                                                <div className="name text-truncate">{item.employee_name}</div>
                                                <span className="time">{moment(item.created_at).format('H:mm')}</span>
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
                        ))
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
