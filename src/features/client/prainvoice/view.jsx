import React, { useEffect, useState } from "react";

import moment from 'moment';
import Swal from "sweetalert2";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { memoizedUserSelector } from "../../../store/reducers/authSlice";
import { usePrainvoiceApprovedMutation, usePrainvoiceCheckedMutation, usePrainvoiceDetailDataQuery, usePrainvoiceDetailHeaderQuery } from "./prainvoiceApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, UserAvatar } from "../../../components/Component";

import './index.css';

const PrainvoiceView = () => {
    const title = 'Prainvoice Detail';
    const location = useLocation();
    const user = useSelector(memoizedUserSelector);
    const { id } = location.state;

    const [sm, updateSm] = useState(false);
    const [isLoadingApproval, setIsLoadingApproval] = useState({ checked: false, approve: false, publish: false });
    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage, setItemPerPage] = useState(20);
    const [prainvoiceHeader, setPrainvoiceHeader] = useState(null);
    const [prainvoicedetail, setPrainvoiceDetail] = useState([]);
    const [alert, setAlert] = useState({
        type: '',
        message: '',
        open: false,
    });

    const { data: headers, refetch } = usePrainvoiceDetailHeaderQuery(id);
    const { data: details, isLoading, isFetching } = usePrainvoiceDetailDataQuery({
        id,
        filters: {
            page: currentPage,
            limit: itemPerPage,
        }
    });

    const [checkedPrainvoiceApi] = usePrainvoiceCheckedMutation();
    const [approvedPrainvoiceApi] = usePrainvoiceApprovedMutation();

    useEffect(() => {
        if (details && headers) {
            setPrainvoiceHeader(headers);
            setPrainvoiceDetail(details);
        }

    }, [details, headers]);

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


    const handleChecked = () => {
        Swal.fire({
            title: `Checked Prainvoice?`,
            text: "Are you sure want to Checked this prainvoice?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, Checked`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    setIsLoadingApproval({ ...isLoadingApproval, checked: true });
                    await checkedPrainvoiceApi(id).unwrap();

                    setAlert({
                        open: true,
                        message: `Prainvoice has been Checked`,
                        type: 'success',
                    });
                } catch (error) {
                    setAlert({
                        open: true,
                        message: error?.data?.message || error.message,
                        type: 'danger',
                    })
                } finally {
                    await refetch();
                    setIsLoadingApproval({ ...isLoadingApproval, checked: false });
                }
            }
        });
    }

    const handleApprove = () => {
        Swal.fire({
            title: `Approve Prainvoice?`,
            text: "Are you sure want to Approve this prainvoice?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, Approve`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    setIsLoadingApproval({ ...isLoadingApproval, approve: true });
                    await approvedPrainvoiceApi(id).unwrap();

                    setAlert({
                        open: true,
                        message: `Prainvoice has been Approved`,
                        type: 'success',
                    });
                } catch (error) {
                    setAlert({
                        open: true,
                        message: error?.data?.message || error.message,
                        type: 'danger',
                    })
                } finally {
                    await refetch();
                    setIsLoadingApproval({ ...isLoadingApproval, approve: false });
                }
            }
        });
    }

    const onLimitChange = (value) => {
        setItemPerPage(value);
        refetch();
    }

    const onPageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        refetch();
    };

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
                            <BlockDes className="text-soft">
                                <span>
                                    <Badge color={(headers && headers?.invoice_company_status > 0) ? 'primary' : 'light'} className="me-1">1 Operator UGBM</Badge>
                                    <Badge color={(headers && headers?.invoice_company_status > 1) ? 'primary' : 'light'} className="me-1">2 Supervisor UGBM</Badge>
                                    <Badge color={(headers && headers?.invoice_company_status > 2) ? 'primary' : 'light'} className="me-1">3 Manager UGBM</Badge>
                                    <Badge color={(headers && headers?.invoice_company_status > 3) ? 'primary' : 'light'} className="me-1">4 Supervisor {headers && headers?.company_name}</Badge>
                                    <Badge color={(headers && headers?.invoice_company_status > 4) ? 'primary' : 'light'} className="me-1">5 Manager {headers && headers?.company_name}</Badge>
                                </span>
                            </BlockDes>
                        </BlockHeadContent>
                        <BlockHeadContent>
                            <div className="toggle-wrap nk-block-tools-toggle">
                                <Button
                                    className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
                                    onClick={() => updateSm(!sm)}
                                >
                                    <Icon name="menu-alt-r"></Icon>
                                </Button>
                                <div className="toggle-expand-content" >
                                    <ul className="nk-block-tools g-3">
                                        {/* Operator Stage */}
                                        {(prainvoiceHeader && user.user_role == 'supervisor' && prainvoiceHeader.invoice_company_status == 3) && (
                                            <li onClick={() => handleChecked()}>
                                                <Link tag="a" className="btn btn-success" onClick={(e) => {
                                                    e.preventDefault();
                                                }}>
                                                    {isLoadingApproval.checked ? <Spinner color="dark" size='sm' /> : 'Checked'}
                                                </Link>
                                            </li>
                                        )}

                                        {/* Manager Stage */}
                                        {(prainvoiceHeader && user.user_role == 'manager' && prainvoiceHeader.invoice_company_status == 4) && (
                                            <li onClick={() => handleApprove()}>
                                                <Link tag="a" className="btn btn-success" onClick={(e) => {
                                                    e.preventDefault();
                                                }}>
                                                    {isLoadingApproval.approve ? <Spinner color="dark" size='sm' /> : 'Approve'}
                                                </Link>
                                            </li>
                                        )}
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
                    {(prainvoiceHeader != null && !isFetching) ? (
                        <>
                            <DataTable className="card-stretch">
                                <div className="card-inner">
                                    <Row>
                                        <Col md="2">
                                            <small className="tb-head">GROUP</small>
                                            <h5>{prainvoiceHeader.company_group_name != null ? `${prainvoiceHeader.company_group_name}` : ''}</h5>
                                        </Col>
                                        <Col md="2">
                                            <small className="tb-head">PERIODE</small>
                                            <h5>{moment(`${prainvoiceHeader.invoice_company_year}-${prainvoiceHeader.invoice_company_month}-01`, 'YYYY-MM-DD').format('MMMM YYYY')}</h5>
                                        </Col>
                                        <Col md="3">
                                            <small className="tb-head">ATTENDANCE</small>
                                            <h5>
                                                <span>{moment(prainvoiceHeader.invoice_company_att_start).format('DD MMM YYYY')}</span>
                                                {' '} - {' '}
                                                <span>{moment(prainvoiceHeader.invoice_company_att_end).format('DD MMM YYYY')}</span>
                                            </h5>
                                        </Col>
                                        <Col md="2">
                                            <small className="tb-head">TOTAL EMPLOYEE</small>
                                            <h5>
                                                <span>
                                                    {prainvoiceHeader.invoice_company_total_employee}
                                                </span>
                                                {prainvoiceHeader.invoice_company_total_done > 0 ? <span>
                                                    {` / ${prainvoiceHeader?.invoice_company_total_done}`}
                                                </span> : ''}
                                            </h5>
                                        </Col>
                                    </Row>
                                </div>
                            </DataTable>
                            <DataTable className="card-stretch mt-0 table-payslip-summary">
                                <DataTableBody>
                                    <DataTableHead>
                                        <DataTableRow size="lg" style={{ width: '1000px' }}>
                                            <span className="text-dark">Name / Position</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-dark">NIP</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-dark">Group</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-dark">Branch</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black">Status</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Basic Salary</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">UMP</span>
                                        </DataTableRow>
                                        {headers?.allowance.map((item, index) => (
                                            <DataTableRow size="sm" key={index}>
                                                <span className="text-black no-wrap">{item.invoice_template_name}</span>
                                            </DataTableRow>
                                        ))}
                                        {headers?.earning.map((item, index) => (
                                            <DataTableRow size="sm" key={index}>
                                                <span className="text-black no-wrap">{item.invoice_template_name}</span>
                                            </DataTableRow>
                                        ))}
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Rapel</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">{headers?.company_label_overtime}</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">{headers?.company_label_meal_overtime}</span>
                                        </DataTableRow>
                                        {headers.company_absence_deduction_invoice && (
                                            <DataTableRow size="sm">
                                                <span className="text-black no-wrap">Pot. Ketidakhadiran</span>
                                            </DataTableRow>
                                        )}
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Total Earning</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Uang Muka</span>
                                        </DataTableRow>
                                        {headers?.insurance.map((item, index) => (
                                            <DataTableRow size="sm" key={index}>
                                                <span className="text-black no-wrap">{item.invoice_template_name}</span>
                                            </DataTableRow>
                                        ))}
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">THR</span>
                                        </DataTableRow>
                                        {headers?.taxStatus && (
                                            <DataTableRow size="sm">
                                                <span className="text-black no-wrap">Pot. Pph21</span>
                                            </DataTableRow>
                                        )}
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Tagihan Per Pegawai</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Management Fee</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Ppn</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm">
                                            <span className="text-black no-wrap">Total Tagihan</span>
                                        </DataTableRow>
                                    </DataTableHead>
                                    {/*Head*/}
                                    {prainvoicedetail?.docs?.map((item, idx) => {
                                        return (
                                            <DataTableItem key={idx}>
                                                <DataTableRow className="nk-tb-col-tool">
                                                    <div className="d-flex justify-between">
                                                        <Link onClick={(ev) => { onViewClick(ev, item.salary_id); }}>
                                                            <div className="user-card">
                                                                <UserAvatar
                                                                    theme={item.avatarBg}
                                                                    className="sm"
                                                                    text={findUpper(item.employee_name)}
                                                                    image={item.image}
                                                                ></UserAvatar>
                                                                <div className="user-name">
                                                                    <span className="tb-lead">{item.employee_name}</span>
                                                                    <span className="text-muted fw-normal">{item.position_name}</span>
                                                                </div>
                                                            </div>
                                                        </Link>
                                                        <UncontrolledDropdown>
                                                            <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                                                <Icon name="more-h"></Icon>
                                                            </DropdownToggle>
                                                            <DropdownMenu end>
                                                                <ul className="link-list-opt no-bdr">
                                                                    <li>
                                                                        <DropdownItem
                                                                            tag="a"
                                                                            href="#edit"
                                                                            onClick={(ev) => {
                                                                                onViewClick(ev, item.salary_id);
                                                                            }}
                                                                        >
                                                                            <span>View Detail</span>
                                                                        </DropdownItem>
                                                                    </li>
                                                                    <li>
                                                                        <DropdownItem
                                                                            tag="a"
                                                                            href="#edit"
                                                                            onClick={(ev) => {
                                                                                onBenefitClick(ev, item.salary_id);
                                                                            }}
                                                                        >
                                                                            <span>View Benefit</span>
                                                                        </DropdownItem>
                                                                    </li>
                                                                </ul>
                                                            </DropdownMenu>
                                                        </UncontrolledDropdown>
                                                    </div>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="text-dark">{item.employee_nip}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">{item.company_group_name}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">{item.branch_name}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text">{item.status_name}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_basic)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_ump)}</span>
                                                </DataTableRow>
                                                {item?.allowance?.map((allowance) => (
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(allowance.invoice_earning_value)}</span>
                                                    </DataTableRow>
                                                ))}
                                                {item?.earning?.map((earning) => (
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(earning.invoice_earning_value)}</span>
                                                    </DataTableRow>
                                                ))}
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_rapel)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_overtime)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_overtime_meal)}</span>
                                                </DataTableRow>
                                                {headers.company_absence_deduction_invoice && (
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.recapitulation_absent_value)}</span>
                                                    </DataTableRow>
                                                )}
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_total_earning)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_uang_muka)}</span>
                                                </DataTableRow>
                                                {item?.insurance?.map((insurance) => (
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(insurance.invoice_deduction_value)}</span>
                                                    </DataTableRow>
                                                ))}
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_thr)}</span>
                                                </DataTableRow>
                                                {headers?.taxStatus && (
                                                    <>
                                                        <DataTableRow size="sm">
                                                            <span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_pph21)}</span>
                                                        </DataTableRow>
                                                    </>
                                                )}
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_subtotal)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_management_fee)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_ppn)}</span>
                                                </DataTableRow>
                                                <DataTableRow size="sm">
                                                    <span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_total)}</span>
                                                </DataTableRow>
                                            </DataTableItem>
                                        );
                                    })}
                                </DataTableBody>

                                {prainvoicedetail?.docs?.length == 0 && <div className="card-inner py-2">
                                    <div className="text-center">
                                        <span className="text-silent">No Prainvoice generated</span>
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
                        <div className="d-flex justify-between">
                            {!isLoading && prainvoicedetail?.docs?.length > 0 && (
                                <>
                                    <PaginationComponent
                                        itemPerPage={prainvoicedetail?.limit}
                                        totalItems={prainvoicedetail?.totalData}
                                        paginate={onPageChange}
                                        currentPage={currentPage}
                                    />
                                    <div>
                                        <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (prainvoicedetail?.totalData) ? (prainvoicedetail?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(prainvoicedetail?.totalData ?? 0) : 0}</span>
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
                                </>
                            )}
                        </div>
                    </div>
                </Block>
            </Content>
        </React.Fragment >
    );
};
export default PrainvoiceView;
