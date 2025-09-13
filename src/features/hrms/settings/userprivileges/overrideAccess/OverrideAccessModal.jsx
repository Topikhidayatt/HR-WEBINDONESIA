import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "../../../../../components/Component";
import { useLazyPrivilegeSeparateAccessCompanyQuery } from "../privilegeApi";

const OverrideAccessModal = ({ modal, title, closeModal, onSubmit, formData, setFormData, privilegeId, isLoading: isLoadingData }) => {
  const [companies, setCompanies] = useState([]);
  const [branches, setBranches] = useState([]);
  const [groups, setGroups] = useState([]);

  const [getCompanyApi, { isFetching: isFetchingCompany }] = useLazyPrivilegeSeparateAccessCompanyQuery();


  const fetchDataCompany = async () => {
    const { data: companiesData } = await getCompanyApi({ id: privilegeId ?? null, filters: { company: formData.company?.value } });
    setCompanies(companiesData);

    if (formData.company) {
      const companySelected = companiesData.find(c => c.company_id == formData.company.value);

      if (companySelected) {
        handleCompanyChange({ label: companySelected.company_name, value: companySelected.company_id, extras: companySelected.groups })
        if (formData.group) {
          const groupSelected = companySelected.groups.filter(g => formData.group.map(v => v.value).includes(g.company_group_id));

          if (groupSelected.length > 0) {
            handleGroupChange(groupSelected.map((gr) => ({ label: gr.company_group_name, value: gr.company_group_id, extras: gr.branches })))

            const branchSelected = groupSelected.map(v => v.branches).flat().filter(b => formData.branch.map(v => v.value).includes(b.branch_id));

            if (branchSelected.length > 0) {
              handleBranchChange(branchSelected.map((br) => ({ label: br.branch_name, value: br.branch_id })));
            }
          }
        }
      }
    }

  }

  const handleCompanyChange = (val) => {
    setValue('company', val);
    setValue('group', []);
    setValue('branch', []);
    setFormData(prev => ({ ...prev, company: val, group: [], branch: [] }))
    setGroups(val.extras);
    setBranches([]);
  }

  const handleGroupChange = (val) => {
    setValue('group', val);

    const branchFiltered = val.map(v => v.extras).flat();
    const uniqueBranches = [...new Map(branchFiltered.map(item => [item.branch_id, item])).values()];
    setBranches(uniqueBranches);

    const branchSelected = uniqueBranches.filter(b => (getValues('branch') || []).map(v => v.value).includes(b.branch_id)).map((br) => ({ value: br.branch_id, label: br.branch_name }));
    setValue('branch', branchSelected);
    setFormData(prev => ({ ...prev, group: val, branch: branchSelected }))
  }

  const handleBranchChange = (val) => {
    setValue('branch', val);
    setFormData(prev => ({ ...prev, branch: val }));
  }

  useEffect(() => {
    if (modal) {
      fetchDataCompany();
    } else {
      setGroups([]);
      setBranches([]);
    }
  }, [modal]);

  useEffect(() => {
    reset(formData)
  }, [formData]);

  const { reset, register, handleSubmit, setValue, getValues, formState: { errors } } = useForm();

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
          <h5 className="title">Override Access {title}</h5>
          <div className="mt-4">
            {isFetchingCompany ? <div className="text-center">
              <Spinner color="dark" size='lg' />
            </div> : (
              <Form className="row gy-3 gx-1" onSubmit={handleSubmit(onSubmit)}>
                <Col md="12">
                  <div className="form-group">
                    <label className="form-label">Company<sup className="text-danger">*</sup></label>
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

                <Col md="12">
                  <div className="form-group">
                    <label className="form-label">Group</label>
                    <RSelect
                      placeholder="Select Group"
                      isMulti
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
                      isMulti
                      isDisabled={branches.length == 0}
                      options={branches.map((branch) => ({ label: branch.branch_name, value: branch.branch_id }))}
                      {...register('branch')}
                      value={getValues('branch')}
                      onChange={(val) => handleBranchChange(val)}
                    />
                  </div>
                </Col>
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
            )}
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};
export default OverrideAccessModal;
