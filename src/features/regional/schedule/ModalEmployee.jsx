import React, { useEffect, useMemo, useState } from 'react'

import { debounce } from 'lodash';
import { Spinner } from 'reactstrap';
import SimpleBar from "simplebar-react";

import { findUpper } from '../../../utils/utils';
import { useLazyScheduleEmployeeListQuery, useScheduleCreateMutation } from './scheduleApi';
import { Block, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, Row, UserAvatar } from '../../../components/Component';

const ModalEmployee = ({ open, month, year, refetch, toggle, alert }) => {
    const [employees, setEmployees] = useState([]);
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [employeeCheckboxes, setEmployeeCheckboxes] = useState([]);
    const [filterSearch, setFilterSearch] = useState('');

    const [getEmployeeScheduleApi, { isFetching, isLoading }] = useLazyScheduleEmployeeListQuery();
    const [createEmployeeScheduleApi] = useScheduleCreateMutation();

    const getData = async () => {
        const { data: employees } = await getEmployeeScheduleApi({ month, year, search: filterSearch, employees: employeeCheckboxes });
        setEmployees(employees);
    }

    const filterSearchChanges = useMemo(() => {
        return debounce((e) => {
            setFilterSearch(e.target.value);
        }, 300);
    }, []);

    useEffect(() => {
        if (open) {
            getData();
        } else {
            setEmployees([]);
        }
    }, [open, filterSearch, employeeCheckboxes]);

    const onCreateSubmit = async () => {
        try {
            setIsLoadingData(true);
            let data = await createEmployeeScheduleApi({
                year,
                month,
                employees: employeeCheckboxes,
            }).unwrap();

            alert({
                open: true,
                message: data.message,
                type: 'success',
            })
        } catch (err) {
            alert({
                open: true,
                message: err?.data?.data ?? err.message,
                type: 'danger',
            })
        } finally {
            await refetch();
            setEmployeeCheckboxes([]);
            setIsLoadingData(false);
            toggle();
        }
    };

    // Function to handle checking/unchecking all employee checkboxes
    const onCheckboxAll = () => {
        // Check if all checkboxes are already checked
        const allChecked = employeeCheckboxes.length === employees?.docs?.length;
        const empsChecked = allChecked ? [] : employees?.docs?.map((data) => data.employee_id);
        setEmployeeCheckboxes(empsChecked);
    };

    // Function to handle checking/unchecking an individual employee checkbox
    const onCheckboxSingle = async (value) => {

        // Check if the checkbox corresponding to the given value is already checked
        const isChecked = employeeCheckboxes.includes(value);
        const updatedCheckboxes = isChecked
            ? employeeCheckboxes.filter((id) => id !== value)
            : [...employeeCheckboxes, value];
        setEmployeeCheckboxes(updatedCheckboxes);
    };

    return (
        <>
            <SimpleBar className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${open ? "content-active" : ""}`}>
                <BlockHead>
                    <BlockHeadContent>
                        <BlockTitle tag="h5">Add Employee</BlockTitle>
                        <BlockDes>
                            <p>Select employee to add open shift</p>
                        </BlockDes>
                    </BlockHeadContent>
                </BlockHead>
                <Block>
                    <Row className="g-3">
                        <Col size="12">
                            <div className="form-control-wrap mb-2">
                                <div className="form-icon form-icon-right">
                                    <Icon name="search"></Icon>
                                </div>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="default-04"
                                    placeholder="Search Name or NIP"
                                    onChange={(e) => filterSearchChanges(e)}
                                />
                            </div>
                            <DataTable className="card-stretch table-employee-open-shift">
                                <DataTableBody compact>
                                    <DataTableHead>
                                        <DataTableRow className="nk-tb-col-check">
                                            <div className="custom-control custom-control-sm custom-checkbox notext">
                                                <input
                                                    type="checkbox"
                                                    className="custom-control-input"
                                                    checked={employeeCheckboxes.length == employees?.docs?.length}
                                                    onChange={() => onCheckboxAll()}
                                                    id="uid"
                                                />
                                                <label className="custom-control-label" htmlFor="uid"></label>
                                            </div>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black fw-bold">Employee</span>
                                        </DataTableRow>
                                    </DataTableHead>
                                    {/*Head*/}
                                    {!isLoading && employees?.docs?.map((item, idx) => (
                                        <DataTableItem key={idx}>
                                            <DataTableRow className="nk-tb-col-check">
                                                <div className="custom-control custom-control-sm custom-checkbox notext">
                                                    <input
                                                        type="checkbox"
                                                        className="custom-control-input"
                                                        defaultChecked={employeeCheckboxes.includes(item.employee_id)}
                                                        id={item.employee_id}
                                                        key={Math.random()}
                                                        onChange={() => onCheckboxSingle(item.employee_id)}
                                                    />
                                                    <label className="custom-control-label" htmlFor={item.employee_id}></label>
                                                </div>
                                            </DataTableRow>
                                            <DataTableRow>
                                                <label className="" htmlFor={item.employee_id}>
                                                    <div className="user-card">
                                                        <UserAvatar
                                                            theme={item.avatarBg}
                                                            className="sm"
                                                            text={findUpper(item.employee_name)}
                                                            image={item.image}
                                                        />
                                                        <div className="user-name">
                                                            <span className="tb-lead">{item.employee_name} <span className="text-muted fw-normal">{item.employee_nip}</span></span>
                                                            <span className="text-muted fw-normal">{item.position_name}</span>
                                                        </div>
                                                    </div>
                                                </label>
                                            </DataTableRow>
                                        </DataTableItem>
                                    ))}
                                </DataTableBody>

                                {isFetching && (
                                    <div className="card-inner py-2">
                                        <div className="text-center">
                                            {isFetching && <Spinner />}
                                        </div>
                                    </div>
                                )}
                                {employees?.length == 0 && (
                                    <div className="card-inner py-2">
                                        <div className="text-center">
                                            <span className="text-silent">No Employees found</span>
                                        </div>
                                    </div>
                                )}
                            </DataTable>
                        </Col>

                        <Col size="12">
                            <Button color="primary" type="button" disabled={isLoadingData} onClick={onCreateSubmit}>
                                {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Add Employee"}
                            </Button>
                        </Col>
                    </Row>
                </Block>
            </SimpleBar>
        </>
    )
}

export default ModalEmployee;