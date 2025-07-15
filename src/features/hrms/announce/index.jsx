import { useEffect, useMemo, useState } from "react";

import moment from "moment";
import { debounce } from 'lodash';
import { useNavigate } from "react-router-dom";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";
import { useAnnounceListQuery } from "./announceApi";
import Content from "../../../layout/content/Content";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "../../../components/Component";

const AnnounceList = () => {
	const title = "Announce"
	const { canAccess } = useAccess();
	const navigate = useNavigate();

	const [sm, updateSm] = useState(false);
	const [filterSearch, setFilterSearch] = useState('');
	const [alert, setAlert] = useState({ type: '', message: '', open: false });

	const { data: announcements, isFetching } = useAnnounceListQuery({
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

	return canAccess('announce_view') ? (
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
										{canAccess('announce_add') && (
											<li className="nk-block-tools-opt" onClick={() => navigate('/hr/announce/add')}>
												<Button color="primary">
													<span>Add Announce</span>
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
									<span className="sub-text">Title</span>
								</DataTableRow>
								<DataTableRow size="xxl">
									<span className="sub-text">Company</span>
								</DataTableRow>
								<DataTableRow size="lg">
									<span className="sub-text">Created At</span>
								</DataTableRow>
								{canAccess('announce_edit') && (
									<DataTableRow size="md" className="text-end">
										<span className="sub-text">Action</span>
									</DataTableRow>
								)}
							</DataTableHead>
							{!isFetching && announcements?.map((item) => (
								<>
									<DataTableItem key={item.announce_id}>
										<DataTableRow size="lg">
											<span>{item.announce_title}</span>
										</DataTableRow>
										<DataTableRow size="lg">
											<span>{item.company_name}</span>
										</DataTableRow>
										<DataTableRow size="mb">
											<span>{moment(item.announce_created).utcOffset(0, true).format('DD MMMM Y HH:mm A')}</span>
										</DataTableRow>
										{canAccess('announce_edit') && (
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
																				navigate('/hr/announce/edit', { state: { id: item.announce_id } });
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
						{!isFetching && announcements.length == 0 && (
							<div className="card-inner">
								<div className="text-center">
									{isFetching && <Spinner />}
									{announcements?.length == 0 && <span className="text-silent">No Announcement Found</span>}
								</div>
							</div>
						)}
					</DataTable>
				</Block>
			</Content>
		</>
	) : (
		<AccessDenied />
	);
};

export default AnnounceList;