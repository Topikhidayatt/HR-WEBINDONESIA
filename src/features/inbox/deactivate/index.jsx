import React, { useEffect, useState, forwardRef } from "react";
import SimpleBar from "simplebar-react";
import DetailView from "./view";
import DatePicker from 'react-datepicker'
import { contacts } from "../InboxData";
import { Icon, UserAvatar, TooltipComponent, RSelect, Button } from "@components/Component";
import { findUpper } from "@utils/Utils";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from "reactstrap";
import { inboxList } from "./ApiData";

const DateIconInput = forwardRef(({ value, onClick, onChange }, ref) => (
  <div onClick={onClick} ref={ref}>
    <div className="form-icon form-icon-left">
      <Icon name="calendar"></Icon>
    </div>
    <input className="form-control date-picker" type="text" placeholder="Filter Date" value={value} onChange={onChange} />
  </div>
));

const InboxBody = ({
  aside,
  setAside,
  currentTab
}) => {
  const [refresh, setRefresh] = useState(false);
  const [data, setData] = useState([]);
  const [messageView, setMessageView] = useState(false);
  const [totalItems] = useState(10);
  const [itemPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [mailData, setMailData] = useState(1);
  const [filterSeachChanges, setFilterSearchChanges] = useState('');
  const [filterStatus, setFilterStatus] = useState(false);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const [searchToggle, setSearchToggle] = useState(false);
  const [formData, setFormData] = useState({
    fil: '',
    endDate: '',
  })

  useEffect(() => {
    setData(inboxList)
  }, [data]);

  const toggleSearch = () => {
    setSearchToggle(!searchToggle);
  };

  const onRangeChange = (dates) => {
    const [start, end] = dates;        
    setFormData({ ...formData, startDate: start, endDate: end });
  }

  const deleteInbox = (id) => {
    let defaultData = data;
    if (currentTab !== "Trash") {
      let item = defaultData.findIndex((item) => item.id === id);
      defaultData[item].message.meta.trash = true;
      defaultData[item].message.meta.archive = false;
    } else {
      let item = defaultData.findIndex((item) => item.id === id);
      defaultData[item].message.meta.inbox = false;
    }
    setData([...defaultData]);
    setMessageView(false);
  };

  const onFavoriteClick = (id) => {
    let defaultData = data;
    let item = defaultData.findIndex((item) => item.id === id);
    defaultData[item].message.meta.favourite = !defaultData[item].message.meta.favourite;
    setData([...defaultData]);
  };

  const toggleUnread = (id) => {
    let defaultData = data;
    let item = defaultData.findIndex((item) => item.id === id);
    defaultData[item].message.meta.unread = true;
    setData([...defaultData]);
  };

  const onArchiveClick = (id) => {
    let defaultData = data;
    let item = defaultData.findIndex((item) => item.id === id);
    if (currentTab === "Archive") {
      defaultData[item].message.meta.archive = false;
    } else {
      defaultData[item].message.meta.archive = true;
    }
    setData([...defaultData]);
    setMessageView(false);
  };

  const onSpamClick = (id) => {
    let defaultData = data;
    let item = defaultData.findIndex((item) => item.id === id);
    defaultData[item].message.meta.spam = true;
    setData([...defaultData]);
    setMessageView(false);
  };

  const toggleMessageView = () => {
    setMessageView(!messageView);
  };

  const toggleRefresh = () => {
    setRefresh(true);
    setTimeout(() => setRefresh(false), 3000);
  };

  const getUser = (id) => {
    let user = contacts.find((el) => el.id === id);
    return user;
  };

  const onListClick = (ev, item) => {
    ev.preventDefault();
    toggleMessageView();
    setMailData(item);
    toggleUnread(item.id);
  };

  const onFilterDropdownApply = () => {
    
  }

  const onFilterDropdownReset = () => {

  }

  // Get current list, pagination
  // const indexOfLastItem = currentPage * itemPerPage;
  // const indexOfFirstItem = indexOfLastItem - itemPerPage;
  // const currentItems = tabData.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="nk-ibx-body bg-white">
      {messageView ? (
        <DetailView
          mailData={mailData}
          setMailData={setMailData}
          toggleMessageView={toggleMessageView}
          onFavoriteClick={onFavoriteClick}
          deleteInbox={deleteInbox}
          onArchiveClick={onArchiveClick}
          onSpamClick={onSpamClick}
        />
      ) : (
        <React.Fragment>
          <div className="nk-ibx-head">
            <div className="nk-ibx-head-actions">
            <h5 className="mb-0">Request Deactivate Employee</h5>
            </div>
            <div>
              <ul className="nk-ibx-head-tools g-1">
                <li>
                  <div className="form-inline flex-nowrap gx-3">
                    <div className="form-wrap">
                      <RSelect
                        isMulti
                        options={[
                          {value:1, label:'New Request'},
                          {value:1, label:'Processed'},
                        ]}
                        className="w-200px"
                        placeholder="All Status"
                        value={filterStatus}
                        onChange={(val) => console.log(val)}
                      />
                    </div>
                    <div className="form-wrap">
                      <DatePicker
                          selected={formData.startDate}
                          startDate={formData.startDate}
                          endDate={formData.endDate}
                          selectsRange
                          className="form-control date-picker"
                          placeholderText="Filter Date"
                          onChange={onRangeChange}
                          dateFormat={"dd MMMM Y"}
                          customInput={<DateIconInput />}
                      />
                    </div>

                    <div className="btn-wrap">
                      <span className="d-none d-md-block">
                        <Button
                          disabled={filterStatus.length == 0}
                          color="light"
                          outline
                          className="btn-dim"
                          onClick={() => onFilterDropdownApply()}
                        >
                          Apply
                        </Button>
                        {(filterStatus.length > 0) && <Button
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
                {/* <li className="btn-toolbar-sep"></li> */}
              </ul>
            </div>
          </div>
          <React.Fragment>
            <SimpleBar className="nk-ibx-list">
              {refresh ? (
                <div className="d-flex flex-row justify-content-center align-items-center mt-5">
                  <Spinner size="lg" type="grow" color="primary"></Spinner>
                </div>
              ) : data.length > 0 ? (
                data.map((item) => {
                  let user = getUser(item.userId);
                    return (
                      <div className={`nk-ibx-item ${item.message.meta.unread ? "" : "is-unread"}`} key={item.id}>
                        <a
                          href="#item"
                          onClick={(ev) => {
                            onListClick(ev, item);
                          }}
                          className="nk-ibx-link current"
                        >
                          <span></span>
                        </a>
                        <div className="nk-ibx-item-elem nk-ibx-item-user">
                          {/* Request By */}
                          <div className="user-card">
                            <UserAvatar text={findUpper(user.name)} image={user.img} theme={user.theme} />
                            <div className="user-name">
                              <div className="lead-text">{user.name}</div>
                            </div>
                          </div>
                        </div>
                        <div className="nk-ibx-item-elem nk-ibx-item-fluid">
                          <div className="nk-ibx-context-group">
                            {/* Status Request */}
                            {item.message.meta.tags.length > 0 && (
                              <div className="nk-ibx-context-badges">
                                <Badge color={item.message.meta.tags[0].color}>
                                  {item.message.meta.tags[0].text}
                                </Badge>
                              </div>
                            )}
                            {/* Judul request */}
                            <div className="nk-ibx-context">
                              <span className="nk-ibx-context-text">
                                <span className="heading">
                                  {item.message.subject ? item.message.subject : "(no subject)"}
                                </span>
                              </span>
                            </div>
                          </div>
                        </div>
                        {/* Label status ada file attachment atau tidak */}
                        {item.message.reply[item.message.reply.length - 1].attachment && (
                          <div className="nk-ibx-item-elem nk-ibx-item-attach">
                            <a className="link link-light" href="#link" onClick={(ev) => ev.preventDefault()}>
                              <Icon name="clip-h"></Icon>
                            </a>
                          </div>
                        )}
                        {/* Tanggal dan jam request */}
                        <div className="nk-ibx-item-elem nk-ibx-item-time">
                          <div className="sub-text">{item.message.reply[item.message.reply.length - 1].time}</div>
                        </div>
                        <div className="nk-ibx-item-elem nk-ibx-item-tools">
                          <div className="ibx-actions">
                            <ul className="ibx-actions-visible gx-2">
                              <li>
                                <UncontrolledDropdown>
                                  <DropdownToggle
                                    tag={"a"}
                                    href="#item"
                                    onClick={(ev) => ev.preventDefault()}
                                    className="dropdown-toggle btn btn-sm btn-icon btn-trigger"
                                  >
                                    <Icon name="more-h"></Icon>
                                  </DropdownToggle>
                                  <DropdownMenu end>
                                    <ul className="link-list-opt no-bdr">
                                      <li>
                                        <DropdownItem
                                          tag="a"
                                          href="#item"
                                          onClick={(ev) => {
                                            ev.preventDefault();
                                            toggleMessageView();
                                            setMailData(item);
                                          }}
                                        >
                                          <Icon name="eye"></Icon>
                                          <span>View</span>
                                        </DropdownItem>
                                      </li>
                                      {/* <li>
                                        <DropdownItem
                                          tag="a"
                                          href="#item"
                                          onClick={(ev) => {
                                            ev.preventDefault();
                                            deleteInbox(item.id);
                                          }}
                                        >
                                          <Icon name="trash"></Icon>
                                          <span>Delete</span>
                                        </DropdownItem>
                                      </li>
                                      <li>
                                        <DropdownItem
                                          tag="a"
                                          href="#item"
                                          onClick={(ev) => {
                                            ev.preventDefault();
                                            onArchiveClick(item.id);
                                          }}
                                        >
                                          <Icon name="archived"></Icon>
                                          <span>{`${currentTab === "Archive" ? "Unarchive" : "Archive"}`}</span>
                                        </DropdownItem>
                                      </li> */}
                                    </ul>
                                  </DropdownMenu>
                                </UncontrolledDropdown>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    );
                })
              ) : (
                <div className="d-flex justify-content-center align-items-center py-3">
                  <span className="text-mute">No mails available</span>
                </div>
              )}
            </SimpleBar>
          </React.Fragment>
        </React.Fragment>
      )}
    </div>
  );
};

export default InboxBody;
