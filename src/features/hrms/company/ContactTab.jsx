import React, { useState } from 'react';
import { Row, Col, Card, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem } from "reactstrap";
import {
    Block,
    BlockHead,
    BlockTitle,
    BlockContent,
    PreviewCard,
    Button,
    ProjectCard,
    UserAvatar,
    Icon,
    BlockBetween
} from "../../../components/Component";
import { findUpper } from '../../../utils/Utils';
import { svgIcons } from './ProjectData';

export default function ContactTab() {
    const [contacts, setContacts] = useState(true); // Check template for data empty == false and exist == true
    const currentItems = [
        {title: "Rendi Suhanda", subtitle: "088282828323", avatarClass: "purple"}
    ];
  return (
    <React.Fragment>
        <Block>
            <BlockHead>
                <BlockTitle tag="h5">Contact Information</BlockTitle>
                <p>Contact info, like contact name and address of current company.</p>
            </BlockHead>                   
        </Block>
        {contacts? (
            <Block>
                <Row className="g-gs">
                    {currentItems &&
                    currentItems.map((item, idx) => {
                        return (
                        <Col sm="6" lg="4" xxl="3" key={item.id}>
                            <ProjectCard>
                            <div className="project-head">
                                <a
                                href="#title"
                                onClick={(ev) => {
                                    ev.preventDefault();
                                }}
                                className="project-title"
                                >
                                <UserAvatar className="md" theme={item.avatarClass} text={findUpper(item.title)} />
                                <div className="project-info">
                                    <h6 className="title">{item.title}</h6>
                                    <span className="sub-text">{item.subtitle} - Menikah</span>
                                    <span className="sub-text">S1 - Fakultas Ilmu Komputer</span>
                                </div>
                                </a>
                                <UncontrolledDropdown>
                                <DropdownToggle
                                    tag="a"
                                    className="dropdown-toggle btn btn-sm btn-icon btn-trigger mt-n1 me-n1"
                                >
                                    <Icon name="more-h"></Icon>
                                </DropdownToggle>
                                <DropdownMenu end>
                                    <ul className="link-list-opt no-bdr">
                                    <li onClick={() => onEditClick(item.id)}>
                                        <DropdownItem
                                        tag="a"
                                        href="#edit"
                                        onClick={(ev) => {
                                            ev.preventDefault();
                                        }}
                                        >
                                        <Icon name="edit"></Icon>
                                        <span>Edit</span>
                                        </DropdownItem>
                                    </li>
                                    {true && (
                                        <li onClick={() => completeProject(item.id)}>
                                        <DropdownItem
                                            tag="a"
                                            href="#markasdone"
                                            onClick={(ev) => {
                                            ev.preventDefault();
                                            }}
                                        >
                                            <Icon name="cross-round"></Icon>
                                            <span>Delete</span>
                                        </DropdownItem>
                                        </li>
                                    )}
                                    </ul>
                                </DropdownMenu>
                                </UncontrolledDropdown>
                            </div>
                            <div className="project-details border-top mt-2 pt-1 mb-0 pb-0">
                                <ul className="mb-0 pb-0">
                                <li className="d-flex border-bottom pb-1">
                                    <span className="me-1"><Icon name="mobile"></Icon></span>
                                    <span>08892382323232</span>
                                </li>
                                <li className="d-flex border-bottom py-1">
                                    <span className="me-1"><Icon name="mail"></Icon></span>
                                    <span>namaemail@gmail.com</span>
                                </li>
                                <li className="d-flex border-bottom py-1">
                                    <span className="me-1"><Icon name="map-pin"></Icon></span>
                                    <span>Tasikmalaya, Jawa Barat</span>
                                </li>
                                </ul>
                            </div>
                            </ProjectCard>
                        </Col>
                        );
                    })}
                    <Col sm="6" lg="4" xxl="3">
                    <div className="d-flex align-item-center h-100 w-100">
                        <Button color="default" className="d-block btn-outline-light w-100">Add Contact</Button>
                    </div>
                    </Col>
                </Row>
            </Block>
            ) : (
            <Block className="w-600px">
                <PreviewCard>
                <div className="align-center flex-wrap flex-md-nowrap g-4">
                    <div className="nk-block-image w-120px flex-shrink-0">
                        {svgIcons[0].emptyIcon}
                    </div>
                    <BlockContent>
                    <div className="nk-block-content-head px-lg-4">
                        <h5>Contact not already exist!</h5>
                        <p className="text-soft">
                        Please add contact for this Company
                        </p>
                    </div>
                    </BlockContent>
                    <BlockContent className="flex-shrink-0">
                    <Button color="white" outline className="btn-outline-primary btn-dim">
                        Add Contact
                    </Button>
                    </BlockContent>
                </div>
                </PreviewCard>
            </Block>
            )}
    </React.Fragment>
  )
}
