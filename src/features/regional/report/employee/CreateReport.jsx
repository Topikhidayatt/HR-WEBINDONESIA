import React, { useEffect, useState } from 'react'

import SimpleBar from "simplebar-react";
import { useForm } from "react-hook-form";
import { Form, Spinner } from 'reactstrap';

import { Block, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, RSelect, RSelectAsync } from '@components/Component';

import { useLazyPositionMiscListQuery } from '@utils/miscRegionalApi';
import { useLazyEmployeeListQuery } from '../../employee/active/employeeApi';

const CreateReport = ({ open, formData, setFormData, onSubmit, isLoading }) => {
    const [positions, setPositions] = useState([]);

    const [getPositionApi] = useLazyPositionMiscListQuery();
    const [getEmployeeByCompanyApi] = useLazyEmployeeListQuery()

    const getData = async () => {
        const { data: positions } = await getPositionApi();
        setPositions(positions);
    }

    useEffect(() => {
        if (open && formData.company?.value == undefined) {
            getData();
        }
    }, [open]);

    useEffect(() => {
        reset(formData)
    }, [formData]);

    const { reset, handleSubmit } = useForm();

    const promiseOptions = (value, cb) => {
        getEmployeeByCompanyApi({
            position: formData?.position?.map((item) => item.value),
            search: value,
        }).then(({ data }) => {
            cb(data.docs.map((employee) => ({ label: `(${employee.employee_nip}) ${employee.employee_name}`, value: employee.employee_id })))
        })
    }

    return (
        <>
            <SimpleBar className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${open ? "content-active" : ""}`}>
                <BlockHead>
                    <BlockHeadContent>
                        <BlockTitle tag="h5">Employee Report</BlockTitle>
                        <BlockDes>
                            <p>Input filter to generate report.</p>
                        </BlockDes>
                    </BlockHeadContent>
                </BlockHead>
                <Form className="row gy-4" noValidate onSubmit={handleSubmit(() => onSubmit(1))}>
                    <Block>
                        <div className="form-group">
                            <ul className="custom-control-group w-100">
                                <li className='w-50'>
                                    <div className="d-block custom-control custom-radio custom-control-pro no-control ">
                                        <input type="radio" name="isactive" value={formData.type == 'active'} className="custom-control-input" id="btnOnlyIconRadio1" checked={formData.type == 'active'} onChange={(e) => setFormData({ ...formData, type: e.currentTarget.checked ? 'active' : 'nonactive' })} />
                                        <label className="w-100 justify-center custom-control-label" htmlFor="btnOnlyIconRadio1">
                                            Active
                                        </label>
                                    </div>
                                </li>
                                <li className='w-50'>
                                    <div className="d-block custom-control custom-radio custom-control-pro no-control ">
                                        <input type="radio" name="isactive" value={formData.type == 'nonactive'} className="custom-control-input" id="btnOnlyIconRadio2" checked={formData.type == 'nonactive'} onChange={(e) => setFormData({ ...formData, type: e.currentTarget.checked ? 'nonactive' : 'active' })} />
                                        <label className="w-100 justify-center custom-control-label" htmlFor="btnOnlyIconRadio2">
                                            Non-Active
                                        </label>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Position</label>
                            <div className="form-wrap">
                                <RSelect
                                    isMulti
                                    options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                                    className="w-full"
                                    placeholder="Select Position"
                                    value={formData.position}
                                    onChange={(val) => setFormData({ ...formData, position: val })}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Employee </label>
                            <div className="form-control-wrap">
                                <RSelectAsync
                                    isMulti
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
                        <Button color="primary" size="md" type="submit" disabled={isLoading}>
                            {isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
                        </Button>
                    </Block>
                </Form>
            </SimpleBar>
        </>
    )
}

export default CreateReport;