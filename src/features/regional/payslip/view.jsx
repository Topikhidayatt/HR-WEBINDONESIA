import React, { useState, useEffect, forwardRef } from "react";
import { useForm } from "react-hook-form";
import Content from "../../../layout/content/Content";
import Head from "../../../layout/head/Head";
import { findUpper } from "../../../utils/Utils";
import { userData, filterRole, filterStatus } from "../../../store/UserData";
import SimpleBar from "simplebar-react";
import {
  DropdownMenu,
  DropdownToggle,
  UncontrolledDropdown,
  DropdownItem,
  Alert
} from "reactstrap";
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
  TooltipComponent,
} from "../../../components/Component";
import { Link, useLocation, useNavigate } from "react-router-dom";
// import AddModal from "./AddModal";
import { bulkActionOptions } from "../../../utils/Utils";
import { useSelector, useDispatch } from "react-redux";
import { selectEmployee, setEmployee } from "../../../store/reducers/employee";
import "./index.css";

const PayslipView = () => {
  const title = 'Payslip';
  const [data, setData] = useState([]);
  const dispatch = useDispatch();
  const employeeData = useSelector(selectEmployee);
  const [month, setMonth] = useState(new Date());
  const location = useLocation();
  const navigate = useNavigate();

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

  // function that loads the want to view detail payslip
  const onViewClick = (e, data) => {
    e.preventDefault();
    navigate('/payroll/payslip/detail', {state:{data}});
  };
  // function that loads the want to view detail benefit
  const onBenefitClick = (e, data) => {
    e.preventDefault();
    navigate('/payroll/payslip/benefit', {state:{data}});
  };

  return (
    <React.Fragment>
      <Head title={title}></Head>
      <Content>
         <BlockHead size="sm">
           <BlockBetween>
             <BlockHeadContent>
               <BlockTitle tag="h3" page>
                 {title} - Febuari 2023
               </BlockTitle>
               <BlockDes className="text-soft">
                 <strong>Total 2039 Employee</strong>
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
                        <div className="form-control-wrap">
                        <div className="form-icon form-icon-right">
                          <Icon name="search"></Icon>
                        </div>
                        <input
                          type="text"
                          className="form-control"
                          id="default-04"
                          placeholder="Search Name or NIP"
                          onChange={(e) => console.log(e.target.value)}
                        />
                        </div>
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
                   </ul>
                 </div>
               </div>
             </BlockHeadContent>
           </BlockBetween>
         </BlockHead>

         <Block>
           <DataTable className="card-stretch table-payslip-summary">
             <DataTableBody compact>
               <DataTableHead>
                 <DataTableRow size="sm">
                    <span className="text-dark fw-bold">Name / Position</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-dark fw-bold">NIP</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">Group</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">Branch</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">Status</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Basic Salary</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Tunjangan Jabatan</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Rapel Lemburan</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">BUL</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold">BUML</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">BPJS Tenaga Kerja</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">BPJS Kesehatan</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">BPJS Pensiun</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Potongan Loan</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Total Deduction</span>
                 </DataTableRow>
                 <DataTableRow size="sm">
                    <span className="text-black fw-bold no-wrap">Take Home Pay</span>
                 </DataTableRow>
               </DataTableHead>
               {/*Head*/}
               {employeeData?.map((item) => {
                     return (
                       <DataTableItem key={item.id}>
                         <DataTableRow className="nk-tb-col-tool">
                            <div className="d-flex justify-between">
                                <Link onClick={(ev) => {onViewClick(ev, item);}}>
                                    <div className="user-card">
                                    <UserAvatar
                                        theme={item.avatarBg}
                                        className="sm"
                                        text={findUpper(item.name)}
                                        image={item.image}
                                    ></UserAvatar>
                                    <div className="user-name">
                                        <span className="tb-lead">{item.name}</span>
                                        <span className="text-muted fw-normal">DRIVER</span>
                                    </div>
                                    </div>
                                </Link>
                                <UncontrolledDropdown>
                                <DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
                                <Icon name="more-h"></Icon>
                                </DropdownToggle>
                                <DropdownMenu end>
                                    <ul className="link-list-opt no-bdr">
                                    <li>
                                    <DropdownItem
                                        tag="a"
                                        href="#edit"
                                        onClick={(ev) => {
                                          onViewClick(ev, item);
                                        }}
                                    >
                                        <span>View Detail</span>
                                    </DropdownItem>
                                    </li>
                                    <li>
                                    <DropdownItem
                                        tag="a"
                                        href="#edit"
                                        onClick={(ev) => {
                                          onBenefitClick(ev, item);
                                        }}
                                    >
                                        <span>View Benefit</span>
                                    </DropdownItem>
                                    </li>
                                    </ul>
                                </DropdownMenu>
                                </UncontrolledDropdown>
                            </div>
                         </DataTableRow>
                         <DataTableRow size="sm">
                            <span className="text-dark">#66773388</span>
                         </DataTableRow>
                         <DataTableRow size="sm">
                            <span className="sub-text">CMOS</span>
                         </DataTableRow>
                         <DataTableRow size="sm">
                            <span className="sub-text no-wrap">CMOS BINTARO</span>
                         </DataTableRow>
                         <DataTableRow size="sm">
                            <span className="sub-text">TK</span>
                         </DataTableRow>
                         <DataTableRow size="sm">
                            <span className="sub-text no-wrap">Rp. 5.000.000</span>
                         </DataTableRow>
                         <DataTableRow size="sm">
                         <span className="sub-text no-wrap">Rp. 0</span>
                         </DataTableRow>
                         <DataTableRow size="sm">
                         <span className="sub-text no-wrap">Rp. 0</span>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                         <span className="sub-text no-wrap">Rp. 0</span>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                         <span className="sub-text no-wrap">Rp. 0</span>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                         <span className="sub-text no-wrap">Rp. 0</span>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                         <span className="sub-text no-wrap">Rp. 0</span>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                         <span className="sub-text no-wrap">Rp. 0</span>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                         <span className="sub-text no-wrap">Rp. 0</span>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                         <span className="sub-text no-wrap">Rp. 0</span>
                         </DataTableRow>                         
                         <DataTableRow size="sm">
                         <span className="sub-text no-wrap">Rp. 5.000.000</span>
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
export default PayslipView;
