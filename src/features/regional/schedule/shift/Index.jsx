import React, { useEffect, useMemo, useState } from 'react'

import moment from 'moment';
import SimpleBar from "simplebar-react";
import { Link } from 'react-router-dom';
import { Spinner, UncontrolledAlert } from 'reactstrap';
import { debounce } from 'lodash';

import ModalAdd from './ModalAdd';
import EditModal from './ModalEdit';
import { useLazyShiftListQuery, useShiftCreateMutation, useShiftUpdateMutation } from './shiftApi';
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, Row } from "../../../../components/Component";

const Shift = ({ open, refetch }) => {
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [shifts, setShifts] = useState([]);
    const [modal, setModal] = useState({ edit: false, add: false });
    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [filterSearch, setFilterSearch] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        start: new Date(),
        end: new Date(),
        overnight: true,
    });

    const [getShiftsApi, { isFetching }] = useLazyShiftListQuery();
    const [updateShiftApi] = useShiftUpdateMutation();
    const [createShiftApi] = useShiftCreateMutation();

    const getData = async () => {
        const { data: shifts } = await getShiftsApi({
            search: filterSearch
        });
        setShifts(shifts);
    }

    useEffect(() => {
        if (open) {
            getData();
        }
    }, [open, filterSearch]);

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

    const onCreateSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);

            await createShiftApi({
                name: submitData.name,
                start: moment(submitData.start).format('HH:mm:ss'),
                end: moment(submitData.end).format('HH:mm:ss'),
                overnight: submitData.overnight,
            }).unwrap();

            setAlert({
                open: true,
                message: 'Shift Has Been Created',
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
            await getData();
            setIsLoadingData(false);
            handleCloseModal();
        }
    }

    const onUpdateSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);

            await updateShiftApi({
                id: formData.id,
                body: {
                    name: submitData.name,
                    start: moment(submitData.start).format('HH:mm:ss'),
                    end: moment(submitData.end).format('HH:mm:ss'),
                    overnight: submitData.overnight,
                }
            }).unwrap();

            setAlert({
                open: true,
                message: 'Shift Has Been Updated',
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
            await getData();
            setIsLoadingData(false);
            handleCloseModal();
        }
    }

    const onEditClick = (row) => {
        setFormData({
            id: row.shift_id,
            name: row.shift_name,
            start: moment(row.shift_start, 'HH:mm:ss').toDate(),
            end: moment(row.shift_end, 'HH:mm:ss').toDate(),
            overnight: row.shift_overnight == 1,
        });
        setModal({ edit: true, add: false });
    }

    const handleCloseModal = () => {
        setModal({ add: false, edit: false })
        resetForm();
    };

    const resetForm = () => {
        setFormData({
            name: '',
            start: new Date(),
            end: new Date(),
            crossday: null,
            note: null,
        });
    };

    const filterSeachChanges = useMemo(() => {
        return debounce((e) => setFilterSearch(e.target.value), 300);
    }, []);

    return (
        <>
            <SimpleBar className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${open ? "content-active" : ""}`}>
                <BlockHead>
                    <BlockBetween>
                        <BlockHeadContent>
                            <BlockTitle tag="h5">Manage Shift</BlockTitle>
                            <BlockDes>
                                <p>List of Shift on this Branch</p>
                            </BlockDes>
                        </BlockHeadContent>
                        <BlockHeadContent>
                            <Button color="primary" type="button" onClick={() => setModal({ add: true })}>
                                {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Add"}
                            </Button>
                        </BlockHeadContent>
                    </BlockBetween>
                    {alert.open && (
                        <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                            <Icon name="check-circle" />
                            {alert.message}
                        </UncontrolledAlert>
                    )}
                </BlockHead>
                <Block>
                    <Row className="g-3">
                        <Col size="12">
                            <div className="form-control-wrap mb-2">
                                <div className="form-icon form-icon-right">
                                    <Icon name="search"></Icon>
                                </div>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="default-04"
                                    placeholder="Search Shift Name"
                                    onChange={(e) => filterSeachChanges(e)}
                                />
                            </div>
                            <DataTable className="card-stretch table-employee-open-shift">
                                <DataTableBody compact>
                                    <DataTableHead>
                                        <DataTableRow size="lg">
                                            <span className="text-black fw-bold">Shift Name</span>
                                        </DataTableRow>
                                        <DataTableRow size="sm"></DataTableRow>
                                    </DataTableHead>
                                    {/*Head*/}
                                    {shifts?.map((item) => (
                                        <DataTableItem key={item.id}>
                                            <DataTableRow>
                                                <span className="tb-lead">{item.shift_name}</span>
                                                <span className="sub-text">{moment(item?.shift_start, 'HH:mm:ss').format('hh:mm A') + ' - ' + moment(item?.shift_end, 'HH:mm:ss').format('hh:mm A')} {item.shift_overnight == 1 && `(Overnight)`}</span>
                                            </DataTableRow>
                                            <DataTableRow className="text-end">
                                                <Link className='btn btn-xs' onClick={() => onEditClick(item)}><Icon name="edit-alt" /></Link>
                                            </DataTableRow>
                                        </DataTableItem>
                                    ))}
                                </DataTableBody>
                                {isFetching && (
                                    <div className="card-inner py-2">
                                        <div className="text-center">
                                            {isFetching && <Spinner />}
                                        </div>
                                    </div>
                                )}
                                {shifts?.length == 0 && (
                                    <div className="card-inner py-2">
                                        <div className="text-center">
                                            <span className="text-silent">No Shift found</span>
                                        </div>
                                    </div>
                                )}
                            </DataTable>
                        </Col>
                    </Row>
                </Block>
            </SimpleBar>

            <ModalAdd
                modal={modal.add}
                formData={formData}
                setFormData={setFormData}
                closeModal={handleCloseModal}
                onSubmit={onCreateSubmit}
                isLoading={isLoadingData}
            />

            <EditModal
                modal={modal.edit}
                formData={formData}
                setFormData={setFormData}
                closeModal={handleCloseModal}
                onSubmit={onUpdateSubmit}
                isLoading={isLoadingData}
            />
        </>
    )
}

export default Shift;
