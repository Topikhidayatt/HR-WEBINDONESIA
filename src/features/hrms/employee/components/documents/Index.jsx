import { useEffect, useState } from 'react';

import { Card, CardBody, CardHeader } from 'reactstrap';
import { Icon } from '../../../../../components/Component';
import { useEmployeeUpdateMutation, useEmployeeViewAllDocumentsQuery } from '../../active/employeeApi';
import ModalEdit from './ModalEdit';

const Documents = ({ employee, alert, edit = true }) => {
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [modalEdit, setModalEdit] = useState(false);
    const [formData, setFormData] = useState({});

    const { data: documents, isLoading: isLoadingDocuments, refetch } = useEmployeeViewAllDocumentsQuery(employee.employee_id);

    const [updatePersonalInformationApi] = useEmployeeUpdateMutation();

    useEffect(() => {
        if (documents) {
            handleResetForm();
        }
    }, [documents]);

    const handleResetForm = () => {
        let dataForm = {};
        for (const document of documents) {
            dataForm = {
                ...dataForm,
                [`document-${document.documents_id}`]: document.employee_document_file,
            }
        }
        setFormData(dataForm);
    }

    const handleCloseModal = () => {
        setModalEdit(false);
        handleResetForm();
    }

    const handleSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);

            const formValues = new FormData();

            Object.keys(submitData).forEach((documentId) => {
                if (submitData[documentId] instanceof File) {
                    formValues.append(documentId, submitData[documentId]);
                }
            });

            await updatePersonalInformationApi({
                id: employee.employee_id,
                type: 'documents',
                body: formValues,
            }).unwrap();

            alert({
                open: true,
                message: 'Employee Documents Information Has Been Updated',
                type: 'success',
            })
        } catch (error) {
            console.log(error);
            alert({
                open: true,
                message: error?.data?.message || error.message || 'Internal Server Error',
                type: 'danger',
            });
        } finally {
            await refetch();
            setIsLoadingData(false);
            handleCloseModal();
        }
    }

    return (
        <>
            {!isLoadingDocuments && (
                <Card className='border shadow bg-grad-1 text-white'>
                    <CardHeader className='bg-transparent d-flex justify-between'>
                        <h6>Documents</h6>
                        {edit && (
                            <a
                                href="#"
                                className='text-white'
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleResetForm();
                                    setModalEdit(true);
                                }}>
                                Edit Info <Icon name="edit"></Icon>
                            </a>
                        )}
                    </CardHeader>
                    <CardBody>
                        <ul className="mb-0 pb-0">
                            {console.log(documents)}
                            {documents.length > 0 && documents.map((item) => (
                                <li className="d-flex  justify-between align-center pb-3" key={item.documents_id}>
                                    <span>{item.documents_name}</span>
                                    {console.log(item.employee_document_file)}
                                    {item.employee_document_file != null ? (
                                        <a href={item.employee_document_file} target='_blank' download={true} className="ms-1 text-white fs-4">
                                            <Icon name="download"></Icon>
                                        </a>
                                    ) : (
                                        <Icon name="cross-circle" className="text-danger fs-4 text-lg" ></Icon>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </CardBody>
                </Card>
            )}

            <ModalEdit
                modal={modalEdit}
                formData={formData}
                setFormData={setFormData}
                isLoading={isLoadingData}
                closeModal={handleCloseModal}
                onSubmit={handleSubmit}
            />
        </>
    )
}

export default Documents;