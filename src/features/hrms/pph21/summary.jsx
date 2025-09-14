import React, { useEffect, useMemo, useState } from "react";

import moment from 'moment';
import { debounce } from 'lodash';
import download from "downloadjs";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { DropdownItem, DropdownMenu, DropdownToggle, Progress, Spinner, UncontrolledDropdown } from "reactstrap";

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { findUpper, formatNumber } from "@utils/utils";
import { selectCurrentToken } from "@store/reducers/authSlice";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, RSelect, UserAvatar } from "@components/Component";

import ImportModal from "./importModal";
import { usePph21ExportCsvMutation, usePph21ExportExcelMutation, usePph21ImportMutation, usePph21DetailHeaderQuery, usePph21DetailDataQuery } from "./pph21Api";
import { useLazyCompanyPositionMiscListQuery } from "../../../utils/miscHrmsApi";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const PphSummary = () => {
    const title = 'Pph21 Summary';
    const location = useLocation();
    const token = useSelector(selectCurrentToken);
    const { id } = location.state;
    const { canAccess } = useAccess();

    const [positions, setPositions] = useState([]);
    const [isLoadingExport, setIsLoadingExport] = useState(false);
    const [isLoadingUpload, setIsLoadingUpload] = useState(false);
    const [modalImport, setModalImport] = useState(false);
    const [importData, setImportData] = useState({ type: '' });
    const [header, setHeader] = useState({});
    const [detail, setDetail] = useState({});
    const [filterPosTemp, setFilterPosTemp] = useState([]);
    const [filterPos, setFilterPos] = useState([]);
    const [filterSearch, setFilterSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage, setItemPerPage] = useState(20);
    const [isOnProgressWorker, setIsOnProgressWorker] = useState(false);
    const [progress, setProgress] = useState(0);
    const [progressText, setProgressText] = useState('Waiting');
    const [otherJobs, setOtherJobs] = useState(0);
    const [alert, setAlert] = useState({
        type: '',
        message: '',
        open: false,
    });

    const [exportPph21CsvApi] = usePph21ExportCsvMutation();
    const [exportPph21ExcelApi] = usePph21ExportExcelMutation();
    const [importPph21Api] = usePph21ImportMutation();
    const { data: headers, refetch } = usePph21DetailHeaderQuery(id);
    const { data: details, isLoading, isFetching, refetch: refetchDetail } = usePph21DetailDataQuery({
        id,
        filters: {
            page: currentPage,
            limit: itemPerPage,
            search: filterSearch,
            position: filterPos.map((item) => item.value),
        }
    });

    const [getPositionCompanyApi] = useLazyCompanyPositionMiscListQuery();

    const getData = async (companyId) => {
        const { data: employees } = await getPositionCompanyApi({ company: companyId });
        setPositions(employees);
    }

    useEffect(() => {
        if (details && headers) {
            if (headers && headers.company_id) {
                getData(headers.company_id);
            }

            setHeader(headers);
            setDetail(details);
        }
    }, [headers, details]);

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

    useEffect(() => {
        const retryTimeoutRef = { current: null };
        const sseRef = { current: null };

        function connectSSE(retryCount = 0) {
            const sse = new EventSource(`${import.meta.env.VITE_API_URL}/api/v1/hrms/pph21/${id}/process`, {
                withCredentials: true,
                authorizationHeader: `Bearer ${token}`
            });

            sseRef.current = sse;

            async function getRealtimeData(data) {
                if (data.totalDone == 0 && data.totalProcess == 0) {
                    if (isOnProgressWorker) {
                        await refetch();
                        await refetchDetail();
                    }
                    setProgress(0);
                    setIsOnProgressWorker(false);
                } else {
                    setIsOnProgressWorker(true);
                    if (data.totalDone == 1) {
                        setProgressText('Finalizing');
                    } else if (data.totalDone != data.totalProcess) {
                        setOtherJobs(0);
                        setProgressText('Processing');
                    } else {
                        if (data.otherJobs > 0) {
                            setOtherJobs(data.otherJobs);
                        }
                        setProgressText('Waiting');
                    }

                    const totalDone = data.totalDone || 0;
                    const totalProcess = data.totalProcess || 0;

                    // Handle division by zero
                    const percentage = totalProcess === 0 ? 0 : (totalDone / totalProcess) * 100;
                    setProgress(percentage.toFixed(1));
                }
            }

            sse.onmessage = async (event) => {
                await getRealtimeData(JSON.parse(event.data));
            };

            sse.onerror = () => {
                console.error("SSE disconnected, retrying...");

                sse.close();

                // Exponential backoff retry
                const delay = Math.min(1000 * 2 ** retryCount, 30000); // max 30s
                retryTimeoutRef.current = setTimeout(() => {
                    connectSSE(retryCount + 1);
                }, delay);
            };
        }

        connectSSE();

        return () => {
            if (sseRef.current) {
                sseRef.current.close();
            }
            if (retryTimeoutRef.current) {
                clearTimeout(retryTimeoutRef.current);
            }
        };
    }, []);

    const filterSeachChanges = useMemo(() => {
        return debounce((e) => setFilterSearch(e.target.value), 300);
    }, []);

    const onLimitChange = (value) => {
        setItemPerPage(value);
        refetch();
    }

    const onPageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        refetch();
    };

    const handleImport = async (event) => {
        setIsLoadingUpload(true);

        try {
            const formValues = new FormData();
            formValues.append('file', event.file);
            formValues.append('type', event.type.value);

            await importPph21Api({ id: id, body: formValues }).unwrap();
            setIsOnProgressWorker(true);
            setProgress(0);
            setProgressText('Waiting');
            setModalImport(false);
            setAlert({
                open: true,
                message: `Recapitulation import has been scheduled`,
                type: 'success',
            });
        } catch (error) {
            setAlert({
                open: true,
                message: error?.data?.message || error.message,
                type: 'danger',
            })
        } finally {
            setImportData({
                type: '',
                allowance: '',
                insurance: '',
                file: '',
            });
            setModalImport(false);
            setIsLoadingUpload(false);
        }
    }

    const handleExport = async (type) => {
        setIsLoadingExport(true);
        try {
            if (type == 'excel') {
                const { data } = await exportPph21ExcelApi({
                    id,
                    filters: {
                        page: currentPage,
                        limit: itemPerPage,
                        search: filterSearch,
                        position: filterPos.map((item) => item.value),
                    }
                });
                download(data, 'pph21.xlsx');
            } else {
                const { data } = await exportPph21CsvApi({
                    id,
                    filters: {
                        page: currentPage,
                        limit: itemPerPage,
                        search: filterSearch,
                        position: filterPos.map((item) => item.value),
                    }
                });

                download(data, 'pph21.csv');
            }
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

    const onFilterDropdownApply = () => {
        setFilterPos(filterPosTemp);
    }

    const onFilterDropdownReset = () => {
        setFilterPos([]);
        setFilterPosTemp([]);
    }

    return canAccess('pph21_detail') ? (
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
                            <ul className="nk-block-tools g-3">
                                {/* <li>
                                    <Link tag="a" className="btn btn-light" onClick={(e) => {
                                        e.preventDefault();
                                        setModalImport(true);
                                    }}>
                                        Update Item
                                    </Link>
                                </li> */}
                            </ul>
                        </BlockHeadContent>
                    </BlockBetween>
                </BlockHead>
                {console.log(header)}
                <Block>
                    {header != null ? (
                        <>
                            <DataTable className="card-stretch">
                                <div className="card-inner">
                                    <Row>
                                        <Col md="3">
                                            <small className="tb-head">COMPANY</small>
                                            <h5>{header.company_name}</h5>
                                        </Col>
                                        <Col md="2">
                                            <small className="tb-head">PERIODE</small>
                                            <h5>{moment(`${header.invoice_company_year}-${header.invoice_company_month}-01`, 'YYYY-MM-DD').format('MMMM YYYY')}</h5>
                                        </Col>
                                        <Col md="3">
                                            <small className="tb-head">TOTAL EMPLOYEE</small>
                                            <h5>
                                                <span>
                                                    {header.invoice_company_total_employee}
                                                </span>
                                                {header.invoice_company_total_done > 0 ? <span>
                                                    {` / ${header?.invoice_company_total_done}`}
                                                </span> : ''}
                                            </h5>
                                        </Col>
                                    </Row>
                                </div>
                                <div className="card-inner " style={{ padding: '15px' }}>
                                    <div className="card-title-group mx-1">
                                        <div className="card-tools">
                                            <ul className="nk-block-tools g-3">
                                                <li>
                                                    <div className="form-inline flex-nowrap gx-3">
                                                        <div className="form-wrap">
                                                            <RSelect
                                                                isMulti
                                                                options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                                                                className="w-300px"
                                                                placeholder="Filter Position"
                                                                value={filterPosTemp}
                                                                onChange={(val) => setFilterPosTemp(val)}
                                                            />
                                                        </div>
                                                        <div className="btn-wrap">
                                                            <span className="d-none d-md-block">
                                                                <Button
                                                                    disabled={filterPosTemp.length == 0}
                                                                    color="light"
                                                                    outline
                                                                    className="btn-dim"
                                                                    onClick={() => onFilterDropdownApply()}
                                                                >
                                                                    Apply
                                                                </Button>
                                                                {filterPos.length > 0 && <Button
                                                                    color="danger"
                                                                    outline
                                                                    className="btn ms-1"
                                                                    onClick={() => onFilterDropdownReset()}
                                                                >
                                                                    Reset
                                                                </Button>}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </li>
                                                {isOnProgressWorker ? (
                                                    <li>
                                                        <div className="w-250px d-flex flex-column">
                                                            <span>{progressText} {otherJobs > 0 ? `${otherJobs} Process` : progress != 0 && `(${progress}%)`} </span>
                                                            <Progress striped animated value={progress} className="progress-lg bg-light">
                                                            </Progress>
                                                        </div>
                                                    </li>
                                                ) : (
                                                    <>
                                                        <li>
                                                            <UncontrolledDropdown>
                                                                <DropdownToggle tag="a" className="btn btn-light">
                                                                    {isLoadingExport ? <Spinner color="dark" size='sm' /> : 'Export'}
                                                                </DropdownToggle>
                                                                <DropdownMenu end className="dropdown-menu-xs">
                                                                    <ul className="link-check">
                                                                        <li>
                                                                            <DropdownItem
                                                                                tag="a"
                                                                                href="#dropdownitem"
                                                                                onClick={(ev) => {
                                                                                    ev.preventDefault();
                                                                                    handleExport('excel');
                                                                                }}
                                                                            >
                                                                                Export to Excel
                                                                            </DropdownItem>
                                                                        </li>
                                                                        <li>
                                                                            <DropdownItem
                                                                                tag="a"
                                                                                href="#dropdownitem"
                                                                                onClick={(ev) => {
                                                                                    ev.preventDefault();
                                                                                    handleExport('csv');
                                                                                }}
                                                                            >
                                                                                Export to CSV
                                                                            </DropdownItem>
                                                                        </li>
                                                                    </ul>
                                                                </DropdownMenu>
                                                            </UncontrolledDropdown>
                                                        </li>
                                                    </>
                                                )}
                                            </ul>
                                        </div>
                                        <div className="card-tools">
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
                                                            placeholder="Search Name or NIP"
                                                            onChange={filterSeachChanges}
                                                        />
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </DataTable>
                            {!isFetching && (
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
                                                <span className="text-dark">Position</span>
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
                                            <DataTableRow size="sm">
                                                <span className="text-black no-wrap">Allowance</span>
                                            </DataTableRow>
                                            <DataTableRow size="sm">
                                                <span className="text-black no-wrap">Gross Up</span>
                                            </DataTableRow>
                                            <DataTableRow size="sm">
                                                <span className="text-black no-wrap">Total Earning</span>
                                            </DataTableRow>
                                            <DataTableRow size="sm">
                                                <span className="text-black no-wrap">THR</span>
                                            </DataTableRow>
                                            <DataTableRow size="sm">
                                                <span className="text-black no-wrap">JKK</span>
                                            </DataTableRow>
                                            <DataTableRow size="sm">
                                                <span className="text-black no-wrap">JKM</span>
                                            </DataTableRow>
                                            <DataTableRow size="sm">
                                                <span className="text-black no-wrap">BPJS Kesehatan</span>
                                            </DataTableRow>
                                            <DataTableRow size="sm">
                                                <span className="text-black no-wrap">Bruto</span>
                                            </DataTableRow>
                                            <DataTableRow size="sm">
                                                <span className="text-black no-wrap">JP</span>
                                            </DataTableRow>
                                            <DataTableRow size="sm">
                                                <span className="text-black no-wrap">JHT</span>
                                            </DataTableRow>
                                            {header.invoice_company_month == '12' && (
                                                <>
                                                    <DataTableRow size="sm">
                                                        <span className="text-black no-wrap">NETTO</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="text-black no-wrap">PKP</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="text-black no-wrap">PTKP</span>
                                                    </DataTableRow>
                                                </>
                                            )}
                                            <DataTableRow size="sm">
                                                <span className="text-black no-wrap">PPh 21</span>
                                            </DataTableRow>
                                            <DataTableRow size="sm">
                                                <span className="text-black no-wrap">Total PPh 21</span>
                                            </DataTableRow>
                                        </DataTableHead>
                                        {detail?.docs?.map((item) => {
                                            return (
                                                <DataTableItem key={item.pph_id}>
                                                    <DataTableRow className="nk-tb-col-tool">
                                                        <div className="d-flex justify-between">
                                                            <Link onClick={(ev) => { onViewClick(ev, item.salary_id); }}>
                                                                <div className="user-card">
                                                                    <UserAvatar theme={item.avatarBg} className="sq" text={findUpper(item.employee_name)} image={item.employee_image} />
                                                                    <div className="user-name">
                                                                        <span className="tb-lead">{item.employee_name}</span>
                                                                        <span className="text-muted fw-normal">{item.position_name}</span>
                                                                    </div>
                                                                </div>
                                                            </Link>
                                                        </div>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="text-dark">{item.employee_nip}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">{item.position_name}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text">{item.company_group_name}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">{item.branch_name}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text">{item.status_name}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_basic_salary)}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_ump)}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_allowance)}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_grossup)}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_total_earning)}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_thr)}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_jkk)}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_jkm)}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_bpjs_kesehatan)}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_bruto)}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_jp)}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_jht)}</span>
                                                    </DataTableRow>
                                                    {header.invoice_company_month == '12' && (
                                                        <>
                                                            <DataTableRow size="sm">
                                                                <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_net)}</span>
                                                            </DataTableRow>
                                                            <DataTableRow size="sm">
                                                                <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_pkp)}</span>
                                                            </DataTableRow>
                                                            <DataTableRow size="sm">
                                                                <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_ptkp)}</span>
                                                            </DataTableRow>
                                                        </>
                                                    )}
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_21)}</span>
                                                    </DataTableRow>
                                                    <DataTableRow size="sm">
                                                        <span className="sub-text no-wrap">Rp. {formatNumber(item.pph_21_total)}</span>
                                                    </DataTableRow>
                                                </DataTableItem>
                                            );
                                        })}
                                    </DataTableBody>

                                    {detail?.docs?.length == 0 && (
                                        <div className="card-inner py-2">
                                            <div className="text-center">
                                                <span className="text-silent">No pph21 generated</span>
                                            </div>
                                        </div>
                                    )}
                                </DataTable>
                            )}
                        </>
                    ) : (
                        <div className="d-flex w-100 justify-content-center py-5">
                            <Spinner color="dark" />
                        </div>
                    )}

                    <div className="card-inner py-2">
                        <div className="text-center">
                            {detail?.docs?.length == 0 && <span className="text-silent">No prainvoice employee found</span>}
                        </div>
                        <div className="d-flex justify-between">
                            {!isLoading && detail?.docs?.length > 0 && (
                                <PaginationComponent
                                    itemPerPage={detail?.limit}
                                    totalItems={detail?.totalData}
                                    paginate={onPageChange}
                                    currentPage={currentPage}
                                />
                            )}
                            <div>
                                <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (detail?.totalData) ? (detail?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(detail?.totalData ?? 0) : 0}</span>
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
                </Block>

                <ImportModal
                    id={id}
                    modal={modalImport}
                    formData={importData}
                    setFormData={setImportData}
                    closeModal={() => {
                        setImportData({
                            type: '',
                            allowance: '',
                            insurance: '',
                            file: '',
                        });
                        setModalImport(false)
                    }}
                    onSubmit={handleImport}
                    isLoading={isLoadingUpload}
                />

            </Content>
        </React.Fragment>
    ) : (
        <AccessDenied />
    )
}


export default PphSummary; 