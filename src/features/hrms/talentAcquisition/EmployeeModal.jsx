import { useEffect, useState } from "react";

import SimpleBar from "simplebar-react"
import { Button, Col, Row, Spinner } from "reactstrap"

import { findUpper } from "@utils/Utils";
import { Block, BlockHead, BlockHeadContent, BlockTitle, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, UserAvatar } from "@components/Component"

import './style.css';
import { useLazyCandidateListQuery } from "./talentAcquisitionApi";

const EmployeeModal = ({ show, onSubmit, isLoading }) => {
    const [candidateCheckboxes, setCandidateCheckboxes] = useState([]);
    const [candidates, setCandidates] = useState([]);
    const [filterSearch, setFilterSearch] = useState([]);

    const [getCandidatesList, { isFetching }] = useLazyCandidateListQuery();

    const getData = async () => {
        const { data: employees } = await getCandidatesList({ search: filterSearch });
        setCandidates(employees);
    }

    useEffect(() => {
        if (show) {
            getData();
        }
    }, [show]);

    // Function to handle checking/unchecking all employee checkboxes
    const onCheckboxAll = () => {
        // Check if all checkboxes are already checked
        const allChecked = candidateCheckboxes.length === candidates.length;
        const empsChecked = allChecked ? [] : candidates.map((data) => data.id);
        setCandidateCheckboxes(empsChecked);
    };

    // Function to handle checking/unchecking an individual employee checkbox
    const onCheckboxSingle = (value) => {
        // Check if the checkbox corresponding to the given value is already checked
        const isChecked = candidateCheckboxes.includes(value);
        const updatedCheckboxes = isChecked
            ? candidateCheckboxes.filter((id) => id !== value)
            : [...candidateCheckboxes, value];
        setCandidateCheckboxes(updatedCheckboxes);
    };

    return (
        <SimpleBar
            className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${show ? "content-active" : ""}`}
        >
            <BlockHead>
                <BlockHeadContent>
                    <BlockTitle tag="h5">Add Candidates</BlockTitle>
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
                                                checked={candidateCheckboxes.length == candidates?.length}
                                                onChange={() => onCheckboxAll()}
                                                id="employee-ungenerated"
                                            />
                                            <label className="custom-control-label" htmlFor="employee-ungenerated"></label>
                                        </div>
                                    </DataTableRow>
                                    <DataTableRow size="sm">
                                        <span className="text-black fw-bold">Candidates</span>
                                    </DataTableRow>
                                </DataTableHead>
                                {/*Head*/}
                                {candidates?.map((item) => (
                                    <DataTableItem key={item.id}>
                                        <DataTableRow className="nk-tb-col-check">
                                            <div className="custom-control custom-control-sm custom-checkbox notext">
                                                <input
                                                    type="checkbox"
                                                    className="custom-control-input"
                                                    checked={candidateCheckboxes.includes(item.id)}
                                                    id={item.id}
                                                    onChange={() => onCheckboxSingle(item.id)}
                                                />
                                                <label className="custom-control-label" htmlFor={item.id}></label>
                                            </div>
                                        </DataTableRow>
                                        <DataTableRow>
                                            <label className="" htmlFor={item.id}>
                                                <div className="user-card">
                                                    <UserAvatar theme={item.avatarBg} className="sm" text={findUpper(item.fullname)} image={null} />
                                                    <div className="user-name">
                                                        <span className="tb-lead">{item.fullname}</span>
                                                        <span className="text-muted fw-normal">{item.ktp}</span>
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
                                    {!isFetching && candidates?.length == 0 && <span className="text-silent">No Employee Found</span>}
                                </div>
                            </div>
                        </DataTable>
                    </Col>
                </Row>
                <Row className="mt-2">
                    <Col size="12">
                        <Button color="primary" type="button" disabled={isLoading} onClick={() => onSubmit(candidateCheckboxes)}>
                            {isLoading ? <Spinner color="light" size={"sm"} /> : "Add Employee"}
                        </Button>
                    </Col>
                </Row>
            </Block>
        </SimpleBar>
    )
}

export default EmployeeModal;