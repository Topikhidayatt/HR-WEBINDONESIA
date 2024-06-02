import React, { useEffect, useState } from "react";

import _ from 'lodash';
import Swal from "sweetalert2";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../../layout/head/Head";
import ModalMaritalStatus from "./ModalMaritalStatus";
import { formatNumber } from "../../../../utils/Utils";
import Content from "../../../../layout/content/Content";
import { useMaritalStatusCreateMutation, useMaritalStatusDeleteMutation, useMaritalStatusEditMutation, useMaritalStatusListQuery } from "./maritalStatusApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "../../../../components/Component";

const MaritalStatusList = () => {
	const title = 'Marital Status';

	const [sm, updateSm] = useState(false);
	const [selectedMaritalStatus, setSelectedMaritalStatus] = useState(null);
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [modal, setModal] = useState(false);
	const [alert, setAlert] = useState({ type: '', message: '', open: false });

	const [deleteMaritalStatus] = useMaritalStatusDeleteMutation();
	const [createMaritalStatus] = useMaritalStatusCreateMutation();
	const [editMaritalStatus] = useMaritalStatusEditMutation();
	const { data: employees, isFetching, refetch } = useMaritalStatusListQuery();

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

	const handleDeleteMaritalStatus = async (statusId) => {
		Swal.fire({
			title: `Delete Marital Status?`,
			text: "Are you sure want to delete this Marital Status?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Delete`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData(true);
					await deleteMaritalStatus(statusId).unwrap();

					setAlert({
						open: true,
						message: `Marital Status has been Deleted`,
						type: 'success',
					});
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message,
						type: 'danger',
					})
				} finally {
					await refetch();
					setIsLoadingData(false);
				}
			}
		});
	}

	const handleMaritalStatusSubmit = async (formData) => {
		try {
			setIsLoadingData(true);
			if (formData.statusId != null) {
				await editMaritalStatus({
					id: formData.statusId,
					body: {
						name: formData.name,
						ptkp: formData.ptkp
					}
				}).unwrap();
			} else {
				await createMaritalStatus({
					name: formData.name,
					ptkp: formData.ptkp
				}).unwrap();
			}

			setAlert({
				open: true,
				message: `Marital Status has been ${formData.statusId != null ? 'Updated' : 'Created'}`,
				type: 'success',
			});
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			})
		} finally {
			await refetch();
			setModal(false);
			setSelectedMaritalStatus(null);
			setIsLoadingData(false);
		}
	}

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
											<Button color="primary" onClick={() => setModal(true)}>
												{isLoadingData ? <Spinner color="light" size={"sm"} /> : "Add"}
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
						<DataTableBody compact>
							<DataTableHead>
								<DataTableRow>
									<span className="sub-text">Name</span>
								</DataTableRow>
								<DataTableRow>
									<span className="sub-text">PTKP</span>
								</DataTableRow>
								<DataTableRow>
									<span className="sub-text">Total Employee</span>
								</DataTableRow>
								<DataTableRow className="text-end">
									<span className="sub-text">Action</span>
								</DataTableRow>
							</DataTableHead>
							{!isFetching && employees?.map((item) => {
								return (
									<DataTableItem key={item.status_id}>
										<DataTableRow>
											<span className="tb-lead fw-bold">{item.status_name}</span>
										</DataTableRow>
										<DataTableRow>
											<span className="tb-lead">Rp. {formatNumber(item.status_ptkp)}</span>
										</DataTableRow>
										<DataTableRow>
											<span className="tb-lead">{formatNumber(item.total_employees)}</span>
										</DataTableRow>
										<DataTableRow className="nk-tb-col-tools">
											<ul className="nk-tb-actions gx-1">
												<li>
													<UncontrolledDropdown>
														<DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
															<Icon name="more-h"></Icon>
														</DropdownToggle>
														<DropdownMenu end>
															<ul className="link-list-opt no-bdr">
																<li onClick={() => { }}>
																	<DropdownItem
																		tag="a"
																		href="#approve"
																		onClick={(ev) => {
																			ev.preventDefault();
																			setSelectedMaritalStatus({
																				name: item.status_name,
																				ptkp: item.status_ptkp,
																				statusId: item.status_id
																			});
																			setModal(true);
																		}}
																	>
																		<Icon name="pen2"></Icon>
																		<span>Edit</span>
																	</DropdownItem>
																</li>
																{item.total_employees == 0 && (
																	<li>
																		<DropdownItem
																			tag="a"
																			href="#approve"
																			onClick={(ev) => {
																				ev.preventDefault();
																				handleDeleteMaritalStatus(item.status_id);
																			}}
																		>
																			<Icon name="trash"></Icon>
																			<span>Delete</span>
																		</DropdownItem>
																	</li>
																)}
															</ul>
														</DropdownMenu>
													</UncontrolledDropdown>
												</li>
											</ul>
										</DataTableRow>
									</DataTableItem>
								);
							})}
						</DataTableBody>
						<div className="card-inner py-2">
							<div className="text-center">
								{isFetching && <Spinner />}
								{employees?.length == 0 && <span className="text-silent">No user found</span>}
							</div>
						</div>
					</DataTable>
				</Block>

				<ModalMaritalStatus
					modal={modal}
					closeModal={() => setModal(false)}
					onSubmit={handleMaritalStatusSubmit}
					isLoading={isLoadingData}
					defaultValue={selectedMaritalStatus}
				/>

			</Content>
		</React.Fragment>
	);
};
export default MaritalStatusList;
