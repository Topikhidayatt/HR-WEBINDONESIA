import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Button, Card, CardBody, Col, Form, Row, Spinner, UncontrolledAlert } from "reactstrap";

import useAccess from "../../../../../utils/access";
import { useGroupListQuery } from "../../group/groupApi";
import { useCompanyThrUpdateMutation, useCompanyThrViewQuery } from "./companyThrApi";
import { Block, BlockBetween, BlockHead, BlockTitle, Icon, RSelect } from "../../../../../components/Component";

const CompanyTHR = ({ id }) => {
    const { canAccess } = useAccess();

    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [formData, setFormData] = useState({});

    const [updateOvertimeApi] = useCompanyThrUpdateMutation();
    const { data: groups } = useGroupListQuery({ id });
    const { data: companies } = useCompanyThrViewQuery(id);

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

                if (existingValue.company_group_thr > 0) {
                    data[`group_${group.company_group_id}`] = { label: existingValue.company_group_thr_text, value: existingValue.company_group_thr, group: group.company_group_id };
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
                message: 'Overtime has been updated',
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

    const { reset, handleSubmit, formState: { errors } } = useForm();

    return (
        <Card className="card-bordered p-1">
            <CardBody>
                <Block>
                    <BlockBetween>
                        <BlockHead>
                            <BlockTitle tag="h5">THR Component Group</BlockTitle>
                            <p>Manage Tunjangan Hari Raya Group for payroll settings company</p>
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
                                            <RSelect
                                                value={formData[`group_${group.company_group_id}`]}
                                                isDisabled={!canAccess('company_edit')}
                                                options={[
                                                    { label: 'Basic Salary', value: 1, group: group.company_group_id },
                                                    { label: 'Wage', value: 2, group: group.company_group_id },
                                                    { label: 'Total Invoice', value: 3, group: group.company_group_id },
                                                ]}
                                                placeholder="Select Overtime"
                                                onChange={(val) => setFormData({ ...formData, [`group_${group.company_group_id}`]: val })}
                                            />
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


export default CompanyTHR;