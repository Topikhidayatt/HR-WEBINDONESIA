import { useEffect, useState } from "react";

import SimpleBar from "simplebar-react"
import { Button, Col, Row, Spinner } from "reactstrap"

import { findUpper } from "@utils/utils";
import { useLazySurveyEmployeeListQuery } from "./surveyApi";
import { Block, BlockDes, BlockHead, BlockHeadContent, BlockTitle, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, UserAvatar } from "@components/Component"

import './style.css'

const EmployeeModal = ({ id, show, onSubmit, isLoading }) => {
    const [employeeCheckboxes, setEmployeeCheckboxes] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [filterSearch, setFilterSearch] = useState([]);

    const [getEmployeeDocumentApi, { isFetching }] = useLazySurveyEmployeeListQuery();

    const getData = async () => {
        const { data: employees } = await getEmployeeDocumentApi({ id, filters: { search: filterSearch } });
        setEmployees(employees);
    }

    useEffect(() => {
        if (show) {
            getData();
        } else {
            setEmployeeCheckboxes([]);
        }
    }, [show]);

    // Function to handle checking/unchecking all employee checkboxes
    const onCheckboxAll = () => {
        // Check if all checkboxes are already checked
        const allChecked = employeeCheckboxes.length === employees.length;
        const empsChecked = allChecked ? [] : employees.map((data) => data.employee_id);
        setEmployeeCheckboxes(empsChecked);
    };

    // Function to handle checking/unchecking an individual employee checkbox
    const onCheckboxSingle = (value) => {
        // Check if the checkbox corresponding to the given value is already checked
        const isChecked = employeeCheckboxes.includes(value);
        const updatedCheckboxes = isChecked
            ? employeeCheckboxes.filter((id) => id !== value)
            : [...employeeCheckboxes, value];
        setEmployeeCheckboxes(updatedCheckboxes);
    };

    return (
        <SimpleBar className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${show ? "content-active" : ""}`}>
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
                                value={filterSearch}
                                placeholder="Search Name or NIP"
                                onChange={async (e) => {
                                    setFilterSearch(e.target.value);
                                    await getData();
                                }}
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
                                                checked={employeeCheckboxes.length == employees?.length}
                                                onChange={() => onCheckboxAll()}
                                                id="employee-ungenerated"
                                            />
                                            <label className="custom-control-label" htmlFor="employee-ungenerated"></label>
                                        </div>
                                    </DataTableRow>
                                    <DataTableRow size="sm">
                                        <span className="text-black fw-bold">Employee</span>
                                    </DataTableRow>
                                </DataTableHead>
                                {/*Head*/}
                                {employees?.map((item) => (
                                    <DataTableItem key={item.employee_id}>
                                        <DataTableRow className="nk-tb-col-check">
                                            <div className="custom-control custom-control-sm custom-checkbox notext">
                                                <input
                                                    type="checkbox"
                                                    className="custom-control-input"
                                                    checked={employeeCheckboxes.includes(item.employee_id)}
                                                    id={item.employee_id}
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
                                                    ></UserAvatar>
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
                            <div className="card-inner py-2">
                                <div className="text-center">
                                    {isFetching && <Spinner />}
                                    {!isFetching && employees?.length == 0 && <span className="text-silent">No Employee Found</span>}
                                </div>
                            </div>
                        </DataTable>
                    </Col>
                </Row>
                <Row className="mt-2">
                    <Col size="12">
                        <Button color="primary" type="button" disabled={isLoading} onClick={() => onSubmit(employeeCheckboxes)}>
                            {isLoading ? <Spinner color="light" size={"sm"} /> : "Add Employee"}
                        </Button>
                    </Col>
                </Row>
            </Block>
        </SimpleBar>
    )
}

export default EmployeeModal;