import React, { useEffect, useState } from "react";

import moment from "moment";
import { useLocation, useNavigate } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Form, Modal, ModalBody, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import useAccess from "../../../utils/access";
import { formatNumber } from "../../../utils/Utils";
import Content from "../../../layout/content/Content";
import { useLazyCompanyMiscAdminQuery } from '@utils/miscHrmsApi';
import { useFormEntriesDataQuery, useFormEntriesHeaderQuery, useFormValidEntriesMutation } from "./formsApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, UserAvatar, RSelect } from "../../../components/Component";

import './style.css';

const EntriesList = () => {
    const title = 'Form Entries';
    const location = useLocation();
    const navigate = useNavigate();
    const { id } = location.state;
    const { isGranted } = useAccess();
    const [getDataCompanyApi] = useLazyCompanyMiscAdminQuery();
    const [companies, setCompanies] = useState([]);
    const [positions, setPositions] = useState([]);

    const [search, setFilterSearch] = useState('');
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [selectedRow, setSelectedRow] = useState([]);
    const [modalValid, setModalValid] = useState(false);
    const [isCheckedAll, setIsCheckedAll] = useState(false);
    const [companyAdd, setCompanyAdd] = useState();
    const [positionAdd, setPositionAdd] = useState();
    const [detailRows, setDetailRows] = useState([]);
    const [selectedStep, setSelectedStep] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage, setItemPerPage] = useState(20);
    const [validNotes, setValidNotes] = useState('');
    const [alert, setAlert] = useState({
        type: '',
        message: '',
        open: false,
    })

    const getData = async () => {
        const { data: companies } = await getDataCompanyApi();
        setCompanies(companies);
    }
    const [validEntriesApi] = useFormValidEntriesMutation();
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

    const selectorCheck = (e) => {
        let newData;
        newData = detailRows.map((item) => {
            item.checked = e.currentTarget.checked;
            return item;
        });

        // Check if all items are checked
        const allChecked = newData.every(item => item.checked);

        setDetailRows([...newData]);

        // Update the isCheckedAll state
        setIsCheckedAll(allChecked);
    };

    const onSelectChange = (e, id) => {
        let newData = detailRows;
        let index = newData.findIndex((item) => item._id === id);
        newData[index].checked = e.currentTarget.checked;

        // Check if all items are checked
        const allChecked = newData.every(item => item.checked);

        // Update the isCheckedAll state
        setDetailRows([...newData]);
        setIsCheckedAll(allChecked);
    };

    const onPageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        refetch();
    };

    const handleBulkValid = () => {
        const checkedData = detailRows.filter((item) => {
            return item.checked == true;
        }).map((item) => {
            return item._id
        });
        
        getData();
        
        setSelectedRow(checkedData);
        setModalValid(true);
    }

    const closeModalValid = () => {
        setModalValid(false);
        setValidNotes('');
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoadingData(true);
        // companyAdd

        try {
            await validEntriesApi({ ids: selectedRow, note: validNotes, selection: selectedStep }).unwrap();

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
            closeModalValid();
            setIsLoadingData(false);
            setIsCheckedAll(false);
            await refetchHeader();
            await refetch();
        }
    }

    const handleCompanyChange = async (val) => {
        setCompanyAdd(val);
        setPositions(val.positions);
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

    return isGranted('entries_view') ? (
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
                                        {detailRows.some((item) => item.checked) && isGranted('entries_mark_valid') &&
                                            <>
                                                <li>
                                                    <Button
                                                        color="primary"
                                                        onClick={() => handleBulkValid()}
                                                    >
                                                        Mark as Valid
                                                    </Button>
                                                </li>

                                            </>
                                        }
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

                            <DataTable className="card-stretch mt-0 table-responsive">
                                <DataTableBody>
                                    <DataTableHead>
                                        {headers.validate && (
                                            <DataTableRow className="nk-tb-col-check">
                                                <div className="custom-control custom-control-sm custom-checkbox notext">
                                                    <input
                                                        type="checkbox"
                                                        className="custom-control-input"
                                                        checked={isCheckedAll}
                                                        onChange={(e) => selectorCheck(e)}
                                                        id="uid"
                                                    />
                                                    <label className="custom-control-label" htmlFor="uid"></label>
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
                                                <DataTableRow size="sm">
                                                    <span className="fw-bold text-dark">Created At</span>
                                                </DataTableRow>
                                                {/* <DataTableRow size="sm text-end">
                                                    <span className="fw-bold text-dark">Actions</span>
                                                </DataTableRow> */}
                                            </>
                                        )}
                                    </DataTableHead>
                                    {detailRows.map((item, index) => (
                                        <DataTableItem key={item._id}>
                                            <DataTableRow className="nk-tb-col-check">
                                                <div className="custom-control custom-control-sm custom-checkbox notext">
                                                    <input
                                                        type="checkbox"
                                                        className="custom-control-input"
                                                        defaultChecked={item.checked}
                                                        id={item._id + "uid1"}
                                                        key={Math.random()}
                                                        onChange={(e) => onSelectChange(e, item._id)} />
                                                    <label className="custom-control-label" htmlFor={item._id + "uid1"}></label>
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
                                                <DataTableRow size="sm" key={index}>
                                                </DataTableRow>
                                            )}
                                            <DataTableRow size="sm" className="no-wrap">
                                                <span>
                                                    {moment(item.createdAt).format('ddd, MMM YYYY HH:mm:ss')}
                                                </span>
                                            </DataTableRow>
                                            {/* <DataTableRow size="sm" className="nk-tb-col-tools">
                                                {(headers.validate && (isGranted('entries_mark_valid') || isGranted('entries_delete'))) && (
                                                    <ul className="nk-tb-actions gx-1">
                                                        <li>
                                                            <UncontrolledDropdown>
                                                                <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                                                    <Icon name="more-h"></Icon>
                                                                </DropdownToggle>
                                                                <DropdownMenu end>
                                                                    <ul className="link-list-opt no-bdr">
                                                                        {isGranted('entries_mark_valid') && (
                                                                            <li onClick={() => { }}>
                                                                                <DropdownItem
                                                                                    tag="a"
                                                                                    href="#approve"
                                                                                    onClick={(ev) => {
                                                                                        ev.preventDefault();
                                                                                        setModalValid(true);
                                                                                        setSelectedRow([item._id]);
                                                                                    }}
                                                                                >
                                                                                    <Icon name="check"></Icon>
                                                                                    <span>Mark as valid</span>
                                                                                </DropdownItem>
                                                                            </li>
                                                                        )}
                                                                        {isGranted('entries_delete') && (
                                                                            <li onClick={() => { }}>
                                                                                <DropdownItem
                                                                                    tag="a"
                                                                                    href="#approve"
                                                                                    onClick={(ev) => {
                                                                                        ev.preventDefault();
                                                                                    }}
                                                                                >
                                                                                    <Icon name="trash"></Icon>
                                                                                    <span>Remove</span>
                                                                                </DropdownItem>
                                                                            </li>
                                                                        )}
                                                                    </ul>
                                                                </DropdownMenu>
                                                            </UncontrolledDropdown>
                                                        </li>
                                                    </ul>
                                                )}
                                            </DataTableRow> */}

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

                {isGranted('entries_mark_valid') && (
                    <Modal isOpen={modalValid} toggle={() => closeModalValid()} className="modal-dialog-centered" size="md">
                        <ModalBody>
                            <a
                                href="#cancel"
                                onClick={(ev) => {
                                    ev.preventDefault();
                                    closeModalValid()
                                }}
                                className="close"
                            >
                                <Icon name="cross-sm"></Icon>
                            </a>

                            <div className="p-2">
                                <h5 className="title">Mark as Valid Entries</h5>
                                <div className="mt-4">
                                    <Form className="row gy-4" onSubmit={handleSubmit}>
                                        <Col md="6">
                                            <div className="form-group">
                                                <label className="form-label">Company <sup className="text-danger">*</sup></label>
                                                <div className="form-wrap">
                                                    <RSelect
                                                        options={companies?.map((item) => ({
                                                            label: item.company_name,
                                                            value: item.company_id,
                                                            positions: item.positions,
                                                        }))}
                                                        value={companyAdd}
                                                        className="w-full"
                                                        placeholder="Select Company"
                                                        onChange={(val) => handleCompanyChange(val)}
                                                    />
                                                </div>
                                            </div>
                                        </Col>
                                        <Col md="6">
                                            <div className="form-group">
                                                <label className="form-label">Position</label>
                                                <div className="form-wrap">
                                                    <RSelect
                                                        isMulti
                                                        isDisabled={positions.length == 0}
                                                        options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                                                        className="w-full"
                                                        placeholder="Select Position"
                                                        value={positionAdd}
                                                        onChange={(val) => setPositionAdd(val)}
                                                    />
                                                </div>
                                            </div>
                                        </Col>
                                        <Col md="12">
                                            <div className="form-group">
                                                <label className="form-label">Note</label>
                                                <textarea
                                                    value={validNotes}
                                                    placeholder=""
                                                    onChange={(e) => setValidNotes(e.target.value)}
                                                    className="form-control-xl form-control no-resize"
                                                    required
                                                />
                                            </div>
                                        </Col>                                        
                                        <Col size="12">
                                            <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                                                <li>
                                                    <Button color="primary" size="md" type="submit">
                                                        {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Submit"}
                                                    </Button>
                                                </li>
                                                <li>
                                                    <a
                                                        href="#cancel"
                                                        onClick={(ev) => {
                                                            ev.preventDefault();
                                                            closeModalValid();
                                                        }}
                                                        className="link link-light"
                                                    >
                                                        Cancel
                                                    </a>
                                                </li>
                                            </ul>
                                        </Col>

                                    </Form>
                                </div>
                            </div>
                        </ModalBody>
                    </Modal>
                )}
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
