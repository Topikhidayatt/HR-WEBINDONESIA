import { Card, CardBody, CardHeader } from 'reactstrap';

import { Icon } from '../../../../../components/Component';
import { useEmployeeViewAllDocumentsQuery } from '../../active/employeeApi';

const Documents = ({ employee }) => {
    const { data: documents, isLoading: isLoadingDocuments } = useEmployeeViewAllDocumentsQuery(employee.employee_id);

    return (
        <>
            {!isLoadingDocuments && (
                <Card className='border shadow bg-grad-1 text-white'>
                    <CardHeader className='bg-transparent d-flex justify-between'>
                        <h6>Documents</h6>
                    </CardHeader>
                    <CardBody>
                        <ul className="mb-0 pb-0">
                            {employee.document_permohonan && (
                                <li className="d-flex justify-between align-center pb-3">
                                    <span>Dokumen Permohonan Candidate</span>
                                    <a href={employee.document_permohonan} className="ms-1 text-white fs-4"><Icon name="download"></Icon></a>
                                </li>
                            )}
                            {employee.document_psikotes && (
                                <li className="d-flex justify-between align-center pb-3">
                                    <span>Dokumen Psikotes Candidate</span>
                                    <a href={employee.document_psikotes} className="ms-1 text-white fs-4"><Icon name="download"></Icon></a>
                                </li>
                            )}
                            {documents.length > 0 && documents.map((item) => (
                                <li className="d-flex  justify-between align-center pb-3" key={item.documents_id}>
                                    <span>{item.documents_name}</span>
                                    {item.employee_document_file != null ? (
                                        <a href={item.employee_document_file_url} target='_blank' download={true} className="ms-1 text-white fs-4">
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
        </>
    )
}

export default Documents;