import React, { useEffect, useState } from "react";

import moment from 'moment';
import { Link, useLocation } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { useRecapitulationDetailQuery } from "./recapitulationApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, UserAvatar } from "../../../components/Component";

const RecapDetail = () => {
    const title = 'Recapitulation Detail';
    const location = useLocation();
    const { id } = location.state;

    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage, setItemPerPage] = useState(20);
    const [recapDetail, setRecapDetail] = useState([]);
    const [recapHeader, setRecapHeader] = useState(null);
    const [alert, setAlert] = useState({
        type: '',
        message: '',
        open: false,
    })

    const { data: recapitulation, isLoading, isFetching, refetch } = useRecapitulationDetailQuery({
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
        if (recapitulation) {
            setRecapHeader(recapitulation.header);
            setRecapDetail(recapitulation.detail);
        }
    }, [recapitulation]);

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
                            <BlockDes className="text-soft">
                                <span>
                                    <Badge color={(recapHeader && recapHeader?.recap_branch_status > 0) ? 'primary' : 'light'} className="me-1">1 Operator Branch</Badge>
                                    <Badge color={(recapHeader && recapHeader?.recap_branch_status > 1) ? 'primary' : 'light'} className="me-1">2 Supervisor Branch</Badge>
                                    <Badge color={(recapHeader && recapHeader?.recap_branch_status > 2) ? 'primary' : 'light'} className="me-1">3 Manager Branch</Badge>
                                    <Badge color={(recapHeader && recapHeader?.recap_branch_status > 3) ? 'primary' : 'light'} className="me-1">4 Operator Admin</Badge>
                                    <Badge color={(recapHeader && recapHeader?.recap_branch_status > 4) ? 'primary' : 'light'} className="me-1">5 Supervisor Admin</Badge>
                                    <Badge color={(recapHeader && recapHeader?.recap_branch_status > 5) ? 'primary' : 'light'} className="me-1">6 Manager Admin</Badge>
                                </span>
                            </BlockDes>
                        </BlockHeadContent>
                        <BlockHeadContent>
                        </BlockHeadContent>
                    </BlockBetween>
                    {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                        <Icon name="check-circle" />
                        {alert.message}
                    </UncontrolledAlert>}
                </BlockHead>

                <Block>
                    <DataTable className="card-stretch">
                        <div className="card-inner">
                            <Row className="justify-content-between">
                                <Col md="3">
                                    <small className="tb-head">COMPANY</small>
                                    <h5>{recapHeader && recapHeader.company_name}</h5>
                                </Col>
                                <Col md="2">
                                    <small className="tb-head">BRANCH</small>
                                    <h5>{recapHeader && recapHeader.branch_name}</h5>
                                </Col>
                                <Col md="2">
                                    <small className="tb-head">PERIODE</small>
                                    <h5>{recapHeader && moment(`${recapHeader.recap_branch_year}-${recapHeader.recap_branch_month}-01`, 'YYYY-MM-DD').format('MMMM YYYY')}</h5>
                                </Col>
                                <Col md="3">
                                    <small className="tb-head">ATTENDANCE</small>
                                    <h5>
                                        <span>{recapitulation && moment(recapitulation.header.recap_branch_att_start).format('DD MMM YYYY')}</span>
                                        {' '} - {' '}
                                        <span>{recapitulation && moment(recapitulation.header.recap_branch_att_end).format('DD MMM YYYY')}</span>
                                    </h5>
                                </Col>
                                <Col md="2">
                                    <small className="tb-head">TOTAL EMPLOYEE</small>
                                    <h5>
                                        <span>
                                            {recapitulation && recapitulation.header.recap_branch_employee}
                                        </span>
                                        {recapDetail && recapDetail.totalData > 0 ? <span>
                                            {` / ${recapDetail?.totalData}`}
                                        </span> : ''}
                                    </h5>
                                </Col>
                            </Row>
                        </div>
                        <DataTableBody compact>
                            <DataTableHead>
                                <DataTableRow size="md">
                                    <span className="sub-text">Name</span>
                                </DataTableRow>
                                <DataTableRow>
                                    <span className="sub-text">NIP</span>
                                </DataTableRow>
                                <DataTableRow size="lg">
                                    <span className="sub-text">Overtime</span>
                                </DataTableRow>
                                <DataTableRow size="sm">
                                    <span className="sub-text">BUML</span>
                                </DataTableRow>
                                <DataTableRow size="md">
                                    <span className="sub-text">LATE</span>
                                </DataTableRow>
                                <DataTableRow size="md">
                                    <span className="sub-text">ABSENT</span>
                                </DataTableRow>
                            </DataTableHead>

                            {/*Head*/}
                            {!isFetching && recapDetail.docs?.map((item) => {
                                return (
                                    <DataTableItem key={item.recapitulation_id}>
                                        <DataTableRow>
                                            <div className="user-card">
                                                <UserAvatar
                                                    theme={item.avatarBg}
                                                    className="xs"
                                                    text={findUpper(item.employee_name)}
                                                    image={item.image}
                                                ></UserAvatar>
                                                <div className="user-name">
                                                    <span className="tb-lead">{item.employee_name}</span>
                                                    <span className="text-muted fw-normal">{item.position_name}</span>
                                                </div>
                                            </div>
                                        </DataTableRow>
                                        <DataTableRow>
                                            <span className="tb-lead">{item.employee_nip} </span>
                                        </DataTableRow>
                                        <DataTableRow size="lg">
                                            <span>{item.recapitulation_overtime_effective_hours}</span>
                                        </DataTableRow>
                                        <DataTableRow>
                                            <span>{item.recapitulation_overtime_meal}</span>
                                        </DataTableRow>
                                        <DataTableRow size="md">
                                            <span>{item.recapitulation_late}</span>
                                        </DataTableRow>
                                        <DataTableRow size="md">
                                            <span>{item.recapitulation_absent}</span>
                                        </DataTableRow>
                                    </DataTableItem>
                                );
                            })}

                        </DataTableBody>

                        <div className="card-inner py-2">
                            <div className="text-center">
                                {isFetching && <Spinner />}
                                {recapDetail?.docs?.length == 0 && <span className="text-silent">No employee found</span>}
                            </div>
                            <div className="d-flex justify-between">
                                {!isLoading && recapDetail?.docs?.length > 0 && (
                                    <PaginationComponent
                                        itemPerPage={recapDetail.limit}
                                        totalItems={recapDetail.totalData}
                                        paginate={onPageChange}
                                        currentPage={currentPage}
                                    />
                                )}
                                <div>
                                    <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (recapDetail.totalData) ? (recapDetail.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(recapDetail.totalData ?? 0) : 0}</span>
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
                        </div>
                    </DataTable>
                </Block>
            </Content>
        </React.Fragment>
    );
};
export default RecapDetail;
