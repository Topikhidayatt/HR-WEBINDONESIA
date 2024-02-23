import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "../../../../components/Component";
import { useLazyCompanyMiscAdminQuery, useLazyPrivilegeQuery } from "../../../../utils/miscHrmsApi";

const EditModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading: isLoadingData }) => {
  const [privileges, setPrivileges] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [branches, setBranches] = useState([]);
  const [groups, setGroups] = useState([]);

  const [getPrivilegeApi] = useLazyPrivilegeQuery();
  const [getCompanyApi] = useLazyCompanyMiscAdminQuery();

  const fetchDataEmployee = async () => {
    const { data: privileges } = await getPrivilegeApi({ type: formData.type });
    setPrivileges(privileges);
  }

  const fetchDataCompany = async () => {
    const { data: company } = await getCompanyApi();
    setCompanies(company);
  }

  const handleCompanyChange = (val) => {
    setValue('company', val);
    setValue('group', '');
    setValue('branch', '');
    setGroups(val.extras);
    setFormData({ ...formData, company: val })
  }

  const handleGroupChange = (val) => {
    setValue('group', val);
    setValue('branch', '');
    setBranches(val.extras);
    setFormData({ ...formData, group: val })
  }

  const handleBranchChange = (val) => {
    setValue('branch', val);
    setFormData({ ...formData, branch: val });
  }

  useEffect(() => {
    if (formData.company != '' && !isNaN(parseInt(formData.company))) {
      const filteredCompany = companies.find((company) => company.company_id == formData.company);
      if (filteredCompany) {
        const companyValue = { label: filteredCompany.company_name, value: filteredCompany.company_id, extras: filteredCompany.groups };

        handleCompanyChange(companyValue);

        if (formData.group != '' && !isNaN(parseInt(formData.group))) {
          const filteredGroup = companyValue.extras.find((group) => group.company_group_id == formData.group);
          const groupValue = { label: filteredGroup.company_group_name, value: filteredGroup.company_group_id, extras: filteredGroup.branches };

          handleGroupChange(groupValue);


          if (formData.branch != '' && !isNaN(parseInt(formData.branch))) {
            const filteredBranch = groupValue.extras.find((branch) => branch.branch_id == formData.branch);
            const branchValue = { label: filteredBranch.branch_name, value: filteredBranch.branch_id };

            handleBranchChange(branchValue);
          }
        }
      }
    }

    if (formData.privilege != '' && !isNaN(parseInt(formData.privilege))) {
      const filteredPrivilege = privileges.find((privilege) => privilege.privilege_id == formData.privilege);
      if (filteredPrivilege) {
        const privilegeValue = { label: filteredPrivilege.privilege_name, value: filteredPrivilege.privilege_id };
        setValue('privilege', privilegeValue);
        setFormData({ ...formData, privilege: privilegeValue })
      }
    }
  }, [companies, groups, branches, privileges, formData]);

  useEffect(() => {
    if (modal) {
      fetchDataEmployee();

      if (formData.type != 'admin') {
        fetchDataCompany();
      }
    } else {
      setGroups([]);
      setBranches([]);
      reset();
    }
  }, [modal]);


  useEffect(() => {
    reset(formData)
  }, [formData]);


  const { reset, register, handleSubmit, setValue, formState: { errors } } = useForm();

  return (
    <Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="md">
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
          <h5 className="title">Add User</h5>
          <div className="mt-4">
            <Form className="row gy-3 gx-1" onSubmit={handleSubmit(onSubmit)}>
              <Col size="12">
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    {...register('name', { required: "Name field is required" })}
                    value={formData.name}
                    placeholder="User Name"
                    className="form-control"
                    onChange={(e) => {
                      setValue('name', e.target.value);
                      setFormData({ ...formData, name: e.target.value })
                    }}
                  />
                  {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                </div>
              </Col>
              <Col size="6">
                <div className="form-group">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    {...register('username', { required: "Username field is required" })}
                    value={formData.username}
                    placeholder="username"
                    className="form-control"
                    onChange={(e) => {
                      setValue('username', e.target.value);
                      setFormData({ ...formData, username: e.target.value })
                    }}
                  />
                  {errors.username && <span className="text-danger fs-11px fw-italic">{errors.username.message}</span>}
                </div>
              </Col>
              <Col size="6">
                <div className="form-group">
                  <label className="form-label">Password <sup className="text-danger fs-11px fw-italic">* fill if you want to change</sup> </label>
                  <input
                    type="password"
                    value={formData.password}
                    placeholder="password"
                    className="form-control"
                    onChange={(e) => {
                      setValue('password', e.target.value);
                      setFormData({ ...formData, password: e.target.value })
                    }}
                  />
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">User Role</label>
                  <RSelect
                    placeholder="Select Role"
                    options={[
                      { label: "Manager", value: "manager" },
                      { label: "Supervisor", value: "supervisor" },
                      { label: "Operator", value: "operator" },
                    ]}
                    {...register('role', { required: "Role field is required" })}
                    value={formData.role}
                    onChange={(value) => {
                      setValue('role', value);
                      setFormData({ ...formData, role: value });
                    }}
                  />
                  {errors.role && <span className="text-danger fs-11px fw-italic">{errors.role.message}</span>}
                </div>
              </Col>
              <Col md="6">
                <div className="form-group">
                  <label className="form-label">User Privilege</label>
                  <RSelect
                    placeholder="Select Privileges"
                    options={privileges.map((privilege) => ({ label: privilege.privilege_name, value: privilege.privilege_id }))}
                    {...register('privilege', { required: "Privilege field is required" })}
                    value={formData.privilege}
                    onChange={(value) => {
                      setValue('privilege', value);
                      setFormData({ ...formData, privilege: value });
                    }}
                  />
                  {errors.privilege && <span className="text-danger fs-11px fw-italic">{errors.privilege.message}</span>}
                </div>
              </Col>
              {['branch', 'company'].includes(formData.type) && (
                <Col md="12">
                  <div className="form-group">
                    <label className="form-label">Company</label>
                    <RSelect
                      placeholder="Select Company"
                      options={companies.map((company) => ({ label: company.company_name, value: company.company_id, extras: company.groups }))}
                      {...register('company', { required: "Company field is required" })}
                      value={formData.company}
                      onChange={(val) => handleCompanyChange(val)}
                    />
                    {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                  </div>
                </Col>
              )}
              {formData.type == 'branch' && (
                <>
                  <Col md="12">
                    <div className="form-group">
                      <label className="form-label">Group</label>
                      <RSelect
                        placeholder="Select Group"
                        isDisabled={groups.length == 0}
                        options={groups.map((group) => ({ label: group.company_group_name, value: group.company_group_id, extras: group.branches }))}
                        {...register('group', { required: "Group field is required" })}
                        value={formData.group}
                        onChange={(val) => handleGroupChange(val)}
                      />
                      {errors.group && <span className="text-danger fs-11px fw-italic">{errors.group.message}</span>}
                    </div>
                  </Col>
                  <Col md="12">
                    <div className="form-group">
                      <label className="form-label">Branch</label>
                      <RSelect
                        placeholder="Select Branch"
                        isDisabled={branches.length == 0}
                        options={branches.map((branch) => ({ label: branch.branch_name, value: branch.branch_id }))}
                        {...register('branch', { required: "Branch field is required" })}
                        value={formData.branch}
                        onChange={(val) => handleBranchChange(val)}
                      />
                      {errors.branch && <span className="text-danger fs-11px fw-italic">{errors.branch.message}</span>}
                    </div>
                  </Col>
                </>
              )}
              <Col size="12">
                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                  <li>
                    <Button color="primary" size="md" type="submit">
                      {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Submit"}
                    </Button>
                  </li>
                  <li>
                    <Button
                      onClick={(ev) => {
                        ev.preventDefault();
                        closeModal();
                      }}
                      className="link link-light"
                    >
                      Cancel
                    </Button>
                  </li>
                </ul>
              </Col>
            </Form>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default EditModal;
