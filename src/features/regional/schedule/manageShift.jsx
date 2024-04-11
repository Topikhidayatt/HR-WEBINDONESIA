import React, { useEffect, useState } from 'react'
import SimpleBar from "simplebar-react";
import AddModal from './addShiftModal';
import EditModal from './editShiftModal';
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, Row } from "../../../components/Component";
import { Link } from 'react-router-dom';

export default function ManageShift({toggle}) {
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [shifts, setShifts] = useState([
        {
            id: 1,
            name: 'SHF1-Kordinator',
            shiftStart: '08.00',
            shiftEnd: '17.00',
        }
    ]);
    const [modal, setModal] = useState({
        edit: false,
        add: false
    });
    const [formData, setFormData] = useState({
        name: '',
        start: new Date(),
        end: new Date(),
        crossday: null,
        note: null,
    });

    const onCreateSubmit = () => {

    }

    const onUpdateSubmit = () => {

    }

    const closeModal = () => {
        setModal({ add: false })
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

    // useEffect(() => {
    //     console.log(toggle)
    // }, [])

    const filterSeachChanges = (search) => {
        // execute search
        console.log(search);
    }

    return (
        <>
        <SimpleBar
            className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${toggle ? "content-active" : ""
            }`}
        >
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
                                <span className="tb-lead">{item.name}</span>
                                <span className="sub-text">{item?.shiftStart + ' - ' + item?.shiftEnd} (Overnight)</span>
                            </DataTableRow>
                            <DataTableRow className="text-end">
                                <Link className='btn btn-xs' onClick={() => setModal({edit: true})}><Icon name="edit-alt" /></Link>
                            </DataTableRow>
                        </DataTableItem>
                    ))}

                    </DataTableBody>
                </DataTable>
                </Col>
            </Row>
            </Block>
        </SimpleBar>
        <AddModal
          modal={modal.add}
          formData={formData}
          setFormData={setFormData}
          closeModal={closeModal}
          onSubmit={onCreateSubmit}
          isLoading={isLoadingData}
        />
        <EditModal
          modal={modal.edit}
          formData={formData}
          setFormData={setFormData}
          closeModal={closeModal}
          onSubmit={onUpdateSubmit}
          isLoading={isLoadingData}
        />
        </>
    )
}
