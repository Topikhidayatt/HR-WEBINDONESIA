import { useEffect, useState } from 'react'

import _ from 'lodash';
import moment from 'moment';
import Swal from 'sweetalert2';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import Skeleton from 'react-loading-skeleton';
import { Badge, Card, CardBody, CardHeader, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from 'reactstrap';

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { findUpper, formatNumber } from "@utils/utils";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, UserAvatar } from "@components/Component";

import EmployeeModal from './EmployeeModal';
import { memoizedUserSelector } from '../../../store/reducers/authSlice';
import { useTalentAcquisitionAddCandidateMutation, useTalentAcquisitionApprovalMutation, useTalentAcquisitionDeleteCandidateMutation, useTalentAcquisitionMoveToOnboardingMutation, useTalentAcquisitionViewApiQuery } from './talentAcquisitionApi';

import 'react-loading-skeleton/dist/skeleton.css'
import useAccess from '../../../utils/access';

const TalentAcquisitionView = () => {
    const title = 'Talent Acquisition';
    const user = useSelector(memoizedUserSelector);
    const { canAccess } = useAccess();
    const { id } = useParams();

    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [view, setView] = useState({ edit: false, add: false, details: false });
    const [filterSearch, setFilterSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemPerPage] = useState(10);
    const [detail, setDetails] = useState([]);
    const [currentItems, setCurrentItems] = useState([]);
    const [isLoadingData, setIsLoadingData] = useState({
        checked: false,
        approve: false,
        generateDetail: false,
        onboarding: false,
    });

    const [moveCandidateToOnboardingApi] = useTalentAcquisitionMoveToOnboardingMutation();
    const [deleteTalentAcquisitionCandidateApi] = useTalentAcquisitionDeleteCandidateMutation();
    const [addTalentAcquisitionCandidateApi] = useTalentAcquisitionAddCandidateMutation();
    const [talentAcquisitionApprovalApi] = useTalentAcquisitionApprovalMutation();
    const { data: acquisition, isLoading, refetch } = useTalentAcquisitionViewApiQuery(id);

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
        if (acquisition && acquisition?.candidates) {
            // Filter search
            let filteredDetails = acquisition?.candidates;
            if (filterSearch.trim() !== '') {
                filteredDetails = filteredDetails.filter(detail => {
                    return detail.employee_name.toLowerCase().includes(filterSearch.trim().toLowerCase()) || detail.employee_nip.toLowerCase().includes(filterSearch.trim().toLowerCase());
                });
            }

            setDetails(filteredDetails);

            // Get current list, pagination
            const lastIndex = currentPage * itemPerPage;
            const firstIndex = lastIndex - itemPerPage;

            const currentData = filteredDetails.slice(firstIndex, lastIndex);
            setCurrentItems(currentData);
        }
    }, [acquisition, currentPage, filterSearch]);


    const toggle = (type) => {
        setView({
            add: type === "add",
        });
    };

    const handleDeleteCandidate = async (candidateId) => {
        Swal.fire({
            title: `Delete Candidate?`,
            text: "Are you sure want to delete Candidate?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, Delete`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    setIsLoadingData({ ...isLoadingData, uploadFile: true });

                    await deleteTalentAcquisitionCandidateApi(candidateId).unwrap();

                    setAlert({
                        open: true,
                        message: 'Candidate has been deleted',
                        type: 'success',
                    })
                } catch (error) {
                    setAlert({
                        open: true,
                        message: error?.data?.message || error.message || 'Internal Server Error',
                        type: 'danger',
                    });
                } finally {
                    await refetch();
                    setIsLoadingData({ ...isLoadingData, uploadFile: false });
                }
            }
        });
    }

    const handleMoveToOnboarding = () => {
        Swal.fire({
            title: `Move Candidate To Onboarding?`,
            text: "Are you sure want to move all candidate to Onboarding?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, Move`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    setIsLoadingData({ ...isLoadingData, onboarding: true });

                    await moveCandidateToOnboardingApi(id).unwrap();

                    setAlert({
                        open: true,
                        message: `Candidate Moved To Onboarding`,
                        type: 'success',
                    });
                } catch (error) {
                    setAlert({
                        open: true,
                        message: error?.data?.message || error.message,
                        type: 'danger',
                    })
                } finally {
                    setIsLoadingData({ ...isLoadingData, onboarding: false });
                    await refetch();
                }
            }
        });
    }

    const onAddCandidate = async (data) => {
        try {
            if (data.length == 0) {
                throw "Please select at least 1 employee!";
            }

            setIsLoadingData({ ...isLoadingData, generateDetail: true });

            await addTalentAcquisitionCandidateApi({
                id,
                body: {
                    candidates: data
                }
            }).unwrap();

            setAlert({
                open: true,
                message: 'Document has been generated',
                type: 'success',
            })
        } catch (error) {
            setAlert({
                open: true,
                message: error || error?.data?.message || error.message || 'Internal Server Error',
                type: 'danger',
            });
        } finally {
            await refetch();
            setIsLoadingData({ ...isLoadingData, generateDetail: false });
            toggle();
        }
    }

    const handleChecked = () => {
        Swal.fire({
            title: `Checked Talent Acquisition?`,
            text: "Are you sure want to Checked this Talent Acquisition?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, Checked`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    setIsLoadingData({ ...isLoadingData, checked: true });

                    await talentAcquisitionApprovalApi({ id, type: 'checked' }).unwrap();

                    setAlert({
                        open: true,
                        message: `Talent Acquisition has been checked`,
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
                    setIsLoadingData({ ...isLoadingData, checked: false });
                }
            }
        });
    }

    const handleApprove = () => {
        Swal.fire({
            title: `Approve Talent Acquisition?`,
            text: "Are you sure want to Approve this Talent Acquisition?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, Approve`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    setIsLoadingData({ ...isLoadingData, approve: true });
                    await talentAcquisitionApprovalApi({ id, type: 'approve' }).unwrap();

                    setAlert({
                        open: true,
                        message: `Talent Acquisition has been Approved`,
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
                    setIsLoadingData({ ...isLoadingData, approve: false });
                }
            }
        });
    }

    // Change Page
    const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <>
            <Head title={title}></Head>
            <Content>
                <BlockHead size="sm">
                    <BlockBetween>
                        <BlockHeadContent>
                            <BlockTitle tag="h5" page>
                                {title}
                            </BlockTitle>
                            <div>
                                <span>
                                    <Badge color={(acquisition && acquisition?.talent_acquisition_progress > 0) ? 'primary' : 'light'} className="me-1">1 Supervisor Branch</Badge>
                                    <Badge color={(acquisition && acquisition?.talent_acquisition_progress > 1) ? 'primary' : 'light'} className="me-1">2 Manager Branch</Badge>
                                    <Badge color={(acquisition && acquisition?.talent_acquisition_progress > 2) ? 'primary' : 'light'} className="me-1">3 Supervisor Admin</Badge>
                                    <Badge color={(acquisition && acquisition?.talent_acquisition_progress > 3) ? 'primary' : 'light'} className="me-1">4 Manager Admin</Badge>
                                    <Badge color={(acquisition && acquisition?.talent_acquisition_progress > 4) ? 'primary' : 'light'} className="me-1">5 Supervisor Client</Badge>
                                    <Badge color={(acquisition && acquisition?.talent_acquisition_progress > 5) ? 'primary' : 'light'} className="me-1">6 Manager Client</Badge>
                                </span>
                            </div>
                        </BlockHeadContent>
                        <BlockHeadContent>
                            <div className="toggle-wrap nk-block-tools-toggle">
                                {acquisition && (
                                    <>
                                        <div className="toggle-expand-content" >
                                            <ul className="nk-block-tools g-3">
                                                {acquisition && acquisition.candidates.length > 0 && acquisition.talent_acquisition_status == 6 && canAccess('onboarding_add') && (
                                                    <li>
                                                        <Button color="secondary" onClick={() => handleMoveToOnboarding()} disabled={isLoadingData.onboarding}>
                                                            {isLoadingData.onboarding ? <Spinner size="sm" /> : 'Move To Onboarding'}
                                                        </Button>
                                                    </li>
                                                )}
                                                {acquisition && acquisition?.talent_acquisition_progress == 2 && user.user_role == 'supervisor' && canAccess('talent_acquisition_publish') && (
                                                    <li>
                                                        <Button color="primary" onClick={() => handleChecked()}>
                                                            {isLoadingData.checked ? <Spinner color="light" size={"sm"} /> : "Publish"}
                                                        </Button>
                                                    </li>
                                                )}
                                                {acquisition && acquisition?.talent_acquisition_progress == 3 && user.user_role == 'manager' && canAccess('talent_acquisition_approve') && (
                                                    <li>
                                                        <Button color="primary" onClick={() => handleApprove()}>
                                                            {isLoadingData.approve ? <Spinner color="light" size={"sm"} /> : "Approved"}
                                                        </Button>
                                                    </li>
                                                )}
                                            </ul>
                                        </div>
                                    </>
                                )}
                            </div>
                        </BlockHeadContent>
                    </BlockBetween>
                    {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                        <Icon name="check-circle" />
                        {alert.message}
                    </UncontrolledAlert>}
                </BlockHead>

                <Block>
                    <Row className="g-2">
                        {isLoading ? (
                            <>
                                <Col md="3">
                                    <Skeleton height={466} />
                                </Col>
                                <Col md="9">
                                    <Skeleton height={466} />
                                </Col>
                            </>
                        ) : (
                            <>
                                <Col md="3">
                                    <Card className='border shadow'>
                                        <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                                            <h6 className='mb-0 pb-0'>Detail Talent Acquisition</h6>
                                        </CardHeader>
                                        <CardBody>
                                            <div className='mb-3'>
                                                <div className='text-gray'>Company</div>
                                                <div className="text-black"><strong>{acquisition?.company_name}</strong></div>
                                            </div>
                                            <div className='mb-3'>
                                                <div className='text-gray'>Branch</div>
                                                <div className="text-black"><strong>{acquisition?.branch_name}</strong></div>
                                            </div>
                                            <div className='mb-3'>
                                                <div className='text-gray'>Position</div>
                                                <div className="text-black"><strong>{acquisition?.position_name}</strong></div>
                                            </div>
                                            <div className='mb-3'>
                                                <div className='text-gray'>Gender</div>
                                                <div className="text-black"><strong>{acquisition?.talent_acquisition_gender}</strong></div>
                                            </div>
                                            <div className='mb-3'>
                                                <div className='text-gray'>Max Age</div>
                                                <div className="text-black"><strong>{acquisition?.talent_acquisition_max_age} Years Old</strong></div>
                                            </div>
                                            <div className='mb-3'>
                                                <div className='text-gray'>Study</div>
                                                <div className="text-black"><strong>{acquisition?.talent_acquisition_study}</strong></div>
                                            </div>
                                            <div className='mb-3'>
                                                <div className='text-gray'>Total Need</div>
                                                <div className="text-black"><strong>{acquisition?.talent_acquisition_total}</strong></div>
                                            </div>
                                            <div className='mb-3'>
                                                <div className='text-gray'>Note</div>
                                                <div className="text-black"><strong>{acquisition?.talent_acquisition_note}</strong></div>
                                            </div>
                                            <div className='mb-3'>
                                                <div className='text-gray'>Document</div>
                                                <div className="text-black">
                                                    {acquisition?.talent_acquisition_file ? (
                                                        <a href={`https://is3.cloudhost.id/hrmsfiles/talent-acquisition/${acquisition?.talent_acquisition_file}`} target="_blank" download>
                                                            <Badge className="badge-dim" color="outline-secondary">Download</Badge>
                                                        </a>
                                                    ) : (
                                                        <Badge className="badge-dim" color="outline-secondary">File not Exist</Badge>
                                                    )}
                                                </div>
                                            </div>
                                        </CardBody>
                                    </Card>
                                </Col>
                                <Col md="9">
                                    <Card className='border shadow'>
                                        <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                                            <h6 className='mb-0 pb-0'>Candidate</h6>
                                            {acquisition?.talent_acquisition_status == 0 && acquisition.talent_acquisition_progress == 6 && (
                                                <div>
                                                    <Button className='btn btn-xs btn-primary' onClick={() => toggle("add")}>
                                                        <Icon className="me-1" name="user-add" /> Add Candidate
                                                    </Button>
                                                </div>
                                            )}
                                        </CardHeader>
                                        <CardBody className='p-0'>
                                            <div className="py-2 px-4 border-bottom d-flex justify-between align-items-center">
                                                <div>
                                                    <span>Total Candidate:</span> <strong>{formatNumber(acquisition?.candidates?.length)}</strong>
                                                </div>
                                                <div className='d-flex align-items-center'>
                                                    <div className="form-control-wrap ms-2">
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
                                                </div>
                                            </div>
                                            <DataTable className="border-0">
                                                <DataTableBody compact>
                                                    <DataTableHead className="nk-tb-item nk-tb-head">
                                                        <DataTableRow size="lg">
                                                            <span className="sub-text">Name</span>
                                                        </DataTableRow>
                                                        <DataTableRow size="sm">
                                                            <span className="sub-text">Email</span>
                                                        </DataTableRow>
                                                        <DataTableRow size="sm">
                                                            <span className="sub-text">Phone</span>
                                                        </DataTableRow>
                                                        <DataTableRow size="sm">
                                                            <span className="sub-text">Birthday</span>
                                                        </DataTableRow>
                                                        <DataTableRow size="sm">
                                                            <span className="sub-text">Last Study</span>
                                                        </DataTableRow>
                                                        <DataTableRow size="sm">
                                                            <span className="sub-text">Address</span>
                                                        </DataTableRow>
                                                        <DataTableRow className="text-end">
                                                            <span className="sub-text">Action</span>
                                                        </DataTableRow>
                                                    </DataTableHead>
                                                    {currentItems.length > 0 && currentItems?.map((item) => (
                                                        <DataTableItem key={item.id}>
                                                            <DataTableRow>
                                                                <span className="project-title">
                                                                    <UserAvatar className="sq" theme="primary" text={findUpper(item.fullname)} />
                                                                    <div className="project-info">
                                                                        <h6 className="title">{item.fullname}</h6>
                                                                        <div className="text-gray">{item.ktp}</div>
                                                                    </div>
                                                                </span>
                                                            </DataTableRow>
                                                            <DataTableRow size="sm">
                                                                <span className="tb-lead">{item.email}</span>
                                                            </DataTableRow>
                                                            <DataTableRow size="sm">
                                                                <span className="tb-lead">{item.phone}</span>
                                                            </DataTableRow>
                                                            <DataTableRow size="sm">
                                                                <span className="tb-lead">{moment(item.birthday).format('DD MMMM Y')}</span>
                                                            </DataTableRow>
                                                            <DataTableRow size="sm">
                                                                <span className="tb-lead">{item.study}</span>
                                                            </DataTableRow>
                                                            <DataTableRow size="sm">
                                                                <span className="tb-lead">{item.address}</span>
                                                            </DataTableRow>
                                                            {canAccess('onboarding_add') && (
                                                                <DataTableRow className="nk-tb-col-tools text-end">
                                                                    <ul className="nk-tb-actions gx-1">
                                                                        <li>
                                                                            <UncontrolledDropdown>
                                                                                <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                                                                    <Icon name="more-h"></Icon>
                                                                                </DropdownToggle>
                                                                                <DropdownMenu end>
                                                                                    <ul className="link-list-opt">
                                                                                        <li onClick={() => handleDeleteCandidate(item.id)}>
                                                                                            <DropdownItem
                                                                                                tag="a"
                                                                                                className='py-2'
                                                                                                href="#edit"
                                                                                                onClick={(ev) => {
                                                                                                    ev.preventDefault();
                                                                                                }}
                                                                                            >
                                                                                                <Icon name="trash"></Icon>
                                                                                                <span>Delete Candidate</span>
                                                                                            </DropdownItem>
                                                                                        </li>
                                                                                    </ul>
                                                                                </DropdownMenu>
                                                                            </UncontrolledDropdown>
                                                                        </li>
                                                                    </ul>
                                                                </DataTableRow>
                                                            )}
                                                        </DataTableItem>
                                                    ))}
                                                </DataTableBody>
                                                <div className="card-inner">
                                                    {currentItems.length > 0 ? (
                                                        <PaginationComponent
                                                            itemPerPage={itemPerPage}
                                                            totalItems={detail.length}
                                                            paginate={handlePageChange}
                                                            currentPage={currentPage}
                                                        />
                                                    ) : (
                                                        <div className="text-center">
                                                            <span className="text-silent">No request candidate found</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </DataTable>
                                        </CardBody>
                                    </Card>
                                </Col>
                            </>
                        )}
                    </Row>
                </Block>

                <EmployeeModal id={id} show={view.add} isLoading={isLoadingData.generateDetail} onSubmit={onAddCandidate} />
                {view.add && <div className="toggle-overlay" onClick={toggle}></div>}
            </Content>
        </ >
    )
}

export default TalentAcquisitionView;