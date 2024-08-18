import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Button, Card, CardBody, Col, Form, Row, Spinner, UncontrolledAlert } from "reactstrap";

import useAccess from "../../../../../../utils/access";
import { useGroupListQuery } from "../../../group/groupApi";
import { Block, BlockBetween, BlockHead, BlockTitle, Icon } from "../../../../../../components/Component";
import { useCompanyAbsenceDeductionGroupUpdateMutation, useCompanyAbsenceDeductionGroupViewQuery } from "./companyAbsenceDeductionGroupApi";

const CompanyDeductionGroup = ({ id }) => {
    const { canAccess } = useAccess();

    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [formData, setFormData] = useState({});

    const [updateOvertimeApi] = useCompanyAbsenceDeductionGroupUpdateMutation();
    const { data: groups } = useGroupListQuery({ id });
    const { data: companies, refetch } = useCompanyAbsenceDeductionGroupViewQuery(id);

    useEffect(() => {
        reset(formData);
    }, [formData]);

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
        if (companies && groups) {
            const data = {};

            for (const group of groups) {
                const existingValue = companies.find((company) => company.company_group_id == group.company_group_id);
                if (existingValue.company_group_absence_deduction > 0) {
                    data[`group_${group.company_group_id}`] = { value: existingValue.company_group_absence_deduction, group: group.company_group_id };
                } else {
                    data[`group_${group.company_group_id}`] = '';
                }
            }

            setFormData(data);
        }
    }, [companies, groups])

    const handleCreate = async (submitData) => {
        try {
            setIsLoadingData(true);
            await updateOvertimeApi({
                id,
                body: {
                    groups: Object.values(submitData).filter((item) => typeof item == 'object')
                }
            }).unwrap();

            setAlert({
                open: true,
                message: 'Absence Deduction Group has been updated',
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
            await refetch();
        }
    }

    const { reset, handleSubmit } = useForm();

    return (
        <Card className="card-bordered p-1 mt-4">
            <CardBody>
                <Block>
                    <BlockBetween>
                        <BlockHead>
                            <BlockTitle tag="h5">Group Absence Deduction</BlockTitle>
                            <p>Group Absence Deduction for individual group</p>
                        </BlockHead>
                    </BlockBetween>
                    {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                        <Icon name="check-circle" />
                        {alert.message}
                    </UncontrolledAlert>}
                    <Form className="row mt-3" onSubmit={handleSubmit(handleCreate)}>
                        {groups?.map((group) => (
                            <Row className="g-1 align-center ms-1">
                                <Col lg="5">
                                    <div className="form-group">
                                        <label className="form-label">{group.company_group_name}</label>
                                    </div>
                                </Col>
                                <Col lg="7">
                                    <div className="form-group">
                                        <div className="form-control-wrap">
                                            <div className="input-group">
                                                <div className="input-group-prepend">
                                                    <span className="input-group-text" id="basic-addon4">
                                                        Rp.
                                                    </span>
                                                </div>
                                                <input
                                                    type="text"
                                                    value={formData[`group_${group.company_group_id}`]?.value}
                                                    placeholder="Enter Absence Deduction Group"
                                                    onChange={(e) => setFormData({ ...formData, [`group_${group.company_group_id}`]: { value: e.target.value, group: group.company_group_id } })}
                                                    disabled={!canAccess('company_edit')}
                                                    className="form-control"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        ))}
                        {canAccess('company_edit') && (
                            <Row className="mt-3">
                                <Col size="12">
                                    <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                                        <li>
                                            <Button color="primary" size="md" type="submit" disabled={isLoadingData}>
                                                {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Submit"}
                                            </Button>
                                        </li>
                                    </ul>
                                </Col>
                            </Row>
                        )}
                    </Form>
                </Block>
            </CardBody>
        </Card>
    );
}


export default CompanyDeductionGroup;