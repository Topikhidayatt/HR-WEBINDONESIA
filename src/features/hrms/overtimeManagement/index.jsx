import React, { useEffect, useMemo, useState } from "react";

import { debounce } from 'lodash';
import { DropdownItem, DropdownMenu, DropdownToggle, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import OvertimeManagementModal from "./OvertimeManagementModal";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { formatNumber } from "../../../utils/utils";
import { useOvertimeManagementCreateMutation, useOvertimeManagementEditMutation, useOvertimeManagementListQuery } from "./overtimeManagementApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "../../../components/Component";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

export const OvertimeManagement = () => {
	const title = "Overtime Management"
	const { canAccess } = useAccess();

	const [sm, updateSm] = useState(false);
	const [modal, setModal] = useState(false);
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [filterSearch, setFilterSearch] = useState('');
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [formData, setFormData] = useState({
		name: null,
		max: null,
		rate: null,
		fixRate: null,
		weekdayFirstHours: null,
		weekdaySecondHours: null,
		weekendFirstHours: null,
		weekendSecondHours: null,
		weekendThirdHours: null,
		holidayFirstHours: null,
		holidaySecondHours: null,
		holidayThirdHours: null,
	});

	const [editOvertimeManagementApi] = useOvertimeManagementEditMutation();
	const [createOvertimeManagementApi] = useOvertimeManagementCreateMutation();
	const { data: overtimes, isFetching, refetch } = useOvertimeManagementListQuery({
		search: filterSearch
	});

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
			name: null,
			max: null,
			rate: null,
			fixRate: null,
			weekdayFirstHours: null,
			weekdaySecondHours: null,
			weekendFirstHours: null,
			weekendSecondHours: null,
			weekendThirdHours: null,
			holidayFirstHours: null,
			holidaySecondHours: null,
			holidayThirdHours: null,
		});
	};

	const closeModal = () => {
		setModal(false)
		resetForm();
	};

	const onFormSubmit = async (submitData) => {
		try {
			setIsLoadingData(true);
			const {
				name,
				max,
				rate,
				fixRate,
				weekdayFirstHours,
				weekdaySecondHours,
				weekendFirstHours,
				weekendSecondHours,
				weekendThirdHours,
				holidayFirstHours,
				holidaySecondHours,
				holidayThirdHours,
			} = submitData;

			const body = {
				overtime_name: name,
				overtime_max: max,
				overtime_rate_type: rate.value,
				overtime_fix_rate: rate.value == 1 ? fixRate : null,
				overtime_weekday_first_hours: weekdayFirstHours,
				overtime_weekday_second_hours: weekdaySecondHours,
				overtime_weekend_first_hours: weekendFirstHours,
				overtime_weekend_second_hours: weekendSecondHours,
				overtime_weekend_third_hours: weekendThirdHours,
				overtime_holiday_first_hours: holidayFirstHours,
				overtime_holiday_second_hours: holidaySecondHours,
				overtime_holiday_third_hours: holidayThirdHours,
			};

			const apiCall = submitData?.overtime_id != undefined
				? editOvertimeManagementApi({ id: submitData.overtime_id, body })
				: createOvertimeManagementApi(body).unwrap();

			await apiCall;

			setAlert({
				open: true,
				message: submitData?.overtime_id != undefined
					? 'Overtime Management Has Been Updated'
					: 'Overtime Management Has Been Created',
				type: 'success',
			});
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			});
		} finally {
			setIsLoadingData(false);
			closeModal();
			await refetch();
		}
	};


	return canAccess('overtime_management_view') ? (
		<>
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
										{canAccess('overtime_management_add') && (
											<li className="nk-block-tools-opt" onClick={() => setModal({ add: true })}>
												<Button color="primary">
													<span>Add</span>
												</Button>
											</li>
										)}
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
								{canAccess('overtime_management_edit') && (
									<DataTableRow size="md" className="text-end">
										<span className="sub-text">Action</span>
									</DataTableRow>
								)}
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
											<span>{item.overtime_rate_type_text} {item.overtime_rate_type_text == 'Fix Rate' ? `(Rp. ${formatNumber(item.overtime_fix_rate)})` : ''}</span>
										</DataTableRow>
										{canAccess('overtime_management_edit') && (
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
																				setFormData({
																					overtime_id: item.overtime_id,
																					name: item.overtime_name,
																					max: item.overtime_max,
																					rate: { label: item.overtime_rate_type_text, value: item.overtime_rate_type },
																					fixRate: item.overtime_fix_rate,
																					weekdayFirstHours: item.overtime_weekday_first_hours,
																					weekdaySecondHours: item.overtime_weekday_second_hours,
																					weekendFirstHours: item.overtime_weekend_first_hours,
																					weekendSecondHours: item.overtime_weekend_second_hours,
																					weekendThirdHours: item.overtime_weekend_third_hours,
																					holidayFirstHours: item.overtime_holiday_first_hours,
																					holidaySecondHours: item.overtime_holiday_second_hours,
																					holidayThirdHours: item.overtime_holiday_third_hours,
																				});
																				setModal(true);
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
										)}
									</DataTableItem>
								</>
							))}
						</DataTableBody>
					</DataTable>
				</Block>

				<OvertimeManagementModal
					modal={modal}
					modalType="add"
					formData={formData}
					setFormData={setFormData}
					closeModal={closeModal}
					onSubmit={onFormSubmit}
					isLoading={isLoadingData}
				/>

			</Content>
		</>
	) : (
		<AccessDenied />
	);
};

export default OvertimeManagement;
