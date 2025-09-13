import { useEffect, useState } from 'react'

import SimpleBar from "simplebar-react";
import { Button, Card, CardBody, UncontrolledAlert } from 'reactstrap';

import { Block, BlockDes, BlockHead, BlockHeadContent, Icon, BlockTitle, UserAvatar } from '@components/Component';
import { findUpper } from '@utils/utils';
import { useLazyPrivilegeSeparateAccessIndexQuery, usePrivilegeCreateMutation, usePrivilegeSeparateAccessCreateMutation, usePrivilegeSeparateAccessDeleteMutation, usePrivilegeSeparateAccessUpdateMutation, usePrivilegeUpdateMutation } from './../privilegeApi';
import 'react-loading-skeleton/dist/skeleton.css'
import Skeleton from "react-loading-skeleton";
import OverrideAccessModal from './OverrideAccessModal';
import Swal from "sweetalert2";


const SeparateAccess = ({ separate, privilegeId, onSubmit, isLoading }) => {
    const [overrideAccesses, setOverrideAccesses] = useState([]);
    const [alert, setAlert] = useState({
        type: '',
        message: '',
        open: false,
    });
    const [formData, setFormData] = useState({
        id: null,
        modal: false,
        company: null,
        group: null,
        branch: null,
    });

    const [getSeparateAccessApi, { isFetching }] = useLazyPrivilegeSeparateAccessIndexQuery();
    const [createSeparateAccessApi] = usePrivilegeSeparateAccessCreateMutation();
    const [updateSeparateAccessApi] = usePrivilegeSeparateAccessUpdateMutation();
    const [deleteSeparateAccessApi] = usePrivilegeSeparateAccessDeleteMutation();

    const fetchDataOverrideAccess = async () => {
        if (privilegeId && separate?.code) {
            const { data } = await getSeparateAccessApi({
                id: privilegeId,
                code: separate.code
            });
            setOverrideAccesses(data ?? []);
        }
    }

    useEffect(() => {
        if (separate.modal) {
            fetchDataOverrideAccess();
        }
    }, [separate.modal]);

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

    const handleSubmit = async (datas) => {
        try {
            // Extract data
            const { company, group, branch } = datas;

            const body = {
                moduleCode: separate.code,
                privilegeId: privilegeId,
                companyId: company.value,
                groupIds: group.map((gr) => gr.value),
                branchIds: branch?.map((br) => br.value) ?? [],
            }

            let data;

            if (formData.id) {
                data = await updateSeparateAccessApi({ id: formData.id, body }).unwrap();
            } else {
                data = await createSeparateAccessApi(body).unwrap();
            }

            setAlert({
                open: true,
                message: `Override Access has been ${formData.id ? 'updated' : 'created'}`,
                type: 'success',
            })
        } catch (error) {
            setAlert({
                open: true,
                message: error?.data?.message || error.message,
                type: 'danger',
            });
        } finally {
            closeModal();
            await fetchDataOverrideAccess();
        }
    }

    const closeModal = async () => {
        setFormData({
            id: null,
            modal: false,
            company: null,
            group: null,
            branch: null,
        })
    }

    const handleDelete = async (id) => {
        Swal.fire({
            title: `Delete This Access`,
            text: "Are you sure want to delete this access?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, delete`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                // TODO: Scroll to top className simplebar
                document.querySelector('.simplebar-content-wrapper .simplebar-content').scrollTo(0, 0);

                try {
                    await deleteSeparateAccessApi(id).unwrap();

                    setAlert({
                        open: true,
                        message: `Access has been deleted`,
                        type: 'success',
                    });
                } catch (err) {
                    setAlert({
                        open: true,
                        message: err.message,
                        type: 'danger',
                    })
                } finally {
                    await fetchDataOverrideAccess();
                }
            }
        });
    }

    return (
        <>
            <SimpleBar className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${separate.modal ? "content-active" : ""}`}>
                <BlockHead>
                    <BlockHeadContent>
                        <BlockTitle tag="h5">{separate?.title ?? ''} Access</BlockTitle>
                        <BlockDes>
                            <p>Overrides global access settings for {separate?.title ?? ''}.</p>
                        </BlockDes>
                        <div className="mt-3">
                            <Button
                                color="primary"
                                outline
                                className="w-100 d-flex align-items-center justify-content-center"
                                onClick={() => setFormData({
                                    id: null,
                                    modal: true,
                                    company: null,
                                    group: null,
                                    branch: null,
                                })}>
                                <i className="fas fa-plus me-2"></i> Add New
                            </Button>
                        </div>
                    </BlockHeadContent>
                </BlockHead>
                <Block className="simplebar-body-data">
                    {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                        <Icon name="check-circle" />
                        {alert.message}
                    </UncontrolledAlert>}
                    {/* Tombol Add di bawah card */}
                    {isFetching ? (
                        <Skeleton count={5} className="mb-2 rounded" height={200} />
                    ) : overrideAccesses.map((item, idx) => (
                        <Card className="card-bordered mb-2" key={idx}>
                            <CardBody className="card-inner">
                                <div className='d-flex flex-row align-items-center'>
                                    <UserAvatar
                                        className="sq"
                                        theme="transparent"
                                        text={findUpper(item.company_name)}
                                        image={item.company_image}
                                    />
                                    <div className="project-info ms-2">
                                        <h6 className="title">
                                            {item.company_name}
                                            <span></span>
                                        </h6>
                                    </div>
                                </div>
                                {item.groups.length > 0 && (
                                    <>
                                        <div className="divider" style={{ margin: '20px 0px' }}></div>
                                        <div>
                                            <h6 class=" fs-14px  fw-bold mb-2">Groups</h6>
                                            <div class="row g-1 mb-3">
                                                {item.groups.map((group, gidx) => (
                                                    <div class="col-auto" key={gidx}>
                                                        <span class="badge bg-primary badge-sm text-white fw-normal rounded">{group.company_group_name}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            {item.branches.length > 0 && (
                                                <>
                                                    <h6 class=" fs-14px  fw-bolder mb-2">Branch</h6>
                                                    <div class="row g-2">
                                                        {item.branches.map((branch, bidx) => (
                                                            <div class="col-auto" key={bidx}>
                                                                <span class="badge bg-secondary badge-sm text-white fw-normal rounded">{branch.branch_name}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                        <div className="divider" style={{ margin: '20px 0px' }}></div>
                                        <div className="row g-2">
                                            <div className="col-6">
                                                <Button onClick={() => {
                                                    setFormData({
                                                        id: item.privilege_override_id,
                                                        modal: true,
                                                        company: {
                                                            value: item.company_id,
                                                            label: item.company_name,
                                                        },
                                                        group: item.groups.map((gr) => ({
                                                            value: gr.company_group_id,
                                                            label: gr.company_group_name,
                                                            extras: gr.branches ?? [],
                                                        })),
                                                        branch: item.branches.map((br) => ({
                                                            value: br.branch_id,
                                                            label: br.branch_name,
                                                        })),
                                                    })
                                                }} color="primary" className="w-100 d-flex align-items-center justify-content-center">
                                                    <i className="fas fa-edit me-2"></i>
                                                    Edit
                                                </Button>
                                            </div>
                                            <div className="col-6">
                                                <Button onClick={() => handleDelete(item.privilege_override_id)} color="danger" className="w-100 d-flex align-items-center justify-content-center">
                                                    <i className="fas fa-trash-alt me-2"></i>
                                                    Delete
                                                </Button>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </CardBody>
                        </Card>
                    ))}
                </Block>
            </SimpleBar>
            <OverrideAccessModal
                privilegeId={privilegeId}
                modal={formData.modal}
                formData={formData}
                title={separate?.title ?? ''}
                setFormData={setFormData}
                closeModal={closeModal}
                onSubmit={handleSubmit}
            />
        </>
    )
}

export default SeparateAccess;