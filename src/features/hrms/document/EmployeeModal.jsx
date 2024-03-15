import SimpleBar from "simplebar-react"
import { Button, Col, Row, Spinner } from "reactstrap"

import { Block, BlockDes, BlockHead, BlockHeadContent, BlockTitle, DataTable, DataTableBody, DataTableHead, DataTableRow, Icon } from "../../../components/Component"

import './style.css';

const EmployeeModal = ({ show, onSubmit, isLoadingData }) => {
    return (
        <SimpleBar
            className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${show ? "content-active" : ""}`}
        >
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
                                onChange={(e) => onFilterChange(e)}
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
                                {/* {employees.map((item) => (
                                    <DataTableItem key={item.id}>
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
                                            ></UserAvatar>
                                            <div className="user-name">
                                            <span className="tb-lead">{item.employee_name} <span className="text-muted fw-normal">{item.employee_nip}</span></span>
                                            <span className="text-muted fw-normal">{item.position_name}</span>
                                            </div>
                                        </div>
                                        </label>
                                    </DataTableRow>
                                    </DataTableItem>
                                ))} */}
                            </DataTableBody>
                        </DataTable>
                    </Col>
                </Row>
                <Row className="mt-2">
                    <Col size="12">
                        <Button color="primary" type="button" disabled={isLoadingData} onClick={onSubmit}>
                            {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Add Employee"}
                        </Button>
                    </Col>
                </Row>
            </Block>
        </SimpleBar>
    )
}

export default EmployeeModal;