import React, { useEffect, useState } from "react";

import moment from "moment";
import { useForm } from "react-hook-form";
import { Badge, Card, CardBody, Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, Row } from "@components/Component";

import { formatNumber } from "../../../utils/utils";
import { useLazyLoanCommentListQuery } from "./loanApi";
import useAccess from "../../../utils/access";

const ApprovalModal = ({ modal, closeModal, type, setType, data, onSubmit, isLoading }) => {
	const { canAccess } = useAccess();
	const [comments, setComments] = useState([]);
	const [note, setNote] = useState([]);

	const [getCommentsApi] = useLazyLoanCommentListQuery();

	const fetchDataUser = async (id) => {
		const { data: comments } = await getCommentsApi(id);
		setComments(comments);
	};

	const onSubmitForm = (data) => {
		onSubmit(data);
	}

	useEffect(() => {
		if (modal) {
			fetchDataUser(data.loan_reimburse_id);
		}

		reset({
			type: type,
			note: note,
			installment: data?.installment || '',
		})
	}, [modal, data, type]);

	const { register, handleSubmit, reset, formState: { errors } } = useForm();

	return (
		<Modal isOpen={modal} toggle={() => closeModal()} modalClassName="zoom" size="md">
			<ModalBody>
				<a
					href="#cancel"
					onClick={(ev) => {
						ev.preventDefault();
						closeModal()
					}}
					className="close"
				>
					<Icon name="cross-sm"></Icon>
				</a>
				<div className="p-2">
					<h5 className="title">Update Loan</h5>
				</div>
				<Form onSubmit={handleSubmit(onSubmitForm)}>
					<Row className="mt-2">
						<Col>
							<Card className="card-bordered" color="light">
								<CardBody className="card-inner">
									<Row>
										<Col md="6">
											<div className="form-group">
												<span className="">NIP</span>
												<h6 className="fs-15px my-1">{data.employee_nip}</h6>
											</div>
										</Col>
										<Col md="6">
											<div className="form-group">
												<span className="">Employee</span>
												<h6 className="fs-15px my-1">{data.employee_name}</h6>
											</div>
										</Col>
									</Row>
									<Row className="mt-3">
										<Col md="6">
											<div className="form-group">
												<span className="">Date</span>
												<h6 className="fs-15px my-1">{moment(data.loan_reimburse_created_at).format('DD MMMM Y')}</h6>
											</div>
										</Col>
										<Col md="6">
											<div className="form-group">
												<span className="">Loan Total</span>
												<h6 className="fs-15px my-1">Rp. {formatNumber(data?.loan_reimburse_total ?? '0')}</h6>
											</div>
										</Col>
									</Row>
									<Row className="mt-3">
										<Col md="6">
											<div className="form-group">
												<span className="">Installment</span>
												<h6 className="fs-15px my-1">Rp. {formatNumber(data?.installment ?? '0')}</h6>
											</div>
										</Col>
										<Col md="6">
											<div className="form-group">
												<span className="">Note</span>
												<h6 className="fs-14px my-1">{data.loan_reimburse_note ?? '-'}</h6>
											</div>
										</Col>
									</Row>
									<Row className="mt-3">
										<Col md="6">
											<div className="form-group">
												<div className="">Document</div>
												{data.loan_reimburse_file ? <a href={`https://is3.cloudhost.id/hrmsfiles/loan/${data.loan_reimburse_file}`} target="_blank" download>
													<Badge className="badge-dim" color="outline-secondary">Download</Badge>
												</a> : <Badge className="badge-dim" color="outline-secondary">File not Exist</Badge>}
											</div>
										</Col>
									</Row>
								</CardBody>
							</Card>
						</Col>
					</Row>

					<Row className="mt-2">
						<div className="form-group">
							<label className="form-label">Installment</label>
							<div className="form-control-wrap">
								<input
									type="number"
									placeholder="Loan Installment"
									className="form-control"
									{...register('installment', { required: type == 'checked' ? 'Installment Field Required' : false })}
								/>
								{errors.installment && <span className="text-danger fs-11px fw-italic">{errors.installment.message}</span>}
							</div>
						</div>
					</Row>

					{comments.length > 0 && comments.map((comment) => (
						<>
							<Row className="mt-2">
								<Col>
									<Card className="card-bordered card-sm" inverse color="info">
										<CardBody className="card-inner p-2">
											<div className="d-flex justify-content-between">
												<span className="fw-bold">{comment.user_name}</span>
												<span>{moment(comment.loan_reimburse_feedback_created).format('HH:mm - DD MMMM YYYY')}</span>
											</div>
											<div className="divider my-2"></div>
											<span>{comment.loan_reimburse_feedback_note}</span>
										</CardBody>
									</Card>
								</Col>
							</Row>
						</>
					))}

					<Row className="mt-4">
						<Col>
							<div className="form-group ">
								<div className="form-control-wrap">
									<textarea
										className="no-resize form-control"
										type="textarea"
										id="default-textarea"
										placeholder="Feedback..."
										{...register('note')}
										onChange={(e) => setNote(e.target.value)}
									/>
								</div>
							</div>
						</Col>
					</Row>

					<Row className="mt-4">
						<Col size="12">
							<Button className="btn-block" color="primary" size="md" type="submit" onClick={() => setType(data?.loan_reimburse_status == 0 ? 'checked' : 'approve')}>
								{isLoading ? <Spinner color="light" size={"sm"} /> : data?.loan_reimburse_status == 0 ? 'Checked' : 'Approve'}
							</Button>
							{canAccess('loan_reject') && (
								<Button className="btn-block mt-2" color="danger" size="md" type="submit" onClick={() => setType('reject')}>
									{isLoading ? <Spinner color="light" size={"sm"} /> : 'Reject'}
								</Button>
							)}
							<Button className="btn-block mt-2" color="light" size="md" type="submit" onClick={() => closeModal()}>
								Cancel
							</Button>
						</Col>
					</Row>
				</Form>
			</ModalBody>
		</Modal>
	);
};

export default ApprovalModal;
