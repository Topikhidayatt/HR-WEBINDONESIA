import React, { useEffect, useState } from "react";

import { useLocation } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import { formatNumber } from "../../../utils/Utils";
import Content from "../../../layout/content/Content";
import { useFormEntriesDataQuery, useFormEntriesHeaderQuery } from "./formsApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, Button } from "../../../components/Component";

const EntriesList = () => {
    const title = 'Entries';
    const location = useLocation();
    const { id } = location.state;

    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage, setItemPerPage] = useState(20);
    const [alert, setAlert] = useState({
        type: '',
        message: '',
        open: false,
    })

    const { data: headers } = useFormEntriesHeaderQuery(id);
    const { data: details, isLoading, isFetching, refetch } = useFormEntriesDataQuery({
        id,
        filters: {
            page: currentPage,
            limit: itemPerPage,
        }
    });

    const onLimitChange = (value) => {
        setItemPerPage(value);
        refetch();
    }

    const onPageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        refetch();
    };

    useEffect(() => {
        if (alert.open) {
            setTimeout(() => {
                setAlert({
                    type: '',
                    message: '',
                    open: false,
                })
            }, 5000);
        }
    }, [alert]);

    return (
        <React.Fragment>
            <Head title={title}></Head>
            <Content>
                <BlockHead size="sm">
                    <BlockBetween>
                        <BlockHeadContent>
                            <BlockTitle tag="h3" page>
                                {title}
                            </BlockTitle>
                        </BlockHeadContent>
                    </BlockBetween>
                    {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                        <Icon name="check-circle" />
                        {alert.message}
                    </UncontrolledAlert>}
                </BlockHead>


                <Block>
                    {(headers != null && !isFetching) ? (
                        <>
                            <DataTable className="card-stretch">
                                <div className="card-inner">
                                    <Row>
                                        <Col md="3">
                                            <small className="tb-head">TITLE</small>
                                            <h5>{headers.title}</h5>
                                        </Col>
                                        <Col md="3">
                                            <small className="tb-head">TYPE</small>
                                            <h5>{headers.type}</h5>
                                        </Col>
                                        <Col md="3">
                                            <small className="tb-head">STATUS</small>
                                            <h5>
                                                {headers.status == 'Draft' && <Badge color="light">Draft</Badge>}
                                                {headers.status == 'Published' && <Badge color="primary">Published</Badge>}
                                                {headers.status == 'Closed' && <Badge color="danger">Closed</Badge>}
                                            </h5>
                                        </Col>
                                    </Row>
                                </div>
                            </DataTable>


                            <DataTable className="card-stretch mt-0 ">
                                <DataTableBody>
                                    <DataTableHead>
                                        {headers.fields.map((item, index) => (
                                            <DataTableRow key={index} size="lg" style={{ width: '1000px' }}>
                                                <span className="fw-bold text-dark">{item.label}</span>
                                            </DataTableRow>
                                        ))}
                                        <DataTableRow size="sm">
                                            <span className="fw-bold text-dark">Actions</span>
                                        </DataTableRow>
                                    </DataTableHead>
                                    {details?.docs?.map((item, index) => (
                                        <DataTableItem key={index}>
                                            {item.fields.map((row, index) => (
                                                <>
                                                    {row.type == 'file' ? (
                                                        <DataTableRow size="sm" key={index}>
                                                            {row.value ? <a href={`https://is3.cloudhost.id/hrmsfiles/${row.value}`} target="_blank" download>
                                                                <Badge color="light">Download</Badge>
                                                            </a> : <Badge color="light">File not Exist</Badge>}
                                                        </DataTableRow>
                                                    ) : (
                                                        <DataTableRow size="sm" key={index}>
                                                            <span className="text-dark">{row.value}</span>
                                                        </DataTableRow>
                                                    )}
                                                </>
                                            ))}
                                            <DataTableRow size="sm">
                                                <Button color="primary" size="sm">Valid</Button>
                                            </DataTableRow>
                                        </DataTableItem>
                                    ))}
                                </DataTableBody>
                                {details?.docs?.length == 0 && <div className="card-inner py-2">
                                    <div className="text-center">
                                        <span className="text-silent">No entries found</span>
                                    </div>
                                </div>}
                            </DataTable>
                        </>
                    ) : (
                        <div className="d-flex w-100 justify-content-center py-5">
                            <Spinner color="dark" />
                        </div>
                    )}

                    <div className="card-inner py-2">
                        {!isLoading && details?.docs?.length > 0 && (
                            <div className="d-flex justify-between">
                                <PaginationComponent
                                    itemPerPage={details?.limit}
                                    totalItems={details?.totalData}
                                    paginate={onPageChange}
                                    currentPage={currentPage}
                                />
                                <div>
                                    <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (details?.totalData) ? (details?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(details?.totalData ?? 0) : 0}</span>
                                    <UncontrolledDropdown>
                                        <DropdownToggle tag="a" className="btn btn-trigger btn-icon dropdown-toggle">
                                            <Icon name="chevron-down"></Icon>
                                        </DropdownToggle>
                                        <DropdownMenu end className="dropdown-menu-xs">
                                            <ul className="link-check">
                                                <li>
                                                    <span>Show</span>
                                                </li>
                                                <li className={itemPerPage === 20 ? "active" : ""}>
                                                    <DropdownItem
                                                        tag="a"
                                                        href="#dropdownitem"
                                                        onClick={(ev) => {
                                                            ev.preventDefault();
                                                            onLimitChange(20);
                                                        }}
                                                    >
                                                        20
                                                    </DropdownItem>
                                                </li>
                                                <li className={itemPerPage === 100 ? "active" : ""}>
                                                    <DropdownItem
                                                        tag="a"
                                                        href="#dropdownitem"
                                                        onClick={(ev) => {
                                                            ev.preventDefault();
                                                            onLimitChange(100);
                                                        }}
                                                    >
                                                        100
                                                    </DropdownItem>
                                                </li>
                                            </ul>
                                        </DropdownMenu>
                                    </UncontrolledDropdown>
                                </div>
                            </div>
                        )}
                    </div>
                </Block>
            </Content>
        </React.Fragment>
    );
};
export default EntriesList;
