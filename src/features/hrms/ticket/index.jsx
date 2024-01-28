import React, { useState } from "react";

import moment from "moment";
import download from 'downloadjs';
import { Link } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import { projectData } from "./ProjectData";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { useCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { findUpper, formatNumber, setDeadline } from "../../../utils/Utils";
import { useTicketSupportExportCsvMutation, useTicketSupportExportExcelMutation, useTicketSupportListQuery } from "./ticketSupportApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../components/Component";

export const TicketSupport = () => {
  const title = "Ticket Support";

  const [sm, updateSm] = useState(false);
  const [data, setData] = useState(projectData);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(20);
  const [filterCompTemp, setFilterCompTemp] = useState([]);
  const [filterComp, setFilterPos] = useState([]);
  const [filterSearch, setFilterSearch] = useState("");
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  })

  const { data: companies } = useCompanyMiscListQuery();
  const { data: tickets, isFetching, isLoading, refetch } = useTicketSupportListQuery({
    page: currentPage,
    limit: itemPerPage,
    company: filterComp?.map((comp) => comp.value) ?? null,
    search: filterSearch
  });
  const [exportExcelApi] = useTicketSupportExportExcelMutation();
  const [exportCsvApi] = useTicketSupportExportCsvMutation();

  const handleExport = async (type) => {
    setIsLoadingExport(true);
    try {
      if (type == 'excel') {
        const { data } = await exportExcelApi({
          company: filterComp?.map((comp) => comp.value) ?? null,
          search: filterSearch
        });
        download(data, 'ticket-support.xlsx');
      } else {
        const { data } = await exportCsvApi({
          company: filterComp?.map((comp) => comp.value) ?? null,
          search: filterSearch
        });
        download(data, 'ticket-support.csv');
      }

    } catch (err) {
      setAlert({
        open: true,
        message: err.message,
        type: 'danger',
      })
    } finally {
      setIsLoadingExport(false);
    }
  }

  const onFilterCompApply = () => {
    // console.log(filterPosTemp);
    setFilterPos(filterCompTemp);
  }

  const onFilterCompReset = () => {
    setFilterPos([]);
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

  // function to change the complete a project property
  const completeProject = (id) => {
    let newData = data;
    let index = newData.findIndex((item) => item.id === id);
    newData[index].deadline = setDeadline(0);
    setData([...newData]);
  };

  // Get current list, pagination
  const indexOfLastItem = currentPage * itemPerPage;
  const indexOfFirstItem = indexOfLastItem - itemPerPage;

  // Change Page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle tag="h3" page>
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
                          placeholder="Search Name or NIP"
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
                              disabled={!filterCompTemp}
                              color="light"
                              outline
                              className="btn-dim"
                              onClick={() => onFilterCompApply()}
                            >
                              Apply
                            </Button>
                            {filterComp.length > 0 && <Button
                              color="danger"
                              outline
                              className="btn ms-1"
                              onClick={() => onFilterCompReset()}
                            >
                              Reset
                            </Button>}
                          </span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <UncontrolledDropdown>
                        <DropdownToggle tag="a" className="btn btn-light">
                          {isLoadingExport ? <Spinner color="dark" size='sm' /> : 'Export'}
                        </DropdownToggle>
                        <DropdownMenu end className="dropdown-menu-xs">
                          <ul className="link-check">
                            <li>
                              <DropdownItem
                                tag="a"
                                href="#dropdownitem"
                                onClick={(ev) => {
                                  ev.preventDefault();
                                  handleExport('excel');
                                }}
                              >
                                Export to Excel
                              </DropdownItem>
                            </li>
                            <li>
                              <DropdownItem
                                tag="a"
                                href="#dropdownitem"
                                onClick={(ev) => {
                                  ev.preventDefault();
                                  handleExport('csv');
                                }}
                              >
                                Export to CSV
                              </DropdownItem>
                            </li>
                          </ul>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </li>
                  </ul>
                </div>
              </div>
            </BlockHeadContent>
          </BlockBetween>
          {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
            <Icon name="check-circle" />
            {alert.message}
          </UncontrolledAlert>}
        </BlockHead>
        <Block>
          <DataTable className="card-stretch">
            <DataTableBody>
              <DataTableHead className="nk-tb-item nk-tb-head">
                <DataTableRow>
                  <span className="sub-text">Name</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">NIP</span>
                </DataTableRow>
                <DataTableRow size="xxl">
                  <span className="sub-text">Company / Branch</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Subject</span>
                </DataTableRow>
                <DataTableRow size="xxl">
                  <span className="sub-text">Created At</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Status</span>
                </DataTableRow>
                <DataTableRow className="nk-tb-col-tools text-end">
                  <UncontrolledDropdown>
                    <DropdownToggle tag="a" className="btn btn-xs btn-trigger btn-icon dropdown-toggle me-n1">
                      <Icon name="more-h"></Icon>
                    </DropdownToggle>
                  </UncontrolledDropdown>
                </DataTableRow>
              </DataTableHead>
              {!isFetching && tickets.docs?.map((item) => (
                <DataTableItem key={item.id}>
                  <DataTableRow>
                    <Link to={`/hr/employee/${item.employee_id}`}>
                      <div className="user-card">
                        <UserAvatar
                          theme={item.avatarBg}
                          className="xs"
                          text={findUpper(item.employee_name)}
                          image={item.image}
                        ></UserAvatar>
                        <div className="user-name">
                          <span className="tb-lead">{item.employee_name}</span>
                          <span className="text-muted fw-normal">{item.employee_gender == 'L' ? 'Laki - Laki' : 'Perempuan'}</span>
                        </div>
                      </div>
                    </Link>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span>{item.employee_nip}</span>
                  </DataTableRow>
                  <DataTableRow size="sm">
                    <span className="tb-lead">{item.company_name}</span>
                    <span className="sub-text">{item.branch_name}</span>
                  </DataTableRow>
                  <DataTableRow size="lg">
                    <span>{item.ticket_subject}</span>
                  </DataTableRow>
                  <DataTableRow size="xxl">
                    <span>
                      {moment(item.ticket_created_at).format('DD MMMM YYYY HH:mm A')}
                    </span>
                  </DataTableRow>
                  <DataTableRow>
                    <span>
                      {item.ticket_status == 'open' && <Badge color="primary">Open</Badge>}
                      {item.ticket_status == 'closed' && <Badge color="success">Closed</Badge>}
                    </span>
                  </DataTableRow>
                  <DataTableRow className="nk-tb-col-tools text-end">
                    {item.ticket_status == 'open' && (
                      <ul className="nk-tb-actions gx-1">
                        <li>
                          <UncontrolledDropdown>
                            <DropdownToggle tag="a" className="text-soft dropdown-toggle btn btn-icon btn-trigger">
                              <Icon name="more-h"></Icon>
                            </DropdownToggle>
                            <DropdownMenu end>
                              <ul className="link-list-opt no-bdr">
                                <li onClick={() => completeProject(item.id)}>
                                  <DropdownItem
                                    tag="a"
                                    href="#markasdone"
                                    onClick={(ev) => {
                                      ev.preventDefault();
                                    }}
                                  >
                                    <Icon name="check-round-cut"></Icon>
                                    <span>Mark As Done</span>
                                  </DropdownItem>
                                </li>
                              </ul>
                            </DropdownMenu>
                          </UncontrolledDropdown>
                        </li>
                      </ul>
                    )}
                  </DataTableRow>
                </DataTableItem>
              ))}
            </DataTableBody>


            <div className="card-inner py-2">
              <div className="text-center">
                {isFetching && <Spinner />}
                {tickets?.docs.length == 0 && <span className="text-silent">No employee contract found</span>}
              </div>
              <div className="d-flex justify-between">
                {!isLoading && tickets.docs.length > 0 && (
                  <PaginationComponent
                    itemPerPage={tickets.limit}
                    totalItems={tickets.totalData}
                    paginate={onPageChange}
                    currentPage={currentPage}
                  />
                )}
                <div>
                  <span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (tickets?.totalData) ? (tickets?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(tickets?.totalData ?? 0) : 0}</span>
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

export default TicketSupport;
