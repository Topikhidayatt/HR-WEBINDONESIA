import React, { useEffect, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2";
import { useLocation, useNavigate } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, UserAvatar } from "@components/Component";

import Head from "../../../layout/head/Head";
import useAccess from "../../../utils/access";
import { formatNumber } from "../../../utils/utils";
import Content from "../../../layout/content/Content";
import { useEntriesMarkAsValidMutation, useFormEntriesDataExportMutation, useFormEntriesDataQuery, useFormEntriesHeaderQuery } from "./formsApi";

import './style.css';
import download from "downloadjs";

const EntriesList = () => {
    const title = 'Form Entries';
    const location = useLocation();
    const navigate = useNavigate();
    const { id } = location.state;
    const { isGranted } = useAccess();

    const [entriesChecked, setEntriesChecked] = useState([]);
    const [isLoadingExport, setIsLoadingExport] = useState(false);

    const [search, setFilterSearch] = useState('');
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [detailRows, setDetailRows] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage, setItemPerPage] = useState(20);
    const [alert, setAlert] = useState({ type: '', message: '', open: false })

    const [validEntriesApi] = useEntriesMarkAsValidMutation();
    const [exportExcel] = useFormEntriesDataExportMutation();
    const { data: headers, refetch: refetchHeader } = useFormEntriesHeaderQuery(id);
    const { data: details, isLoading, isFetching, refetch } = useFormEntriesDataQuery({
        id,
        filters: {
            page: currentPage,
            limit: itemPerPage,
            search
        }
    });

    useEffect(() => {
        if (details?.docs) {
            let newData = details?.docs?.map((detail) => {
                return { ...detail, checked: false }
            })
            setDetailRows(newData);
        }
    }, [details])

    const onLimitChange = (value) => {
        setItemPerPage(value);
        refetch();
    }

    const onCheckedBoxAll = () => {
        const allChecked = entriesChecked.length === detailRows.length;
        const empsChecked = allChecked ? [] : detailRows.map((data) => data._id);

        setEntriesChecked(empsChecked);
    }

    const onCheckedBoxSingle = (value) => {
        const isChecked = entriesChecked.includes(value);
        const updatedCheckboxes = isChecked
            ? entriesChecked.filter((id) => id !== value)
            : [...entriesChecked, value];

        setEntriesChecked(updatedCheckboxes);
    }

    const onPageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        refetch();
    };

    const handleBulkValidSubmit = async () => {
        Swal.fire({
            title: `Mark as valid Entries?`,
            text: "You won't be able to revert this action",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, Mark As Valid`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    setIsLoadingData(true);

                    await validEntriesApi({
                        id: headers._id,
                        body: { entries: entriesChecked }
                    }).unwrap();

                    setAlert({
                        open: true,
                        message: `Entries has been marked as valid`,
                        type: 'success',
                    });
                } catch (error) {
                    setAlert({
                        open: true,
                        message: error?.data?.message || error.message || 'Internal Server Error',
                        type: 'danger',
                    })
                } finally {
                    setEntriesChecked([]);
                    setIsLoadingData(false);
                    await refetchHeader();
                    await refetch();
                }
            }
        });
    }

    const handleExport = async () => {
        Swal.fire({
            title: `Export Data Entries?`,
            icon: "info",
            showCancelButton: true,
            confirmButtonText: `Yes, Export`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                setIsLoadingExport(true);
                try {
                    const { data } = await exportExcel({
                        id,
                        filters: {
                            search
                        }
                    });

                    download(data, `entries-${headers.title}.xlsx`);
                } catch (err) {
                    setAlert({
                        open: true,
                        message: err.message,
                        type: 'danger',
                    })
                } finally {
                    setIsLoadingExport(false);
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

    return isGranted('form_view') ? (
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
                            <div className="toggle-wrap nk-block-tools-toggle">
                                <div className="toggle-expand-content" >
                                    <ul className="nk-block-tools g-3">
                                        <li>
                                            <div className="form-control-wrap">
                                                <div className="form-icon form-icon-right">
                                                    <Icon name="search"></Icon>
                                                </div>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="default-04"
                                                    placeholder="Search Name"
                                                    onChange={(e) => setFilterSearch(e.target.value)}
                                                />
                                            </div>
                                        </li>
                                        {entriesChecked.length > 0 &&
                                            <>
                                                <li>
                                                    <Button
                                                        color="primary"
                                                        onClick={() => handleBulkValidSubmit()}
                                                        disabled={isLoadingData}
                                                    >
                                                        {isLoadingData ? <Spinner size="sm" /> : 'Mark as Valid'}
                                                    </Button>
                                                </li>
                                            </>
                                        }
                                        <li>
                                            <Button
                                                color="light"
                                                className="btn btn-light"
                                                onClick={() => handleExport()}
                                            >
                                                {isLoadingExport ? <Spinner color="dark" size='sm' /> : 'Export To Excel'}
                                            </Button>
                                        </li>
                                        <li>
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
                                        </li>
                                    </ul>
                                </div>
                            </div>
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
                                                {headers.target} / {headers.total}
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

                            <DataTable className="card-stretch is-compact  mt-0 table-responsive table-entries">
                                <DataTableBody>
                                    {/* TODO: Freeze this row */}
                                    <DataTableHead>
                                        {headers.validate && (
                                            <DataTableRow className="nk-tb-col-check">
                                                <div className="custom-control custom-control-sm custom-checkbox notext">
                                                    <input
                                                        type="checkbox"
                                                        className="custom-control-input"
                                                        checked={entriesChecked.length >= detailRows.length}
                                                        onChange={() => onCheckedBoxAll()}
                                                        id="employee-generate"
                                                    />
                                                    <label className="custom-control-label" htmlFor="employee-generate"></label>
                                                </div>
                                            </DataTableRow>
                                        )}
                                        {headers.fields.map((item, index) => (
                                            <DataTableRow key={index} size="lg">
                                                <span className="fw-bold text-dark no-wrap">{item.label}</span>
                                            </DataTableRow>
                                        ))}
                                        {headers.validate && (
                                            <>
                                                <DataTableRow size="lg">
                                                    <span className="fw-bold text-dark no-wrap">User Image</span>
                                                </DataTableRow>
                                            </>
                                        )}
                                        <DataTableRow size="sm">
                                            <span className="fw-bold text-dark">Created At</span>
                                        </DataTableRow>
                                    </DataTableHead>
                                    {detailRows.map((item, index) => (
                                        <DataTableItem key={item._id}>
                                            {headers.validate && (
                                                <DataTableRow className="nk-tb-col-check">
                                                    <div className="custom-control custom-control-sm custom-checkbox notext">
                                                        <input
                                                            type="checkbox"
                                                            className="custom-control-input"
                                                            checked={entriesChecked.includes(item._id)}
                                                            id={item._id}
                                                            onChange={() => onCheckedBoxSingle(item._id)}
                                                        />
                                                        <label className="custom-control-label" htmlFor={item._id}></label>
                                                    </div>
                                                </DataTableRow>
                                            )}

                                            {/* TODO: Freeze first column */}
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
                                                            {row.name == 'fullname' ? (
                                                                <div className="user-card">
                                                                    <UserAvatar
                                                                        theme="secondary"
                                                                        className="sm sq"
                                                                        text={'MARS'}
                                                                        image={`https://is3.cloudhost.id/hrmsfiles/${item?.userImage}`}
                                                                    />
                                                                    <div className="user-name no-wrap">
                                                                        <span className="tb-lead">{row.value}</span>
                                                                    </div>
                                                                </div>
                                                            ) : (
                                                                <>
                                                                    {row.name == 'gender' ? (
                                                                        <span className="text-dark no-wrap">{row.value == 'L' ? 'Laki-laki' : 'Perempuan'}</span>
                                                                    ) : (
                                                                        <span className="text-dark no-wrap">{row.value}</span>
                                                                    )}
                                                                </>
                                                            )}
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
                                                <></>
                                            )}
                                            <DataTableRow size="sm" className="no-wrap">
                                                <span>
                                                    {moment(item.createdAt).format('ddd,DD MMM YYYY HH:mm:ss')}
                                                </span>
                                            </DataTableRow>
                                        </DataTableItem>
                                    ))}
                                </DataTableBody>
                                {detailRows.length == 0 && <div className="card-inner py-2">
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
                        {!isLoading && detailRows.length > 0 && (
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
    ) : (
        <React.Fragment>
            <Head title="Access Denied"></Head>
            <Content>
                <BlockHead size="sm">
                    <BlockBetween>
                        <BlockHeadContent>
                            <BlockTitle page>Access Denied</BlockTitle>
                        </BlockHeadContent>
                    </BlockBetween>
                </BlockHead>
            </Content>
        </React.Fragment>
    );
};

export default EntriesList;
