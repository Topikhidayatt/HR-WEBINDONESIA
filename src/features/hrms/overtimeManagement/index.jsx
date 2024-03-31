import React, { useEffect, useMemo, useState } from "react";

import { debounce } from 'lodash';
import { DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

import AddModal from "./FormModal";
import { projectData } from "./ProjectData";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { formatNumber, setDeadline } from "../../../utils/Utils";
import { useOvertimeManagementListQuery } from "./overtimeManegementApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "../../../components/Component";

export const OvertimeManagement = () => {
  const title = "Overtime Management"

  const [sm, updateSm] = useState(false);
  const [modal, setModal] = useState({
    edit: false,
    add: false,
  });
  const [data, setData] = useState(projectData);
  const [filterSearch, setFilterSearch] = useState('');
  const [formData, setFormData] = useState({
    name: "",
    max: "",
    rate: "",
    fixRate: "",
    weekdayFirstHours: 0,
    weekdaySecondHours: 0,
    weekendFirstHours: 0,
    weekendSecondHours: 0,
    weekendThirdHours: 0,
    holidayFirstHours: 0,
    holidaySecondHours: 0,
    holidayThirdHours: 0,
  });

  const { data: overtimes, isFetching, refetch } = useOvertimeManagementListQuery({
    search: filterSearch
  });

  const filterSeachChanges = useMemo(() => {
    return debounce((e) => setFilterSearch(e.target.value), 300);
  }, []);

  useEffect(() => {
    return () => {
      filterSeachChanges.cancel();
    };
  });

  // function to reset the form
  const resetForm = () => {
    setFormData({
      title: "",
      subtitle: "",
      description: "",
      lead: "",
      tasks: 0,
      totalTask: 0,
      team: [],
      date: new Date(),
    });
  };

  const closeModal = () => {
    setModal({ add: false })
    resetForm();
  };

  // submit function to add a new item
  const onFormSubmit = (sData) => {
    const { title, subtitle, description, tasks, totalTask } = sData;
    let submittedData = {
      id: data.length + 1,
      avatarClass: "pink",
      title: title,
      subtitle: subtitle,
      desc: description,
      lead: formData.lead,
      team: formData.team,
      tasks: tasks,
      totalTask: totalTask,
      deadline: new Date(`${formData.date}`), // Format ** mm/dd/yyyy
    };
    setData((data) => [submittedData, ...data]);
    resetForm();
    setModal({ add: false });
  };

  // function to change the complete property of an item
  const selectorCompleteProject = () => {
    let newData;
    newData = data.map((item) => {
      if (item.checked === true) item.deadline = setDeadline(0);
      return item;
    });
    setData([...newData]);
  };

  // function to delete the seletected item
  const selectorDeleteProject = () => {
    let newData;
    newData = data.filter((item) => item.checked !== true);
    setData([...newData]);
  };

  return (
    <React.Fragment>
      <Head title={title} />
      <Content>
        <BlockHead size="sm">
          <BlockBetween>
            <BlockHeadContent>
              <BlockTitle page>{title}</BlockTitle>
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
                          placeholder={'Search Overtime Name'}
                          onChange={filterSeachChanges}
                        />
                      </div>
                    </li>
                    <li className="btn-toolbar-sep"></li>
                    <li className="nk-block-tools-opt" onClick={() => setModal({ add: true })}>
                      <Button color="primary">
                        <span>Add</span>
                      </Button>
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
                  <span className="sub-text">Overtime Name</span>
                </DataTableRow>
                <DataTableRow size="xxl">
                  <span className="sub-text">Maximum Overtime (Per Month)</span>
                </DataTableRow>
                <DataTableRow size="lg">
                  <span className="sub-text">Overtime Rate (Per Hour)</span>
                </DataTableRow>
                <DataTableRow className="nk-tb-col-tools text-end">
                  <UncontrolledDropdown>
                    <DropdownToggle tag="a" className="btn btn-xs btn-trigger btn-icon dropdown-toggle me-n1">
                      <Icon name="more-h"></Icon>
                    </DropdownToggle>
                    <DropdownMenu end>
                      <ul className="link-list-opt no-bdr">
                        <li onClick={() => selectorCompleteProject()}>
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
                        <li onClick={() => selectorDeleteProject()}>
                          <DropdownItem
                            tag="a"
                            href="#remove"
                            onClick={(ev) => {
                              ev.preventDefault();
                            }}
                          >
                            <Icon name="trash"></Icon>
                            <span>Remove Projects</span>
                          </DropdownItem>
                        </li>
                      </ul>
                    </DropdownMenu>
                  </UncontrolledDropdown>
                </DataTableRow>
              </DataTableHead>
              {!isFetching && overtimes?.map((item) => (
                <>
                  <DataTableItem key={item.overtime_id}>
                    <DataTableRow size="lg">
                      <span>{item.overtime_name}</span>
                    </DataTableRow>
                    <DataTableRow size="lg">
                      <span>{formatNumber(item.overtime_max)} Hours</span>
                    </DataTableRow>
                    <DataTableRow size="mb">
                      <span>{item.overtime_rate} {item.overtime_rate == 'Fix Rate' ? `(Rp. ${formatNumber(item.overtime_fix_rate)})` : ''}</span>
                    </DataTableRow>
                    <DataTableRow className="nk-tb-col-tools text-end">
                      <ul className="nk-tb-actions gx-1">
                        <li>
                          <UncontrolledDropdown>
                            <DropdownToggle tag="a" className="text-soft dropdown-toggle btn btn-icon btn-trigger">
                              <Icon name="more-h"></Icon>
                            </DropdownToggle>
                            <DropdownMenu end>
                              <ul className="link-list-opt no-bdr">
                                <li onClick={() => { }}>
                                  <DropdownItem
                                    tag="a"
                                    href="#edit"
                                    onClick={(ev) => {
                                      ev.preventDefault();
                                    }}
                                  >
                                    <Icon name="edit"></Icon>
                                    <span>Edit</span>
                                  </DropdownItem>
                                </li>
                              </ul>
                            </DropdownMenu>
                          </UncontrolledDropdown>
                        </li>
                      </ul>
                    </DataTableRow>
                  </DataTableItem>
                </>
              ))}
            </DataTableBody>
          </DataTable>
        </Block>

        <AddModal modal={modal.add} modalType="add" formData={formData} setFormData={setFormData} closeModal={closeModal} onSubmit={onFormSubmit} />
      </Content>
    </React.Fragment>
  );
};

export default OvertimeManagement;
