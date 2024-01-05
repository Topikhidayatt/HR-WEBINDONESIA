import React, { useEffect, useState } from "react";

import moment from 'moment';
import Swal from "sweetalert2";
import DatePicker from "react-datepicker";
import { useSelector } from "react-redux";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from './addModal';
import EditModal from "./editModal";
import ApprovalModal from "./approvalModal";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { memoizedUserSelector } from "../../../store/reducers/authSlice";
import { useOvertimeApproveMutation, useOvertimeCheckedMutation, useOvertimeCreateMutation, useOvertimeListQuery, useOvertimeRejectMutation, useOvertimeUpdateMutation } from "./overtimeApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, TooltipComponent, UserAvatar } from "../../../components/Component";

const OvertimeList = () => {
  const title = 'Overtime Request';
  const user = useSelector(memoizedUserSelector);

  const [sm, updateSm] = useState(false);
  const [tablesm, updateTableSm] = useState(false);
  const [filterSearch, setFilterSearch] = useState("");
  const [selectedRow, setSelectedRow] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const [sort, setSort] = useState("DESC");
  const [itemPerPage, setItemPerPage] = useState(20);
  const [requestDate, setRequestDate] = useState(null);
  const [requestDateTemp, setRequestDateTemp] = useState(null);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [approvalType, setApprovalType] = useState('checked');
  const [alert, setAlert] = useState({
    type: '',
    message: '',
    open: false,
  })
  const [formData, setFormData] = useState({
    employee: '',
    date: new Date(),
    start: new Date(),
    end: new Date(),
    note: null,
    file: null,
  });
  const [modal, setModal] = useState({
    edit: false,
    add: false,
    approval: false,
  });

  const { data: overtimes, isLoading, isFetching, refetch } = useOvertimeListQuery({
    page: currentPage,
    sort,
    limit: itemPerPage,
    date: requestDate ? moment(requestDate).format('YYYY-MM-DD') : '',
    search: filterSearch
  }, { refetchOnMountOrArgChange: true });
  const [createOvertimeApi] = useOvertimeCreateMutation();
  const [updateOvertimeApi] = useOvertimeUpdateMutation();
  const [approveApi] = useOvertimeApproveMutation();
  const [checkedApi] = useOvertimeCheckedMutation();
  const [rejectApi] = useOvertimeRejectMutation();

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

  const onFilterReqDateApply = () => {
    setRequestDate(requestDateTemp);
  }

  const onFilterReqDateReset = () => {
    setRequestDateTemp(null);
    setRequestDate(null);
  }

  const onSortChange = (value) => {
    setSort(value);
    refetch();
  }

  const onLimitChange = (value) => {
    setItemPerPage(value);
    refetch();
  }

  const onPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    refetch();
  };

  const handleApprovalClick = (row, type) => {
    setSelectedRow(row);
    setApprovalType(type);
    setModal({ approval: true });
  }

  const handleEditClick = (row) => {
    setFormData({
      employee: `(${row.employee_nip}) ${row.employee_name}`,
      date: moment(row.overtime_request_date, 'YYYY-MM-DD').toDate(),
      start: moment(row.overtime_request_start, 'HH:mm').toDate(),
      end: moment(row.overtime_request_end, 'HH:mm').toDate(),
      note: row.overtime_request_note,
      file: null,
    });
    setSelectedRow(row);
    setModal({ edit: true });
  }

  const onApprovalSubmit = async (note, type) => {
    Swal.fire({
      title: `${type} this request?`,
      text: "You won't be able to revert this action",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, ${type}`,
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setIsLoadingData(true);
          let response;

          if (type == 'checked') {
            response = await checkedApi({ overtimeRequestId: selectedRow.overtime_request_id, note }).unwrap();
          } else if (type == 'approve') {
            response = await approveApi({ overtimeRequestId: selectedRow.overtime_request_id, note }).unwrap();
          } else {
            response = await rejectApi({ overtimeRequestId: selectedRow.overtime_request_id, note }).unwrap();
          }

          if (response.status) {
            setModal({ checked: false });
            setSelectedRow('');
            setAlert({
              open: true,
              message: `Overtime Request has been ${type}`,
              type: 'success',
            })
            await refetch();
          } else {
            setAlert({
              open: true,
              message: response.message,
              type: 'warning',
            })
          }
        } catch (error) {
          setAlert({
            open: true,
            message: err.message,
            type: 'danger',
          })
        } finally {
          setIsLoadingData(false);
        }
      }
    });
  }

  const onUpdateSubmit = async (submitData) => {
    try {
      const { start, end, note, file } = submitData;
      const formValues = new FormData();
      formValues.append('start', moment(start).format('HH:mm'));
      formValues.append('end', moment(end).format('HH:mm'));
      if (note) {
        formValues.append('note', note);
      }

      if (file) {
        formValues.append('file', file);
      }
      setIsLoadingData(true);
      let { data } = await updateOvertimeApi({ overtimeRequestId: selectedRow.overtime_request_id, body: formValues });

      setAlert({
        open: true,
        message: data.message,
        type: 'success',
      })
    } catch (err) {
      setAlert({
        open: true,
        message: err.message,
        type: 'danger',
      })
    } finally {
      setIsLoadingData(false);
      resetForm();
      setModal({ edit: false }, { add: false });
      await refetch();
    }
  };

  const onCreateSubmit = async (submitData) => {
    try {
      const { employee, date, start, end, note, file } = submitData;
      const formValues = new FormData();
      formValues.append('employee_id', employee.value);
      formValues.append('date', moment(date).format('YYYY-MM-DD'));
      formValues.append('start', moment(start).format('HH:mm'));
      formValues.append('end', moment(end).format('HH:mm'));
      if (note) {
        formValues.append('note', note);
      }

      if (file) {
        formValues.append('file', file);
      }
      setIsLoadingData(true);
      let { data } = await createOvertimeApi(formValues);

      setAlert({
        open: true,
        message: data.message,
        type: 'success',
      })
    } catch (err) {
      setAlert({
        open: true,
        message: err.message,
        type: 'danger',
      })
    } finally {
      setIsLoadingData(false);
      resetForm();
      setModal({ edit: false }, { add: false });
      await refetch();
    }
  };

  const closeModal = () => {
    setModal({ add: false })
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      employee: '',
      date: new Date(),
      start: new Date(),
      end: new Date(),
      note: null,
      file: null,
    });
  };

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
              <BlockDes className="text-soft">
                <p>You have total {!isLoading ? formatNumber(overtimes?.totalData ?? 0) : 0} employee.</p>
              </BlockDes>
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
                      <a
                        href="#export"
                        onClick={(ev) => {
                          ev.preventDefault();
                        }}
                        className="btn btn-white btn-outline-light"
                      >
                        <Icon name="download-cloud"></Icon>
                        <span>Export</span>
                      </a>
                    </li>
                    <li className="nk-block-tools-opt">
                      <Button color="primary" className="btn-text" onClick={() => setModal({ add: true })}>
                        Add Overtime Request
                      </Button>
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
            <div className="card-inner position-relative card-tools-toggle py-2">
              <div className="card-title-group">
                <div className="card-tools">
                  <div className="form-inline flex-nowrap gx-3">
                    <div className="form-wrap">
                      <DatePicker dateFormat="dd MMMM yyyy" placeholderText="Filter Request date" selected={requestDateTemp} onChange={(val) => setRequestDateTemp(val)} className="form-control date-picker" />{" "}
                    </div>
                    <div className="btn-wrap">
                      <span className="d-none d-md-block">
                        <Button
                          disabled={!requestDateTemp}
                          color="light"
                          outline
                          className="btn-dim"
                          onClick={() => onFilterReqDateApply()}
                        >
                          Apply
                        </Button>
                        {requestDate && <Button
                          color="error"
                          outline
                          className="btn-dim ml-1"
                          onClick={() => onFilterReqDateReset()}
                        >
                          Reset
                        </Button>}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="card-tools me-n1">
                  <ul className="btn-toolbar gx-1">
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
                    <li className="btn-toolbar-sep"></li>
                    <li>
                      <div className="toggle-wrap">
                        <Button
                          className={`btn-icon btn-trigger toggle ${tablesm ? "active" : ""}`}
                          onClick={() => updateTableSm(true)}
                        >
                          <Icon name="menu-right"></Icon>
                        </Button>
                        <div className={`toggle-content ${tablesm ? "content-active" : ""}`}>
                          <ul className="btn-toolbar gx-1">
                            <li className="toggle-close">
                              <Button className="btn-icon btn-trigger toggle" onClick={() => updateTableSm(false)}>
                                <Icon name="arrow-left"></Icon>
                              </Button>
                            </li>
                            <li>
                              <UncontrolledDropdown>
                                <DropdownToggle tag="a" className="btn btn-trigger btn-icon dropdown-toggle">
                                  <Icon name="setting"></Icon>
                                </DropdownToggle>
                                <DropdownMenu end className="dropdown-menu-xs">
                                  <ul className="link-check">
                                    <li>
                                      <span>Show</span>
                                    </li>

                                    <li className={itemPerPage === 10 ? "active" : ""}>
                                      <DropdownItem
                                        tag="a"
                                        href="#dropdownitem"
                                        onClick={(ev) => {
                                          ev.preventDefault();
                                          onLimitChange(10);
                                        }}
                                      >
                                        10
                                      </DropdownItem>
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
                                  </ul>
                                  <ul className="link-check">
                                    <li>
                                      <span>Order</span>
                                    </li>
                                    <li className={sort === "DESC" ? "active" : ""}>
                                      <DropdownItem
                                        tag="a"
                                        href="#dropdownitem"
                                        onClick={(ev) => {
                                          ev.preventDefault();
                                          onSortChange('DESC');
                                        }}
                                      >
                                        DESC
                                      </DropdownItem>
                                    </li>
                                    <li className={sort === "ASC" ? "active" : ""}>
                                      <DropdownItem
                                        tag="a"
                                        href="#dropdownitem"
                                        onClick={(ev) => {
                                          ev.preventDefault();
                                          onSortChange('ASC');
                                        }}
                                      >
                                        ASC
                                      </DropdownItem>
                                    </li>
                                  </ul>
                                </DropdownMenu>
                              </UncontrolledDropdown>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <DataTableBody compact>
              <DataTableHead>
                <DataTableRow size="md">
                  <span className="sub-text">Name</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">NIP</span>
                </DataTableRow>
                <DataTableRow>
                  <span className="sub-text">Date</span>
                </DataTableRow>
                <DataTableRow size="sm">
                  <span className="sub-text">Start Time</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">End Time</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Overtime</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Notes</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Document</span>
                </DataTableRow>
                <DataTableRow size="md">
                  <span className="sub-text">Status</span>
                </DataTableRow>
                <DataTableRow className="text-end">
                  <span className="sub-text">Action</span>
                </DataTableRow>
              </DataTableHead>
              {/*Head*/}
              {!isFetching && overtimes.docs?.map((item) => {
                return (
                  <DataTableItem key={item.overtime_request_id}>
                    <DataTableRow>
                      <div className="user-card">
                        <UserAvatar
                          theme={item.avatarBg}
                          className="xs"
                          text={findUpper(item.employee_name)}
                          image={item.image}
                        ></UserAvatar>
                        <div className="user-name">
                          <span className="tb-lead">{item.employee_name}</span>
                          <span className="text-muted fw-normal">{item.position_name}</span>
                        </div>
                      </div>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.employee_nip}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.overtime_request_date}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.overtime_request_start}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.overtime_request_end}</span>
                    </DataTableRow>
                    <DataTableRow size="md">
                      <span>{item.overtime_request_hours}</span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                      <span>{item.overtime_request_note ?? '-'}</span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                      {item.overtime_request_file ? <a href={`https://is3.cloudhost.id/hrmsfiles/overtime/${item.overtime_request_file}`} target="_blank" download>
                        <Badge color="light">Download</Badge>
                      </a> : <Badge color="light">File not Exist</Badge>}
                    </DataTableRow>
                    <DataTableRow size="lg">
                      <span>
                        {item.overtime_request_status == 0 && <Badge color="primary">New Request</Badge>}
                        {item.overtime_request_status == 1 && <Badge color="info">Checked</Badge>}
                        {item.overtime_request_status == 2 && <Badge color="success">Approved</Badge>}
                      </span>
                    </DataTableRow>
                    <DataTableRow className="nk-tb-col-tools">
                      {user.user_role != 'operator' && <ul className="nk-tb-actions gx-1">
                        {(user.user_role == 'supervisor' && item.overtime_request_status == 0) &&
                          <li className="nk-tb-action-hidden" onClick={() => { }}>
                            <TooltipComponent
                              onClick={() => handleApprovalClick(item, 'checked')}
                              tag="a"
                              containerClassName="btn btn-trigger btn-icon"
                              id={"checked" + item.overtime_request_id}
                              icon="check-circle-fill"
                              direction="top"
                              text="Checked Request"
                            />
                          </li>}
                        {(user.user_role == 'manager' && item.overtime_request_status == 1) &&
                          <li className="nk-tb-action-hidden" onClick={() => { }}>
                            <TooltipComponent
                              onClick={() => handleApprovalClick(item, 'approve')}
                              tag="a"
                              containerClassName="btn btn-trigger btn-icon"
                              id={"approve" + item.overtime_request_id}
                              icon="check-circle-fill"
                              direction="top"
                              text="Approve Request"
                            />
                          </li>}
                        <li>
                          {((user.user_role == 'supervisor' && item.overtime_request_status == 0) || (user.user_role == 'manager' && item.overtime_request_status == 1)) && <UncontrolledDropdown>
                            <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                              <Icon name="more-h"></Icon>
                            </DropdownToggle>
                            <DropdownMenu end>
                              <ul className="link-list-opt no-bdr">
                                {(user.user_role == 'supervisor' && item.overtime_request_status == 0) && <li onClick={() => { }}>
                                  <DropdownItem
                                    tag="a"
                                    href="#edit"
                                    onClick={(ev) => {
                                      ev.preventDefault();
                                      handleEditClick(item);
                                    }}
                                  >
                                    <Icon name="edit"></Icon>
                                    <span>Edit</span>
                                  </DropdownItem>
                                </li>}
                                {(user.user_role == 'supervisor' && item.overtime_request_status == 0) && (
                                  <React.Fragment>
                                    <li onClick={() => { }}>
                                      <DropdownItem
                                        tag="a"
                                        href="#checked"
                                        onClick={(ev) => {
                                          ev.preventDefault();
                                          handleApprovalClick(item, 'checked');
                                        }}
                                      >
                                        <Icon name="check-circle"></Icon>
                                        <span>Checked</span>
                                      </DropdownItem>
                                    </li>
                                  </React.Fragment>
                                )}
                                {(user.user_role == 'manager' && item.overtime_request_status == 1) && (
                                  <React.Fragment>
                                    <li onClick={() => { }}>
                                      <DropdownItem
                                        tag="a"
                                        href="#approve"
                                        onClick={(ev) => {
                                          ev.preventDefault();
                                          handleApprovalClick(item, 'approve');
                                        }}
                                      >
                                        <Icon name="check-circle"></Icon>
                                        <span>Approve</span>
                                      </DropdownItem>
                                    </li>
                                  </React.Fragment>
                                )}
                              </ul>
                            </DropdownMenu>
                          </UncontrolledDropdown>}
                        </li>
                      </ul>}
                    </DataTableRow>
                  </DataTableItem>
                );
              })}

            </DataTableBody>

            <div className="card-inner py-2">
              <div className="text-center">
                {isFetching && <Spinner />}
                {overtimes?.docs.length == 0 && <span className="text-silent">No employee found</span>}
              </div>
              {!isLoading && overtimes.docs.length > 0 && (
                <PaginationComponent
                  itemPerPage={overtimes.limit}
                  totalItems={overtimes.totalData}
                  paginate={onPageChange}
                  currentPage={currentPage}
                />
              )}
            </div>
          </DataTable>
        </Block>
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
        <ApprovalModal
          modal={modal.approval}
          closeModal={() => setModal({ approval: false })}
          data={selectedRow}
          type={approvalType}
          onSubmit={onApprovalSubmit}
          isLoading={isLoadingData}
        />
      </Content>
    </React.Fragment>
  );
};
export default OvertimeList;
