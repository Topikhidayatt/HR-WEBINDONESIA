import React, { useEffect, useState } from "react";

import ReactQuill from 'react-quill';
import { useForm } from "react-hook-form";
import Skeleton from "react-loading-skeleton";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, CardBody, CardHeader, Col, Form, Row, Spinner, UncontrolledAlert } from "reactstrap";

import Head from "../../../layout/head/Head";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";
import Content from "../../../layout/content/Content";
import { useCompanyMiscAdminQuery } from "../../../utils/miscHrmsApi";
import { useLazyEmployeeListQuery } from "../employee/active/employeeApi";
import { useAnnounceEditMutation, useAnnounceViewQuery } from "./announceApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Icon, RSelect, RSelectAsync } from "../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css';

import './index.css';

const AnnounceEdit = () => {
    const title = 'Announce Edit';
    const { canAccess } = useAccess();
    const navigate = useNavigate();
    const location = useLocation();
    const { id } = location.state;

    // Define the default "All" option for each field
    const allGroupsOption = { company_group_name: 'All Groups', company_group_id: 0 };
    const allBranchesOption = { branch_name: 'All Branches', branch_id: 0 };
    const allPositionsOption = { position_name: 'All Positions', position_id: 0 };
    const allEmployeesOption = { employee_name: 'All Employees', employee_id: 0 };

    const [sm, updateSm] = useState(false);
    const [groups, setGroups] = useState([]);
    const [branches, setBranches] = useState([]);
    const [positions, setPositions] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [isLoading, setIsLoading] = useState({ create: false, delete: false });
    const [formData, setFormData] = useState({
        company: null,
        group: null,
        branch: null,
        position: null,
        employee: null,
        receiver: null,
        title: null,
        body: null,
    });
    const [alert, setAlert] = useState({ type: '', message: '', open: false });


    const { data: announce, isFetching } = useAnnounceViewQuery(id);
    const { data: companies, isFetching: isFechingCompany } = useCompanyMiscAdminQuery();
    const [editAnnounceApi] = useAnnounceEditMutation();
    const [getEmployeeByCompanyApi] = useLazyEmployeeListQuery();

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
        if (announce && formData?.title == null && companies) {
            const company = companies?.filter((company) => company.company_id == announce.company_id)[0];

            setFormData({
                ...formData,
                title: announce?.announce_title,
                body: announce?.announce_description,
                receiver: { label: announce?.announce_sendto_text, value: announce?.announce_sendto },
                branch: { label: announce?.branch_name, value: announce?.branch_id },  // Set default selection for branch
                group: { label: announce?.company_group_name, value: announce?.company_group_id },     // Set default selection for group
                position: { label: announce?.position_name, value: announce?.position_id }, // Set default selection for positions
                employee: { label: announce?.employee_name, value: announce?.employee_id },  // Set default selection for employees
                company: { label: announce?.company_name, value: announce?.company_id },
            });

            setGroups([allGroupsOption, ...company.groups]);
            setPositions([allPositionsOption, ...JSON.parse(JSON.stringify(company.positions))]);
            setBranches([allBranchesOption]);
        }

        reset(formData);
    }, [formData, formData.title, announce, companies]);

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    const handleCompanyChange = async (val) => {
        // Update form data with default selections
        setFormData({
            ...formData,
            branch: { label: allBranchesOption.branch_name, value: allBranchesOption.branch_id },  // Set default selection for branch
            group: { label: allGroupsOption.company_group_name, value: allGroupsOption.company_group_id },     // Set default selection for group
            position: { label: allPositionsOption.position_name, value: allPositionsOption.position_id }, // Set default selection for positions
            employee: { label: allEmployeesOption.employee_name, value: allEmployeesOption.employee_id },  // Set default selection for employees
            company: val,
        });

        // Update state with options including the "All" options
        setGroups([allGroupsOption, ...val.groups]);
        setPositions([allPositionsOption, ...JSON.parse(JSON.stringify(val.positions))]);
        setBranches([allBranchesOption]);

        // Fetch employees and update state
        const { data: employees } = await getEmployeeByCompanyApi({
            company: val.value,
        });

        setEmployees([allEmployeesOption, ...employees.docs]);
    };

    const handleGroupChange = (val) => {
        setBranches([allBranchesOption, ...val.branches]);
        setFormData({ ...formData, group: val, branch: { label: allBranchesOption.branch_name, value: allBranchesOption.branch_id } });
    }

    const promiseOptions = (value, cb) => {
        getEmployeeByCompanyApi({
            company: formData.company?.value != 0 ? formData.company?.value : null,
            group: formData.group?.value != 0 ? formData.group?.value : null,
            branch: formData.branch?.value != 0 ? formData.branch?.value : null,
            position: formData.position?.value != 0 ? formData.position?.value : null,
            search: value,
        }).then(({ data }) => {
            cb(data.docs.map((employee) => ({ label: `(${employee.employee_nip}) ${employee.employee_name}`, value: employee.employee_id })))
        })
    }

    const onSubmit = async (sData) => {
        try {
            setIsLoading({ ...isLoading, create: true });

            await editAnnounceApi({
                id,
                body: {
                    title: sData.title,
                    body: sData.body,
                    receiver: sData.receiver.value,
                    company: sData.company.value,
                    group: sData.group.value,
                    branch: sData.branch.value,
                    position: sData.position.value,
                    employee: sData.employee.value,
                }
            }).unwrap();

            setAlert({
                open: true,
                message: 'Announce Has Been Updated',
                type: 'success',
            })

            setTimeout(() => {
                navigate(-1);
            }, 1000);
        } catch (error) {
            setAlert({
                open: true,
                message: error?.data?.message || error.message || 'Internal Server Error',
                type: 'danger',
            })
        } finally {
            setIsLoading({ ...isLoading, create: false });
        }
    }

    return canAccess('announce_edit') ? (
        <>
            <Head title={title} />
            <Content>
                <Form noValidate onSubmit={handleSubmit(onSubmit)}>
                    <BlockHead size="sm">
                        <BlockBetween>
                            <BlockHeadContent>
                                <BlockTitle page>{title}</BlockTitle>
                            </BlockHeadContent>
                            <BlockHeadContent>
                                <div className="toggle-wrap nk-block-tools-toggle">
                                    <Button
                                        className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
                                        onClick={() => updateSm(!sm)}
                                    >
                                        <Icon name="menu-alt-r"></Icon>
                                    </Button>
                                    <div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
                                        <ul className="nk-block-tools g-3">
                                            <li className="nk-block-tools-opt" onClick={() => { }}>
                                                <Button color="primary" disabled={isLoading.create}>
                                                    {isLoading.create ? <Spinner size="sm" /> : "Save Announce"}
                                                </Button>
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
                        <Row>
                            {isFetching && isFechingCompany ? (
                                <>
                                    <Col md="4">
                                        <Skeleton height={'80vh'} />
                                    </Col>
                                    <Col md="8">
                                        <Skeleton height={'80vh'} />
                                    </Col>
                                </>
                            ) : (
                                <>
                                    <Col md="4">
                                        <Card className="border shadow">
                                            <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                                                <h6 className='mb-0 pb-0'>Receiver</h6>
                                            </CardHeader>
                                            <CardBody>
                                                <div className="form-group">
                                                    <label className="form-label">Send To <span className="text-danger">*</span></label>
                                                    <div className="form-wrap">
                                                        <RSelect
                                                            options={[
                                                                { label: 'Branch & Employee', value: 1 },
                                                                { label: 'Branch', value: 2 },
                                                                { label: 'Employee', value: 3 },
                                                            ]}
                                                            value={formData.receiver}
                                                            {...register('receiver', { required: "Receiver Field Is Required" })}
                                                            className="w-full"
                                                            placeholder="Select Receiver"
                                                            onChange={(val) => setFormData({ ...formData, receiver: val })}
                                                        />
                                                    </div>
                                                    {errors.receiver && <span className="text-danger fs-11px fw-italic">{errors.receiver.message}</span>}
                                                </div>
                                                <div className="divider"></div>
                                                <div className="form-group">
                                                    <label className="form-label">Company <span className="text-danger">*</span></label>
                                                    <div className="form-wrap">
                                                        <RSelect
                                                            options={companies?.map((item) => ({
                                                                label: item.company_name,
                                                                value: item.company_id,
                                                                groups: item.groups,
                                                                positions: item.positions,
                                                            }))}
                                                            value={formData.company}
                                                            {...register('company', { required: "Company Field Is Required" })}
                                                            className="w-full"
                                                            placeholder="Select Company"
                                                            onChange={(val) => handleCompanyChange(val)}
                                                        />
                                                    </div>
                                                    {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                                                </div>
                                                <div className="form-group">
                                                    <label className="form-label">Group <span className="text-danger">*</span></label>
                                                    <div className="form-wrap">
                                                        <RSelect
                                                            isDisabled={groups.length == 0}
                                                            {...register('group', { required: "Group Field Is Required" })}
                                                            options={groups?.map((item) => ({
                                                                label: item.company_group_name,
                                                                value: item.company_group_id,
                                                                branches: item.branches,
                                                            }))}
                                                            className="w-full"
                                                            placeholder="Select Group"
                                                            value={formData.group}
                                                            onChange={(val) => handleGroupChange(val)}
                                                        />
                                                    </div>
                                                    {errors.group && <span className="text-danger fs-11px fw-italic">{errors.group.message}</span>}
                                                </div>
                                                <div className="form-group">
                                                    <label className="form-label">Branch <span className="text-danger">*</span></label>
                                                    <div className="form-wrap">
                                                        <RSelect
                                                            isDisabled={formData.company == null}
                                                            {...register('branch', { required: "Branch Field Is Required" })}
                                                            options={branches?.map((item) => ({
                                                                label: item.branch_name,
                                                                value: item.branch_id,
                                                            }))}
                                                            className="w-full"
                                                            placeholder="Select Branch"
                                                            value={formData.branch}
                                                            onChange={(val) => setFormData({ ...formData, branch: val })}
                                                        />
                                                    </div>
                                                    {errors.branch && <span className="text-danger fs-11px fw-italic">{errors.branch.message}</span>}
                                                </div>
                                                {[1, 3].includes(formData.receiver?.value) && (
                                                    <>
                                                        <div className="form-group">
                                                            <label className="form-label">Position <span className="text-danger">*</span></label>
                                                            <div className="form-wrap">
                                                                <RSelect
                                                                    isDisabled={formData.company == null}
                                                                    {...register('position', { required: "Position Field Is Required" })}
                                                                    options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                                                                    className="w-full"
                                                                    placeholder="Select Position"
                                                                    value={formData.position}
                                                                    onChange={(val) => setFormData({ ...formData, position: val })}
                                                                />
                                                            </div>
                                                            {errors.position && <span className="text-danger fs-11px fw-italic">{errors.position.message}</span>}
                                                        </div>
                                                        <div className="form-group">
                                                            <label className="form-label">Employee <span className="text-danger">*</span></label>
                                                            <div className="form-control-wrap">
                                                                <RSelectAsync
                                                                    isDisabled={formData.company == null}
                                                                    {...register('employee', { required: "Employee Field Is Required" })}
                                                                    loadOptions={promiseOptions}
                                                                    className="w-full"
                                                                    placeholder="Search Employee"
                                                                    value={formData.employee}
                                                                    onChange={(val) => setFormData({ ...formData, employee: val })}
                                                                    noOptionsMessage={({ inputValue }) => {
                                                                        if (inputValue == '') {
                                                                            return 'Search Employee'
                                                                        } else {
                                                                            return 'No Employee Found\'s';
                                                                        }
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>
                                                    </>
                                                )}
                                            </CardBody>
                                        </Card>
                                    </Col>
                                    <Col md="8">
                                        <Card className="border shadow">
                                            <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                                                <h6 className='mb-0 pb-0'>Announce</h6>
                                            </CardHeader>
                                            <CardBody>
                                                <div className="form-group">
                                                    <label className="form-label">Title <span className="text-danger fw-italic">*</span></label>
                                                    <div className="form-control-wrap">
                                                        <input
                                                            type="text"
                                                            {...register('title', { required: "Title Field Is Required" })}
                                                            value={formData.title}
                                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                            placeholder="Enter Announcement Title"
                                                            className="form-control"
                                                        />
                                                    </div>
                                                    {errors.title && <span className="text-danger fs-11px fw-italic">{errors.title.message}</span>}
                                                </div>
                                                <div className="form-group">
                                                    <label className="form-label">Body <span className="text-danger">*</span></label>
                                                    <ReactQuill
                                                        {...register('body', { required: "Body Field Is Required" })}
                                                        value={formData.body}
                                                        placeholder="Enter Announcement Body"
                                                        onChange={(val) => setFormData({ ...formData, body: val })}
                                                        style={{ minHeight: '400px' }}
                                                    />
                                                    {errors.body && <span className="text-danger fs-11px fw-italic">{errors.body.message}</span>}
                                                </div>
                                            </CardBody>
                                        </Card>
                                    </Col>
                                </>
                            )}
                        </Row>
                    </Block>
                </Form>
            </Content>
        </>
    ) : (
        <AccessDenied />
    );
};


export default AnnounceEdit;