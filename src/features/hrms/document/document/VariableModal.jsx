import React, { useState } from "react";

import _ from 'lodash';

import { Modal, ModalBody } from "reactstrap";

import { DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "../../../../components/Component";

const VariableModal = ({ modal, closeModal }) => {
  const [variables] = useState([
    { label: "Document Number", value: "document_number" },
    { label: "Employee Name", value: "employee_name" },
    { label: "Employee NIP", value: "employee_nip" },
    { label: "Position Name", value: "position_name" },
    { label: "Company Name", value: "company_name" },
    { label: "Group Name", value: "group_name" },
    { label: "Branch Name", value: "branch_name" },
    { label: "Subbranch Name", value: "subbranch_name" },
    { label: "Employee Gender", value: "employee_gender" },
    { label: "Birth Place", value: "employee_birth_place" },
    { label: "Birth Date", value: "employee_birth_date" },
    { label: "Employee KTP", value: "employee_ktp" },
    { label: "Employee Address", value: "employee_address" },
    { label: "Province Name", value: "province_name" },
    { label: "City Name", value: "city_name" },
    { label: "Join Date", value: "employee_join" },
    { label: "Start Date", value: "employee_start_date" },
    { label: "End Contract", value: "employee_end_contract" },
    { label: "Work Location", value: "work_location" },
    { label: "Basic Salary", value: "basic_salary" }
  ]);

  return (
    <Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="lg">
      <ModalBody>
        <a
          href="#cancel"
          onClick={(ev) => {
            ev.preventDefault();
            closeModal();
          }}
          className="close"
        >
          <Icon name="cross-sm"></Icon>
        </a>
        <div className="p-2">
          <h5 className="subject">Document Variable</h5>
          <div className="mt-4">
            <DataTable className="">
              <DataTableBody compact>
                <DataTableHead className="nk-tb-item nk-tb-head">
                  <DataTableRow>
                    <span className="sub-text">Allowance Name</span>
                  </DataTableRow>
                  <DataTableRow size="md">
                    <span className="sub-text ">Shortcode</span>
                  </DataTableRow>
                </DataTableHead>
                {variables.map((item) => (
                  <DataTableItem key={item.value}>
                    <DataTableRow>
                      <span className='tb-lead'>{item.label}</span>
                    </DataTableRow>
                    <DataTableRow>
                      <span className='tb-lead'>{'[' + item.value + ']'}</span>
                    </DataTableRow>
                  </DataTableItem>
                ))}
              </DataTableBody>
            </DataTable>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default VariableModal;
