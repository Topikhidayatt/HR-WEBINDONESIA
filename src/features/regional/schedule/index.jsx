import React, { useState, useEffect, forwardRef } from "react";
import { useForm } from "react-hook-form";
import Content from "../../../layout/content/Content";
import Head from "../../../layout/head/Head";
import { findUpper } from "../../../utils/Utils";
import { userData, filterRole, filterStatus } from "../../../store/UserData";
import SimpleBar from "simplebar-react";
// import {
//   DropdownMenu,
//   DropdownToggle,
//   UncontrolledDropdown,
//   DropdownItem,
//   Alert
// } from "reactstrap";
import DatePicker from "react-datepicker";
import {
  Block,
  BlockBetween,
  BlockDes,
  BlockHead,
  BlockHeadContent,
  BlockTitle,
  Icon,
  Row,
  Col,
  UserAvatar,
  PaginationComponent,
  DataTable,
  DataTableBody,
  DataTableHead,
  DataTableRow,
  DataTableItem,
  Button,
  RSelect,
  TooltipComponent,
} from "../../../components/Component";
import { Link } from "react-router-dom";
// import AddModal from "./AddModal";
import { bulkActionOptions } from "../../../utils/Utils";
import { useSelector, useDispatch } from "react-redux";
import { selectEmployee, setEmployee } from "../../../store/reducers/employee";
import "./index.css";

const ScheduleList = () => {
  const title = 'Schedule';
  const [data, setData] = useState([]);
  const dispatch = useDispatch();
  const employeeData = useSelector(selectEmployee);
  const [month, setMonth] = useState(new Date());

  const [sm, updateSm] = useState(false);
  const [tablesm, updateTableSm] = useState(false);
  const [onSearch, setonSearch] = useState(true);
  const [onSearchText, setSearchText] = useState("");
  const [modal, setModal] = useState({
    edit: false,
    add: false,
  });
  const [view, setView] = useState({
    edit: false,
    add: false,
    details: false,
  });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    balance: 0,
    phone: "",
    status: "Active",
  });
  const [actionText, setActionText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemPerPage, setItemPerPage] = useState(10);
  const [sort, setSortState] = useState("");

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const ExampleCustomInput = forwardRef(({ value, onClick, onChange }, ref) => (
    <div onClick={onClick} ref={ref}>
      <div className="form-icon form-icon-left">
        <Icon name="calendar"></Icon>
      </div>
      <input className="form-control date-picker" type="text" value={value} onChange={onChange} />
    </div>
  ));

  // Sorting data
  const sortFunc = (params) => {
    let defaultData = data;
    if (params === "asc") {
      let sortedData = defaultData.sort((a, b) => a.name.localeCompare(b.name));
      // setData([...sortedData]);
    } else if (params === "dsc") {
      let sortedData = defaultData.sort((a, b) => b.name.localeCompare(a.name));
      // setData([...sortedData]);
    }
  };

  // unselects the data on mount
  useEffect(() => {
    dispatch(setEmployee(userData));
    
    // let newData;
    // newData = userData.map((item) => {
    //   item.checked = false;
    //   return item;
    // });
    // setData([...newData]);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Changing state value when searching name
  useEffect(() => {
    if (onSearchText !== "") {
      const filteredObject = userData.filter((item) => {
        return (
          item.name.toLowerCase().includes(onSearchText.toLowerCase()) ||
          item.email.toLowerCase().includes(onSearchText.toLowerCase())
        );
      });
      // setData([...filteredObject]);
    } else {
      // setData([...userData]);
    }
  }, [onSearchText]);

  // onChange function for searching name
  const onFilterChange = (e) => {
    setSearchText(e.target.value);
  };

  // function to change the selected property of an item
  const onSelectChange = (e, id) => {
    let newData = data;
    let index = newData.findIndex((item) => item.id === id);
    newData[index].checked = e.currentTarget.checked;
    // setData([...newData]);
  };

  // function to set the action to be taken in table header
  const onActionText = (e) => {
    setActionText(e.value);
  };

  // function to reset the form
  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      balance:0,
      phone: "",
      status: "Active",
    });
  };

  const closeModal = () => {
    setModal({ add: false })
    resetForm();
  };

  // submit function to add a new item
  const onFormSubmit = (submitData) => {
    const { name, email, balance, phone } = submitData;
    let submittedData = {
      id: data.length + 1,
      avatarBg: "purple",
      name: name,
      role: "Customer",
      email: email,
      balance: balance,
      phone: phone,
      emailStatus: "success",
      kycStatus: "alert",
      lastLogin: "10 Feb 2020",
      status: formData.status,
      country: "Bangladesh",
    };
    // setData([submittedData, ...data]);
    resetForm();
    setModal({ edit: false }, { add: false });
  };


  // function that loads the want to editted data
  const onEditClick = (id) => {
    // data.forEach((item) => {
    //   if (item.id === id) {
    //     setEditFormData({
    //       name: item.name,
    //       email: item.email,
    //       status: item.status,
    //       phone: item.phone,
    //       balance: item.balance,
    //     });
    //     setModal({ edit: true }, { add: false });
    //     setEditedId(id);
    //   }
    // });
  };

  // function to change to suspend property for an item
  const suspendUser = (id) => {
    let newData = data;
    let index = newData.findIndex((item) => item.id === id);
    newData[index].status = "Suspend";
    // setData([...newData]);
  };

  // function which fires on applying selected action
  const onActionClick = (e) => {
    if (actionText === "suspend") {
      let newData = data.map((item) => {
        if (item.checked === true) item.status = "Suspend";
        return item;
      });
      // setData([...newData]);
    } else if (actionText === "delete") {
      let newData;
      newData = data.filter((item) => item.checked !== true);
      // setData([...newData]);
    }
  };

  // function which selects all the items
  const selectorCheck = (e) => {
    let newData;
    newData = data.map((item) => {
      item.checked = e.currentTarget.checked;
      return item;
    });
    // setData([...newData]);
  };

  // toggle function to view product details
  const toggle = (type) => {
    setView({
      edit: type === "edit" ? true : false,
      add: type === "add" ? true : false,
      details: type === "details" ? true : false,
    });
  };

  // function to toggle the search option
  // const toggle = () => setonSearch(!onSearch);

  // Get current list, pagination
  const indexOfLastItem = currentPage * itemPerPage;
  const indexOfFirstItem = indexOfLastItem - itemPerPage;
  const currentItems = data.slice(indexOfFirstItem, indexOfLastItem);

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
               <BlockDes className="text-soft">
                 <p>Total Open Shift 100 / 2.595 Employee.</p>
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
                    <li className="nk-block-tools-opt">
                    <DatePicker
                      selected={month}
                      onChange={(date) => setMonth(date)}
                      dateFormat="MM/yyyy"
                      showMonthYearPicker
                      showFullMonthYearPicker
                      className="form-control date-picker"
                    />
                     </li>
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
                       <Button color="primary" className="btn-text" onClick={() => {
                          toggle("add");
                        }}>
                         Add Open Shift
                       </Button>
                     </li>
                   </ul>
                 </div>
               </div>
             </BlockHeadContent>
           </BlockBetween>
         </BlockHead>

         <Block>
           <DataTable className="card-stretch table-schedule">
             <DataTableBody compact>
               <DataTableHead>
                 <DataTableRow size="sm">
                 <div className="nk-fmg-search">
                    <Icon name="search"></Icon>
                    <input
                        type="text"
                        className="form-control border-transparent form-focus-none"
                        placeholder="Search Employee"
                        // value={fileManager.search}
                        // onChange={(ev) => fileManagerUpdate.search(ev.target.value)}
                    />
                </div>
                  
                  {/* <Button color="primary" className="btn-text btn-block" onClick={() => setModal({ add: true })}>
                    Add Open Shift
                  </Button> */}
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">01 Senin</span>
                    <span className="sub-text">Jan 2023</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">02 Selasa</span>
                    <span className="sub-text">Jan 2023</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">03 Rabu</span>
                    <span className="sub-text">Jan 2023</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">04 Kamis</span>
                    <span className="sub-text">Jan 2023</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">05 Jum'at</span>
                    <span className="sub-text">Jan 2023</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">06 Sabtu</span>
                    <span className="sub-text">Jan 2023</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">07 Minggu</span>
                    <span className="sub-text">Jan 2023</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">07 Minggu</span>
                    <span className="sub-text">Jan 2023</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">07 Minggu</span>
                    <span className="sub-text">Jan 2023</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">07 Minggu</span>
                    <span className="sub-text">Jan 2023</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">07 Minggu</span>
                    <span className="sub-text">Jan 2023</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">07 Minggu</span>
                    <span className="sub-text">Jan 2023</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">07 Minggu</span>
                    <span className="sub-text">Jan 2023</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">07 Minggu</span>
                    <span className="sub-text">Jan 2023</span>
                 </DataTableRow>
               </DataTableHead>
               {/*Head*/}
               {employeeData?.map((item) => {
                     return (
                       <DataTableItem key={item.id}>
                         <DataTableRow>
                           <Link to={`${import.meta.env.VITE_PUBLIC_URL}/user-details-regular/${item.id}`}>
                             <div className="user-card">
                               <UserAvatar
                                 theme={item.avatarBg}
                                 className="sm"
                                 text={findUpper(item.name)}
                                 image={item.image}
                               ></UserAvatar>
                               <div className="user-name">
                                 <span className="tb-lead">{item.name} <span className="text-muted fw-normal">#66773388</span></span>
                                 <span className="text-muted fw-normal">DRIVER</span>
                               </div>
                             </div>
                           </Link>
                         </DataTableRow>
                         <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>08:00 - 16:00</strong>
                          </div>
                         </DataTableRow>
                         <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>08:00 - 16:00</strong>
                          </div>
                         </DataTableRow>
                         <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>08:00 - 16:00</strong>
                          </div>
                         </DataTableRow>
                         <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>08:00 - 16:00</strong>
                          </div>
                         </DataTableRow>
                         <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>08:00 - 16:00</strong>
                          </div>
                         </DataTableRow>
                         <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>08:00 - 16:00</strong>
                          </div>
                         </DataTableRow>
                         <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>08:00 - 16:00</strong>
                          </div>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>08:00 - 16:00</strong>
                          </div>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>08:00 - 16:00</strong>
                          </div>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>08:00 - 16:00</strong>
                          </div>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>08:00 - 16:00</strong>
                          </div>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>08:00 - 16:00</strong>
                          </div>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>08:00 - 16:00</strong>
                          </div>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                          <div className="alert alert-pro alert-primary">
                            <strong>08:00 - 16:00</strong>
                          </div>
                         </DataTableRow>                         
                       </DataTableItem>
                     );
                   })}
             </DataTableBody>
           </DataTable>
         </Block>
        
         {/* <AddModal modal={modal.add} formData={formData} setFormData={setFormData} closeModal={closeModal} onSubmit={onFormSubmit} filterStatus={filterStatus} /> */}
         <SimpleBar
          className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${
            view.add ? "content-active" : ""
          }`}
        >
          <BlockHead>
            <BlockHeadContent>
              <BlockTitle tag="h5">Add Employee</BlockTitle>
              <BlockDes>
                <p>Select employee to add open shift</p>
              </BlockDes>
            </BlockHeadContent>
          </BlockHead>
          <Block>
            <form onSubmit={() => console.log('add submit')}>
              <Row className="g-3">
                <Col size="12">
                <div className="form-control-wrap mb-2">
                  <div className="form-icon form-icon-right">
                    <Icon name="search"></Icon>
                  </div>
                  <input
                    type="text"
                    className="form-control"
                    id="default-04"
                    placeholder="Search Name or NIP"
                    onChange={(e) => onFilterChange(e)}
                  />
                </div>
                <DataTable className="card-stretch table-employee-open-shift">
                  <DataTableBody compact>
                  <DataTableHead>
                    <DataTableRow className="nk-tb-col-check">
                      <div className="custom-control custom-control-sm custom-checkbox notext">
                        <input
                          type="checkbox"
                          className="custom-control-input"
                          onChange={(e) => selectorCheck(e)}
                          id="uid"
                        />
                        <label className="custom-control-label" htmlFor="uid"></label>
                      </div>
                    </DataTableRow>
                    <DataTableRow size="sm">
                        <span className="text-black fw-bold">Employee</span>
                    </DataTableRow>                 
                  </DataTableHead>
                  {/*Head*/}
                  {employeeData?.map((item) => {
                        return (
                          <DataTableItem key={item.id}>
                            <DataTableRow className="nk-tb-col-check">
                              <div className="custom-control custom-control-sm custom-checkbox notext">
                                <input
                                  type="checkbox"
                                  className="custom-control-input"
                                  defaultChecked={item.checked}
                                  id={item.id + "uid1"}
                                  key={Math.random()}
                                  onChange={(e) => onSelectChange(e, item.id)}
                                />
                                <label className="custom-control-label" htmlFor={item.id + "uid1"}></label>
                              </div>
                            </DataTableRow>
                            <DataTableRow>
                                <div className="user-card">
                                  <UserAvatar
                                    theme={item.avatarBg}
                                    className="sm"
                                    text={findUpper(item.name)}
                                    image={item.image}
                                  ></UserAvatar>
                                  <div className="user-name">
                                    <span className="tb-lead">{item.name} <span className="text-muted fw-normal">#66773388</span></span>
                                    <span className="text-muted fw-normal">DRIVER</span>
                                  </div>
                                </div>
                            </DataTableRow>
                            </DataTableItem>
                        );
                  })}
                  </DataTableBody>
                </DataTable>
                </Col>
                                
                <Col size="12">
                  <Button color="primary" type="submit">
                    <Icon className="plus"></Icon>
                    <span>Add Employee</span>
                  </Button>
                </Col>
              </Row>
            </form>
          </Block>
        </SimpleBar>

        {view.add && <div className="toggle-overlay" onClick={toggle}></div>}
      </Content>
    </React.Fragment>
  );
};
export default ScheduleList;
