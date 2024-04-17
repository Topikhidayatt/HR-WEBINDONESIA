import moment from "moment";
import { Spinner } from 'reactstrap';

import { DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow } from "../../../../../components/Component";
import { useEmployeeViewAllJobsQuery } from "../../active/employeeApi";

const JobHistoryInformation = ({ employee }) => {

    const { data: jobs, isFetching } = useEmployeeViewAllJobsQuery(employee.employee_id);
    console.log(jobs);
    return (
        <>
            <DataTable className="card-stretch">
                <div className="card-inner">
                    <div className="card-title-group">
                        <div className="card-title">
                            <h6 className='my-0'>Job History</h6>
                        </div>
                        <div className="card-tools me-n1">
                        </div>
                    </div>
                </div>
                <DataTableBody compact>
                    <DataTableHead className="nk-tb-item nk-tb-head">
                        <DataTableRow>
                            <span className="sub-text">Company</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Position</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Description</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Start</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">End</span>
                        </DataTableRow>
                    </DataTableHead>
                    {!isFetching && jobs?.map((item) => (
                        <DataTableItem key={item.employee_job_id}>
                            <DataTableRow>
                                <span className='tb-lead'>{item.employee_job_company}</span>
                            </DataTableRow>
                            <DataTableRow>
                                <span className='tb-lead'>{item.employee_job_position}</span>
                            </DataTableRow>
                            <DataTableRow>
                                <span className="tb-lead">{item.employee_job_description && item.employee_job_description.length > 40 ? `${item.employee_job_description.substring(0, 40)}...` : (item.employee_job_description ?? '-')}</span>
                            </DataTableRow>
                            <DataTableRow>
                                <span className='tb-lead'>{item.employee_job_start ? moment(item.employee_job_start, 'Y-MM-DD').format('DD MMMM Y') : '-'}</span>
                            </DataTableRow>
                            <DataTableRow>
                                <span className='tb-lead'>{item.employee_job_end ? moment(item.employee_job_end, 'Y-MM-DD').format('DD MMMM Y') : '-'}</span>
                            </DataTableRow>
                        </DataTableItem>
                    ))}
                </DataTableBody>
                <div className="card-inner">
                    <div className="text-center">
                        {isFetching && <Spinner />}
                        {jobs?.length == 0 && <span className="text-silent">Employee does not have job history</span>}
                    </div>
                </div>
            </DataTable>
        </>
    );
}

export default JobHistoryInformation;