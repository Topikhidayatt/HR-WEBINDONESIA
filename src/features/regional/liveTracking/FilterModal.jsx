import { useEffect, useState } from "react";

import { Modal, ModalBody } from "reactstrap";

import { Button, Col, Row, Icon, RSelect } from "../../../components/Component";
import { useLazyPositionMiscListQuery } from "../../../utils/miscRegionalApi";

const FilterModal = ({ modal, closeModal, filters, setFilters }) => {
	const [positions, setPositions] = useState([]);
	const [formData, setFormData] = useState({
		positions: filters?.positions || [],
		employee: filters?.employee || [],
		employeeCase: filters.employeeCase || [],
		status: filters?.status || { label: 'All', value: 'All' },
	});

	const [getPositionApi] = useLazyPositionMiscListQuery();

	const getData = async () => {
		const { data: positions } = await getPositionApi();
		setPositions(positions);
	}

	useEffect(() => {
		getData();
		if (filters?.positions) {
			setFormData({ ...formData, positions: filters?.positions });
		}
	}, [filters]);


	const resetFilter = () => {
		setFormData({ ...formData, positions: [], employee: [], employeeCase: [] });
		setFilters({ ...filters, positions: [], employee: [], employeeCase: [] });
		closeModal();
	}

	const applyFilter = () => {
		setFilters({ ...filters, positions: formData.positions, employee: formData.employee, status: formData.status, employeeCase: formData.employeeCase });

		// close dropdown
		closeModal();
	}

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
					<h5 className="title">Filter Live Tracking</h5>
					<Row className="mt-3">
						<Col size="12">
							<div className="form-group">
								<label className="form-label">Position</label>
								<div className="form-wrap">
									<RSelect
										isMulti
										options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
										className="w-full"
										placeholder="Select Position"
										value={formData.positions}
										onChange={(val) => setFormData({ ...formData, positions: val })}
									/>
								</div>
							</div>
						</Col>
					</Row>
					<Row className="mt-3">
						<Col md="6">
							<div className="form-group">
								<label className="form-label">Status</label>
								<div className="form-wrap">
									<RSelect
										options={[
											{ label: 'All', value: 'All' },
											{ label: 'Disable', value: 'Disable' },
											{ label: 'Active', value: 'Active' }
										]}
										className="w-full"
										placeholder="Select Status"
										value={formData.status}
										onChange={(val) => setFormData({ ...formData, status: val })}
									/>
								</div>
							</div>
						</Col>
						<Col md="6">
							<div className="form-group">
								<label className="form-label">Case</label>
								<div className="form-wrap">
									<RSelect
										isMulti
										options={[
											{ label: 'Fraud', value: 'Fraud' },
											{ label: 'Claim', value: 'Claim' },
											{ label: 'COD', value: 'COD' }
										]}
										className="w-full"
										placeholder="Select Case"
										value={formData.employeeCase}
										onChange={(val) => setFormData({ ...formData, employeeCase: val })}
									/>
								</div>
							</div>
						</Col>
					</Row>

					<Row className="mt-4">
						<Col size="12">
							<ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
								<li>
									<Button color="primary" size="md" onClick={applyFilter}>
										Submit
									</Button>
								</li>
								<li>
									<Button color="danger" size="md" onClick={resetFilter}>
										Reset
									</Button>
								</li>
							</ul>
						</Col>
					</Row>
				</div>
			</ModalBody>
		</Modal>
	);
};
export default FilterModal;
