import React, { useEffect, useState } from "react";

import _ from 'lodash';
import moment from "moment";
import Swal from "sweetalert2";
import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { useLocation } from "react-router-dom";
import { Card, Col, DropdownItem, DropdownMenu, DropdownToggle, Form, Row, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";
import Skeleton from "react-loading-skeleton";

import Head from "../../../../layout/head/Head";
import Content from "../../../../layout/content/Content";
import { useHolidayCreateMutation, useHolidayDeleteMutation, useHolidayEditMutation, useHolidayViewQuery } from "./holidayApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, RSelect } from "../../../../components/Component";

import 'react-loading-skeleton/dist/skeleton.css'

const HolidayView = () => {
    const location = useLocation();
    const { year } = location.state;
    const title = `Holiday ${year}`;

    const [sm, updateSm] = useState(false);
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const { reset, register, handleSubmit, formState: { errors } } = useForm();
    const [formData, setFormData] = useState({
        id: null,
        name: null,
        start: null,
        end: null,
    });

    const [editHolidayApi] = useHolidayEditMutation();
    const [createHolidayApi] = useHolidayCreateMutation();
    const [deleteHolidayApi] = useHolidayDeleteMutation();
    const { data: employees, isFetching, refetch } = useHolidayViewQuery(year);

    useEffect(() => {
        reset(formData);
    }, [formData])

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

    const handleDeleteHoliday = async (holidayId) => {
        Swal.fire({
            title: `Delete Holiday?`,
            text: "Are you sure want to delete this Holiday?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, Delete`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    setIsLoadingData(true);
                    await deleteHolidayApi(holidayId).unwrap();

                    setAlert({
                        open: true,
                        message: `Holiday has been Deleted`,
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
                    setIsLoadingData(false);
                }
            }
        });
    }

    const onSubmit = async (submitData) => {
        try {
            let messages = '';
            setIsLoadingData(true);
            if (formData.id != null) {
                await editHolidayApi({
                    id: submitData.id,
                    body: {
                        start: moment(submitData.start).format('Y-MM-DD'),
                        end: moment(submitData.end).format('Y-MM-DD'),
                    }
                }).unwrap();
                messages = 'Holiday has been updated';
            } else {
                await createHolidayApi({
                    id: submitData.name.value,
                    start: moment(submitData.start).format('Y-MM-DD'),
                    end: moment(submitData.end).format('Y-MM-DD'),
                }).unwrap();
                messages = 'Holiday has been created';
            }

            setAlert({
                open: true,
                message: messages,
                type: 'success',
            })
        } catch (error) {
            setAlert({
                open: true,
                message: error?.data?.message || error.message || 'Internal Server Error',
                type: 'danger',
            });
        } finally {
            setIsLoadingData(false);
            setFormData({
                name: '',
            });
            await refetch();
        }
    }

    return (
        <React.Fragment>
            <Head title={title}></Head>
            <Content>
                <BlockHead size="sm">
                    <BlockBetween>
                        <BlockHeadContent>
                            <BlockTitle tag="h3" className="mt-1" page>
                                {title}
                            </BlockTitle>
                        </BlockHeadContent>
                        <BlockHeadContent>
                            <div className="toggle-wrap nk-block-tools-toggle">
                                <Button
                                    className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
                                    onClick={() => updateSm(!sm)}
                                >
                                    <Icon name="menu-alt-r"></Icon>
                                </Button>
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
                        <Col md="4">
                            {isFetching ? (
                                <Skeleton height={260} />
                            ) : (
                                <Card className="card-bordered card">
                                    <Form className="card-inner" onSubmit={handleSubmit(onSubmit)}>
                                        <div className="form-group">
                                            <label className="form-label">Holiday Name <span className="text-danger">*</span> </label>
                                            <RSelect
                                                placeholder="Select Holiday Name"
                                                options={employees?.holidaysAvailable.map((item) => ({ label: item.holiday_name, value: item.holiday_name_id }))}
                                                {...register('name', { required: "Holiday Name is required" })}
                                                value={formData.name}
                                                onChange={(value) => {
                                                    setFormData({ ...formData, name: value });
                                                }}
                                            />
                                            {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                                        </div>
                                        <Row className="mb-3">
                                            <Col md="6">
                                                <div className="form-group">
                                                    <label className="form-label">Start Date <span className="text-danger">*</span></label>
                                                    <DatePicker
                                                        dropdownMode="select"
                                                        showMonthDropdown
                                                        minDate={moment(year, 'Y').startOf('years').toDate()}
                                                        maxDate={formData.end || moment(year, 'Y').endOf('years').toDate()}
                                                        placeholderText="Holiday Start"
                                                        autoComplete="off"
                                                        selected={formData.start}
                                                        {...register('start', { required: "Start Date field is required" })}
                                                        className="form-control date-picker"
                                                        onChange={(val) => setFormData({ ...formData, start: val })}
                                                        dateFormat="dd MMMM y"
                                                    />
                                                    {errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
                                                </div>
                                            </Col>
                                            <Col md="6">
                                                <div className="form-group">
                                                    <label className="form-label">End Date <span className="text-danger">*</span></label>
                                                    <DatePicker
                                                        dropdownMode="select"
                                                        showMonthDropdown
                                                        minDate={formData?.start || moment(year, 'Y').startOf('years').toDate()}
                                                        maxDate={moment(year, 'Y').endOf('years').toDate()}
                                                        placeholderText="Holiday End"
                                                        autoComplete="off"
                                                        selected={formData.end}
                                                        {...register('end', { required: "End Date field is required" })}
                                                        className="form-control date-picker"
                                                        onChange={(val) => setFormData({ ...formData, end: val })}
                                                        dateFormat="dd MMMM y"
                                                    />
                                                    {errors.end && <span className="text-danger fs-11px fw-italic">{errors.end.message}</span>}
                                                </div>
                                            </Col>
                                        </Row>
                                        <ul className="align-center flex-wrap flex-sm-nowrap gx-2">
                                            <li>
                                                <Button color="primary" type="submit">
                                                    {isLoadingData ? <Spinner color="light" size={"sm"} /> : formData.id != null ? 'Edit Holiday' : 'Add Holiday'}
                                                </Button>
                                            </li>
                                            {formData.id == 'edit' && (
                                                <li>
                                                    <Button
                                                        onClick={(ev) => {
                                                            ev.preventDefault();
                                                            cancelEdit()
                                                        }}
                                                        className="btn btn-outline-light"
                                                    >
                                                        Cancel
                                                    </Button>
                                                </li>
                                            )}
                                        </ul>
                                    </Form>
                                </Card>

                            )}
                        </Col>
                        <Col md="8">
                            {isFetching ? (
                                <Skeleton height={260} />
                            ) : (
                                <DataTable className="card-stretch">
                                    <DataTableBody compact>
                                        <DataTableHead>
                                            <DataTableRow>
                                                <span className="sub-text">Name</span>
                                            </DataTableRow>
                                            <DataTableRow>
                                                <span className="sub-text">Start Date</span>
                                            </DataTableRow>
                                            <DataTableRow>
                                                <span className="sub-text">End Date</span>
                                            </DataTableRow>
                                            <DataTableRow className="text-end">
                                                <span className="sub-text">Action</span>
                                            </DataTableRow>
                                        </DataTableHead>
                                        {!isFetching && employees?.holidays?.map((item) => {
                                            return (
                                                <DataTableItem key={item.holiday_id}>
                                                    <DataTableRow>
                                                        <span className="tb-lead fw-bold">{item.holiday_name}</span>
                                                    </DataTableRow>
                                                    <DataTableRow>
                                                        <span className="tb-lead">{moment(item.holiday_start).format('DD MMMM Y')}</span>
                                                    </DataTableRow>
                                                    <DataTableRow>
                                                        <span className="tb-lead">{moment(item.holiday_end).format('DD MMMM Y')}</span>
                                                    </DataTableRow>
                                                    <DataTableRow className={`nk-tb-col-tools ${item.holiday_fix == 1 && 'py-4'}`}>
                                                        <ul className="nk-tb-actions gx-1">
                                                            <li>
                                                                {item.holiday_fix == 0 && (
                                                                    <UncontrolledDropdown>
                                                                        <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                                                            <Icon name="more-h"></Icon>
                                                                        </DropdownToggle>
                                                                        <DropdownMenu end>
                                                                            <ul className="link-list-opt no-bdr">
                                                                                <li onClick={() => { }}>
                                                                                    <DropdownItem
                                                                                        tag="a"
                                                                                        href="#approve"
                                                                                        onClick={(ev) => {
                                                                                            ev.preventDefault();
                                                                                            setFormData({
                                                                                                id: item.holiday_id,
                                                                                                name: { label: item.holiday_name, value: item.holiday_name_id },
                                                                                                start: moment(item.holiday_start).toDate(),
                                                                                                end: moment(item.holiday_end).toDate(),
                                                                                            })
                                                                                        }}
                                                                                    >
                                                                                        <Icon name="pen2"></Icon>
                                                                                        <span>Edit</span>
                                                                                    </DropdownItem>
                                                                                </li>
                                                                                <li>
                                                                                    <DropdownItem
                                                                                        tag="a"
                                                                                        href="#approve"
                                                                                        onClick={(ev) => {
                                                                                            ev.preventDefault();
                                                                                            handleDeleteHoliday(item.holiday_id);
                                                                                        }}
                                                                                    >
                                                                                        <Icon name="trash"></Icon>
                                                                                        <span>Delete</span>
                                                                                    </DropdownItem>
                                                                                </li>
                                                                            </ul>
                                                                        </DropdownMenu>
                                                                    </UncontrolledDropdown>
                                                                )}
                                                            </li>
                                                        </ul>
                                                    </DataTableRow>
                                                </DataTableItem>
                                            );
                                        })}
                                    </DataTableBody>
                                    <div className="card-inner py-2">
                                        <div className="text-center">
                                            {isFetching && <Spinner />}
                                            {employees?.length == 0 && <span className="text-silent">No user found</span>}
                                        </div>
                                    </div>
                                </DataTable>
                            )}
                        </Col>
                    </Row>
                </Block>
            </Content>
        </React.Fragment>
    );
};
export default HolidayView;
