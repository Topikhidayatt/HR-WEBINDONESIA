import React, { useState } from "react";

import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from "reactstrap";

import { projectData } from "./ProjectData";
import Head from "../../../layout/head/Head";
import { formatNumber } from "../../../utils/Utils";
import Content from "../../../layout/content/Content";
import { useApplicantListQuery } from "./applicantApi";
import { useCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect } from "../../../components/Component";

export const ApplicantList = () => {
  const title = "Applicant"

  const [sm, updateSm] = useState(false);
  const [data, setData] = useState(projectData);
  const [currentPage, setCurrentPage] = useState(1);
  const [filterSearch, setFilterSearch] = useState("");
  const [filterCompTemp, setFilterCompTemp] = useState([]);
  const [filterComp, setFilterComp] = useState([]);
  const [itemPerPage, setItemPerPage] = useState(20);

  const { data: companies } = useCompanyMiscListQuery();
  const { data: applicants, isLoading, isFetching, refetch } = useApplicantListQuery({
    page: currentPage,
    limit: itemPerPage,
    company: filterComp?.map((comp) => comp.value) ?? null,
    search: filterSearch
  });

  const onFilterDropdownApply = () => {
    setFilterComp(filterCompTemp);
  }

  const onFilterDropdownReset = () => {
    setFilterComp([]);
    setFilterCompTemp([]);
  }

  const onLimitChange = (value) => {
    setItemPerPage(value);
    refetch();
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetch();
  };

  return (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page> {title}</BlockTitle>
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
                    <li>
                      <div className="form-control-wrap">
                        <div className="form-icon form-icon-right">
                          <Icon name="search"></Icon>
                        </div>
                        <input
                          type="text"
                          className="form-control"
                          id="default-04"
                          value={filterSearch}
                          placeholder="Search Applicant Name"
                          onChange={(e) => setFilterSearch(e.target.value)}
                        />
                      </div>
                    </li>
                    <li>
                      <div className="form-inline flex-nowrap gx-3">
                        <div className="form-wrap">
                          <RSelect
                            isMulti
                            options={companies?.map((company) => ({ label: company.company_name, value: company.company_id }))}
                            className="w-250px"
                            placeholder="Filter Company"
                            value={filterCompTemp}
                            onChange={(val) => setFilterCompTemp(val)}
                          />
                        </div>

                        <div className="btn-wrap">
                          <span className="d-none d-md-block">
                            <Button
                              disabled={filterCompTemp.length == 0}
                              color="light"
                              outline
                              className="btn-dim"
                              onClick={() => onFilterDropdownApply()}
                            >
                              Apply
                            </Button>
                            {(filterComp.length > 0) && <Button
                              color="danger"
                              outline
                              className="btn ms-1"
                              onClick={() => onFilterDropdownReset()}
                            >
                              Reset
                            </Button>}
                          </span>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </BlockHeadContent>
          </BlockBetween>
        </BlockHead>
        <Block>
          <DataTable className="card-stretch">
            <DataTableBody>
              <DataTableHead className="nk-tb-item nk-tb-head">
                <DataTableRow>
                  <span className="sub-text">Company</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">Name</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">KTP</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Email</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Phone</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Gender</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Birthplace</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Birthday</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Address</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Study</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Religion</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">User Image</span>
                </DataTableRow>
              </DataTableHead>
              {!isFetching && applicants.docs.map((item) => (
                <DataTableItem key={item._id}>
                  <DataTableRow>
                    <span className="tb-lead">{item.company.company_name}</span>
                  </DataTableRow>
                  <DataTableRow>
                    <span className="tb-lead">{item.fullname}</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="tb-lead">{item.ktp}</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="tb-lead">{item.email}</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="tb-lead">{item.phone}</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="tb-lead">{item.gender}</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="tb-lead">{item.birthplace}</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="tb-lead">{item.birthday}</span>
                  </DataTableRow>
                  <DataTableRow size="mb">
                    <span className="tb-lead">{item.address}</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="tb-lead">{item.study}</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="tb-lead">{item.religion}</span>
                  </DataTableRow>
                  {item.userImage ? (
                    <DataTableRow size="sm">
                      <a href={`https://is3.cloudhost.id/hrmsfiles/${item.userImage}`} target="_blank" download>
                        <Badge color="light">Download</Badge>
                      </a>
                    </DataTableRow>
                  ) : (
                    <DataTableRow size="sm">
                      <Badge color="light">File not Exist</Badge>
                    </DataTableRow>
                  )}
                </DataTableItem>
              ))}
            </DataTableBody>
            <div className="card-inner py-2">
              <div className="text-center">
                {isFetching && <Spinner />}
                {applicants?.docs.length == 0 && <span className="text-silent">No employee found</span>}
              </div>
              <div className="d-flex justify-between">
                {!isLoading && applicants.docs.length > 0 && (
                  <PaginationComponent
                    itemPerPage={applicants.limit}
                    totalItems={applicants.totalData}
                    paginate={onPageChange}
                    currentPage={currentPage}
                  />
                )}
                <div>
                  <span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (applicants?.totalData) ? formatNumber(applicants?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(applicants?.totalData ?? 0) : 0}</span>
                  <UncontrolledDropdown>
                    <DropdownToggle tag="a" className="btn btn-trigger btn-icon dropdown-toggle">
                      <Icon name="chevron-down"></Icon>
                    </DropdownToggle>
                    <DropdownMenu end className="dropdown-menu-xs">
                      <ul className="link-check">
                        <li>
                          <span>Show</span>
                        </li>
                        <li className={itemPerPage === 20 ? "active" : ""}>
                          <DropdownItem
                            tag="a"
                            href="#dropdownitem"
                            onClick={(ev) => {
                              ev.preventDefault();
                              onLimitChange(20);
                            }}
                          >
                            20
                          </DropdownItem>
                        </li>
                        <li className={itemPerPage === 100 ? "active" : ""}>
                          <DropdownItem
                            tag="a"
                            href="#dropdownitem"
                            onClick={(ev) => {
                              ev.preventDefault();
                              onLimitChange(100);
                            }}
                          >
                            100
                          </DropdownItem>
                        </li>
                      </ul>
                    </DropdownMenu>
                  </UncontrolledDropdown>
                </div>
              </div>
            </div>
          </DataTable>
        </Block>
      </Content>
    </React.Fragment>
  );
};

export default ApplicantList;
