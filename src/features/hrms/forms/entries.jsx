import React, { useEffect, useState } from "react";

import Swal from "sweetalert2";
import { useNavigate, useLocation } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import { formatNumber } from "../../../utils/Utils";
import Content from "../../../layout/content/Content";
import { useFormEntriesDataQuery, useFormEntriesHeaderQuery, useFormValidEntriesMutation } from "./formsApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, Button } from "../../../components/Component";

const EntriesList = () => {
    const title = 'Entries';
    const location = useLocation();
    const navigate = useNavigate();
    const { id } = location.state;

    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage, setItemPerPage] = useState(20);
    const [alert, setAlert] = useState({
        type: '',
        message: '',
        open: false,
    })

    const [validEntriesApi] = useFormValidEntriesMutation();
    const { data: headers, refetch: refetchHeader } = useFormEntriesHeaderQuery(id);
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

    const handleValid = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, mark as valid",
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await validEntriesApi(id).unwrap();

                    setAlert({
                        open: true,
                        message: `Entries has been marked as valid`,
                        type: 'success',
                    });
                } catch (error) {
                    setAlert({
                        open: true,
                        message: error?.data?.message || error.message,
                        type: 'danger',
                    })
                } finally {
                    await refetchHeader();
                    await refetch();
                }
            }
        });
    }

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
                        <BlockHeadContent>
                            <Button
                            color="light"
                            outline
                            className="bg-white d-none d-sm-inline-flex"
                            onClick={() => navigate(-1)}
                            >
                            <Icon name="arrow-left"></Icon>
                            <span>Back</span>
                            </Button>
                            <a
                            href="#back"
                            onClick={(ev) => {
                                ev.preventDefault();
                                navigate(-1);
                            }}
                            className="btn btn-icon btn-outline-light bg-white d-inline-flex d-sm-none"
                            >
                            <Icon name="arrow-left"></Icon>
                            </a>                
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
                                    <Row className="gap-10 gx-5 gy-2">
                                        <Col md="2">
                                            <small className="tb-head">TITLE</small>
                                            <h6>{headers.title}</h6>
                                        </Col>
                                        {headers?.company?.company_name != undefined && (
                                            <Col md="2">
                                                <small className="tb-head">COMPANY</small>
                                                <h6>{headers?.company?.company_name}</h6>
                                            </Col>
                                        )}
                                        <Col md="2">
                                            <small className="tb-head">TYPE</small>
                                            <h6>{headers.type}</h6>
                                        </Col>
                                        <Col md="1">
                                            <small className="tb-head">STATUS</small>
                                            <h6>
                                                {headers.status == 'Draft' && <Badge color="light">Draft</Badge>}
                                                {headers.status == 'Published' && <Badge color="primary">Published</Badge>}
                                                {headers.status == 'Closed' && <Badge color="danger">Closed</Badge>}
                                            </h6>
                                        </Col>
                                        <Col md="2">
                                            <small className="tb-head">TARGET / ENTRIES</small>
                                            <h6>
                                                {headers.target} / {details.totalData}
                                            </h6>
                                        </Col>
                                        {headers.validate && (
                                            <>
                                                <Col md="1">
                                                    <small className="tb-head">VALIDATED</small>
                                                    <h5>
                                                        {headers.valid}
                                                    </h5>
                                                </Col>
                                            </>
                                        )}
                                    </Row>
                                </div>
                            </DataTable>

                            <DataTable className="card-stretch mt-0 ">
                                <DataTableBody>
                                    <DataTableHead>
                                        {headers.validate && (
                                            <DataTableRow className="nk-tb-col-check">
                                                <div className="custom-control custom-control-sm custom-checkbox notext">
                                                    <input
                                                        type="checkbox"
                                                        className="custom-control-input"
                                                        onChange={(e) => selectorCheck(e)}
                                                        id="uid"
                                                    />
                                                    <label className="custom-control-label" htmlFor="uid"></label>
                                                </div>
                                            </DataTableRow>
                                        )}
                                        {headers.fields.map((item, index) => (
                                            <DataTableRow key={index} size="lg" style={{ width: '1000px' }}>
                                                <span className="fw-bold text-dark">{item.label}</span>
                                            </DataTableRow>
                                        ))}
                                        {headers.validate && (
                                            <>
                                                <DataTableRow size="lg" style={{ width: '1000px' }}>
                                                    <span className="fw-bold text-dark">User Image</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="fw-bold text-dark">Actions</span>
                                                </DataTableRow>
                                            </>
                                        )}
                                    </DataTableHead>
                                    {details?.docs?.map((item, index) => (
                                        <DataTableItem key={index}>
                                            <DataTableRow className="nk-tb-col-check">
                                                <div className="custom-control custom-control-sm custom-checkbox notext">
                                                    <input
                                                        type="checkbox"
                                                        className="custom-control-input"
                                                        defaultChecked={item.checked}
                                                        id={item.id + "uid1"}
                                                        key={Math.random()}
                                                        onChange={(e) => onSelectChange(e, item.id)} />
                                                    <label className="custom-control-label" htmlFor={item.id + "uid1"}></label>
                                                </div>
                                            </DataTableRow>
                                            {item.fields.map((row, index) => (
                                                <>
                                                    {row.type == 'file' ? (
                                                        <DataTableRow size="sm" key={index}>
                                                            {row.value ? (
                                                                <a href={`https://is3.cloudhost.id/hrmsfiles/${row.value}`} target="_blank" download>
                                                                    <Badge color="light">Download</Badge>
                                                                </a>
                                                            ) : (
                                                                <Badge color="light">File not Exist</Badge>
                                                            )}
                                                        </DataTableRow>
                                                    ) : (
                                                        <DataTableRow size="sm" key={index}>
                                                            <span className="text-dark">{row.value}</span>
                                                        </DataTableRow>
                                                    )}
                                                </>
                                            ))}
                                            {(headers.validate && item?.userImage != null) ? (
                                                <DataTableRow size="sm" key={index}>
                                                    {item.userImage ? (
                                                        <a href={`https://is3.cloudhost.id/hrmsfiles/${item.userImage}`} target="_blank" download>
                                                            <Badge color="light">Download</Badge>
                                                        </a>
                                                    ) : (
                                                        <Badge color="light">File not Exist</Badge>
                                                    )}
                                                </DataTableRow>
                                            ) : (
                                                <DataTableRow size="sm" key={index}>

                                                </DataTableRow>
                                            )}
                                            <DataTableRow size="sm" className="nk-tb-col-tools">
                                                {headers.validate && (
                                                    <ul className="nk-tb-actions gx-1">
                                                        <li>
                                                            <UncontrolledDropdown>
                                                                <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                                                    <Icon name="more-h"></Icon>
                                                                </DropdownToggle>
                                                                <DropdownMenu end>
                                                                    <ul className="link-list-opt no-bdr">
                                                                        <React.Fragment>
                                                                            <li onClick={() => { }}>
                                                                                <DropdownItem
                                                                                    tag="a"
                                                                                    href="#approve"
                                                                                    onClick={(ev) => {
                                                                                        ev.preventDefault();
                                                                                        handleValid(item._id);
                                                                                        // handleApprovalClick(item, 'approve');
                                                                                    }}
                                                                                >
                                                                                    <Icon name="check"></Icon>
                                                                                    <span>Mark as valid</span>
                                                                                </DropdownItem>
                                                                            </li>
                                                                        </React.Fragment>
                                                                    </ul>
                                                                </DropdownMenu>
                                                            </UncontrolledDropdown>
                                                        </li>
                                                    </ul>
                                                )}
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
