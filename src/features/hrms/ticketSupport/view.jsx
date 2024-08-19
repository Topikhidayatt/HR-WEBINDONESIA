import React, { useEffect, useRef, useState } from 'react'

import _ from 'lodash';
import moment from 'moment';
import Swal from 'sweetalert2';
import classNames from 'classnames';
import SimpleBar from 'simplebar-react';
import Skeleton from 'react-loading-skeleton';
import { useLocation } from 'react-router-dom';
import { Badge, Button, Card, CardBody, CardHeader, Spinner, UncontrolledAlert } from 'reactstrap';

import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Col, Icon, Row } from "@components/Component";

import Head from "../../../layout/head/Head";
import useAccess from '../../../utils/access';
import Content from "../../../layout/content/Content";
import { MeChat, MetaChat, YouChat } from './ChatPartials';
import { useTicketSupportCloseMutation, useTicketSupportCommentMutation, useTicketSupportConversationQuery, useTicketSupportViewQuery } from './ticketSupportApi';

import 'react-loading-skeleton/dist/skeleton.css'

const TicketSupportView = () => {
    const title = 'Ticket Support Detail';
    const location = useLocation();
    const { id } = location.state;
    const { canAccess } = useAccess();

    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [message, setMessage] = useState('');
    const [isLoadingData, setIsLoadingData] = useState({
        message: false,
        close: false,
    })
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        if (messagesEndRef.current) {
            const scrollHeight = messagesEndRef.current.scrollHeight;
            const height = messagesEndRef.current.clientHeight;
            const maxScrollTop = scrollHeight - height;
            messagesEndRef.current.scrollTop = maxScrollTop > 0 ? maxScrollTop : 0;
        }
    };

    const [ticketSupportCloseApi] = useTicketSupportCloseMutation();
    const [ticketSupportCommentApi] = useTicketSupportCommentMutation();
    const { data: ticket, isLoading, refetch } = useTicketSupportViewQuery(id);
    const { data: conversations, isLoading: isLoadingConversation, refetch: refetchConversation } = useTicketSupportConversationQuery(id);

    useEffect(() => {
        scrollToBottom();
    }, [conversations]);


    useEffect(() => {
        // Set up the interval to fetch data periodically
        const intervalId = setInterval(refetchConversation, 3000);

        // Clear the interval on component unmount
        return () => clearInterval(intervalId);
    }, []);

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

    const handleComment = async () => {
        if (message.trim() == '') {
            return;
        }

        try {
            setIsLoadingData({ ...isLoadingData, message: true });
            await ticketSupportCommentApi({ id, body: { comment: message.trim() } }).unwrap();
        } catch (error) {
            setAlert({
                open: true,
                message: error?.data?.message || error.message,
                type: 'danger',
            })
        } finally {
            await refetchConversation();
            setMessage('');
            setIsLoadingData({ ...isLoadingData, message: false });
        }
    }

    const handleClose = async () => {
        Swal.fire({
            title: `Close Ticket?`,
            text: "Are you sure want to close this Ticket?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: `Yes, Close`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    setIsLoadingData({ ...isLoadingData, close: true });
                    await ticketSupportCloseApi(id).unwrap();

                    setAlert({
                        open: true,
                        message: `Ticket has been Closed`,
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
                    setIsLoadingData({ ...isLoadingData, close: false });
                }
            }
        });
    }

    const chatBodyClass = classNames({
        "nk-chat-body": false,
        "show-chat": true,
        "profile-shown": false,
    });

    return (
        <React.Fragment>
            <Head title={title}></Head>
            <Content>
                <BlockHead size="sm">
                    <BlockBetween>
                        <BlockHeadContent>
                            <BlockTitle tag="h5" page>
                                {title}
                            </BlockTitle>
                        </BlockHeadContent>
                        <BlockHeadContent>
                            <div className="toggle-wrap nk-block-tools-toggle">
                                {ticket?.ticket_status == 'open' && canAccess('ticket_support_edit') && (
                                    <Button color="danger" disabled={isLoadingData.close} onClick={handleClose}>
                                        {isLoadingData.close ? <Spinner color='light' size="sm" /> : 'Mark as Closed'}
                                    </Button>
                                )}
                            </div>
                        </BlockHeadContent>
                    </BlockBetween>
                    {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                        <Icon name="check-circle" />
                        {alert.message}
                    </UncontrolledAlert>}
                </BlockHead>

                <Block>
                    <Row className="g-2">
                        <Col md="4">
                            {isLoading ? (
                                <Skeleton height={466} />
                            ) : (
                                <Card className='border shadow'>
                                    <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                                        <h6 className='mb-0 pb-0'>Detail Ticket</h6>
                                        {ticket?.ticket_status == 'open' && (
                                            <div><Badge color="primary">Open</Badge></div>
                                        )}
                                        {ticket?.ticket_status == 'closed' && (
                                            <div><Badge color="success">Closed</Badge></div>
                                        )}
                                    </CardHeader>
                                    <CardBody>
                                        <Row className="mb-3">
                                            <Col md="6">
                                                <div>
                                                    <div className='text-gray'>Employee</div>
                                                    <div className="text-black"><strong>{ticket.employee_name} ({ticket.employee_nip})</strong></div>
                                                </div>
                                            </Col>
                                            <Col md="6">
                                                <div>
                                                    <div className='text-gray'>Company</div>
                                                    <div className="text-black"><strong>{ticket.company_name}</strong></div>
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row className="mb-3">
                                            <Col md="6">
                                                <div>
                                                    <div className='text-gray'>Group</div>
                                                    <div className="text-black"><strong>{ticket.company_group_name}</strong></div>
                                                </div>
                                            </Col>
                                            <Col md="6">
                                                <div>
                                                    <div className='text-gray'>Branch</div>
                                                    <div className="text-black"><strong>{ticket.branch_name}</strong></div>
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row className="mb-3">
                                            <Col md="6">
                                                <div>
                                                    <div className='text-gray'>Subject</div>
                                                    <div className="text-black"><strong>{ticket.ticket_subject}</strong></div>
                                                </div>
                                            </Col>
                                            <Col md="6">
                                                <div>
                                                    <div className='text-gray'>Type</div>
                                                    <div className="text-black"><strong>{ticket.ticket_category_name}</strong></div>
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row className="mb-3">
                                            <Col md="12">
                                                <div>
                                                    <div className='text-gray'>Description</div>
                                                    <div className="text-black"><strong>{ticket.ticket_description}</strong></div>
                                                </div>
                                            </Col>
                                        </Row>
                                        {ticket.ticket_file != null && ticket.ticket_file != '' && (
                                            <Row className="mb-3">
                                                <Col md="12">
                                                    <div>
                                                        <div className='text-gray'>Attachment</div>
                                                        <div className="text-black">
                                                            {ticket.ticket_file ? (
                                                                <a href={`https://is3.cloudhost.id/hrmsfiles/ticket/${ticket.ticket_file}`} target="_blank" download>
                                                                    <Badge color="light">Download</Badge>
                                                                </a>
                                                            ) : (
                                                                <Badge color="light">File not Exist</Badge>
                                                            )}
                                                        </div>
                                                    </div>
                                                </Col>
                                            </Row>
                                        )}
                                    </CardBody>
                                </Card>
                            )}
                        </Col>

                        <Col md="8">
                            {isLoadingConversation ? (
                                <Skeleton height={466} />
                            ) : (
                                <Card>
                                    <CardHeader className='border-bottom bg-transparent d-flex justify-between align-items-center'>
                                        <h6 className='mb-0 pb-0'>Conversation</h6>
                                    </CardHeader>
                                    <CardBody className='pb-1'>
                                        <div className={chatBodyClass}>
                                            <SimpleBar className="nk-chat-panel" style={{ height: '70.5vh' }} scrollableNodeProps={{ ref: messagesEndRef }}>
                                                {conversations && Object.keys(conversations).length > 0 && (
                                                    <>
                                                        {Object.keys(conversations).map((groupDate, i) => {
                                                            return (
                                                                <React.Fragment key={i}>
                                                                    <MetaChat date={moment(groupDate, 'Y-MM-DD').format('DD MMMM Y')} />
                                                                    {conversations[groupDate].map((item) => {
                                                                        if (item.employee_id == null) {
                                                                            return (
                                                                                <MeChat message={item.ticket_comment} name={item.user_name} timestamps={moment(item.ticket_comment_created_at).format('H:mm')} />
                                                                            );
                                                                        } else {
                                                                            return (
                                                                                <YouChat image={item.employee_image} message={item.ticket_comment} name={item.employee_name} timestamps={moment(item.ticket_comment_created_at).format('H:mm')} />
                                                                            );
                                                                        }
                                                                    })}
                                                                </React.Fragment>
                                                            );
                                                        })}
                                                    </>
                                                )}
                                            </SimpleBar>
                                            {ticket?.ticket_status == 'open' && canAccess('ticket_support_edit') && (
                                                <div className="nk-chat-editor">
                                                    <div className="nk-chat-editor-form" >
                                                        <div className="form-control-wrap">
                                                            <textarea
                                                                className="form-control form-control-simple no-resize"
                                                                rows="1"
                                                                id="default-textarea"
                                                                onChange={(e) => setMessage(e.target.value)}
                                                                value={message}
                                                                placeholder="Type your message..."
                                                                onKeyDown={(e) => {
                                                                    e.code === "Enter" && handleComment();
                                                                }}
                                                            ></textarea>
                                                        </div>
                                                    </div>
                                                    <ul className="nk-chat-editor-tools g-2">
                                                        <li>
                                                            <Button color="primary" disabled={isLoadingData.message} onClick={(e) => handleComment()} className="btn-round btn-icon px-2">
                                                                {isLoadingData.message ? (
                                                                    <div className="px-1">
                                                                        <Spinner size="sm" />
                                                                    </div>
                                                                ) : (
                                                                    <Icon name="send-alt"></Icon>
                                                                )}
                                                            </Button>
                                                        </li>
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    </CardBody>
                                </Card>
                            )}
                        </Col>
                    </Row>
                </Block>
            </Content>
        </React.Fragment >
    )
}

export default TicketSupportView;