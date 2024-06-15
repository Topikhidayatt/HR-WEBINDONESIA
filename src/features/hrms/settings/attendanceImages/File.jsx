import React from 'react'

import { DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

import ImageWithSkeleton from './ImageWithSkeleton';
import { Icon } from '../../../../components/Component';

const File = ({ item, isLevelMonth, onClick, onDownload }) => {
    return (
        <>
            <div className={`nk-file-item nk-file`} >
                <div className="nk-file-info">
                    <div className={`nk-file-title ${item.type == 'folder' ? 'clickable' : ''}`} onDoubleClick={() => onClick(item.prefix)}>
                        <div className="nk-file-icon">
                            {item.type == 'folder' ? (
                                <span className="nk-file-icon-type w-150px">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72">
                                        <path fill="#6C87FE" d="M57.5 31h-23c-1.4 0-2.5-1.1-2.5-2.5v-10c0-1.4 1.1-2.5 2.5-2.5h23c1.4 0 2.5 1.1 2.5 2.5v10c0 1.4-1.1 2.5-2.5 2.5z"></path>
                                        <path fill="#8AA3FF" d="M59.8 61H12.2C8.8 61 6 58 6 54.4V17.6C6 14 8.8 11 12.2 11h18.5c1.7 0 3.3 1 4.1 2.6L38 24h21.8c3.4 0 6.2 2.4 6.2 6v24.4c0 3.6-2.8 6.6-6.2 6.6z"></path>
                                        <path fill="#798BFF" d="M7.7 59c2.2 2.4 4.7 2 6.3 2h45c1.1 0 3.2.1 5.3-2H7.7z">
                                        </path>
                                    </svg>
                                </span>
                            ) : (
                                <ImageWithSkeleton src={item.src} />
                            )}
                        </div>
                        <div className="nk-file-name">
                            <div className="nk-file-name-text">
                                <span className="title fw-bold">{item.name}</span>
                            </div>
                        </div>
                    </div>
                    <ul className="nk-file-desc" style={{ flexDirection: 'column' }}>
                        {item.type == 'file' && (
                            <>
                                <li className="">{item.size}</li>
                            </>
                        )}
                    </ul>
                </div>
                {isLevelMonth && item.type == 'folder' && (
                    <div className="nk-file-actions">
                        <UncontrolledDropdown>
                            <DropdownToggle tag="a" href="#folder" className="dropdown-toggle btn btn-sm btn-icon btn-trigger"
                                onClick={(ev) => ev.preventDefault()}>
                                <Icon name="more-h"></Icon>
                            </DropdownToggle>
                            <DropdownMenu end>
                                <ul className="link-list-opt no-bdr">
                                    <li>
                                        <DropdownItem tag="a" href="#item" onClick={(ev) => {
                                            ev.preventDefault();
                                            onDownload(item.prefix, item.name);
                                        }}>
                                            <Icon name="download"></Icon>
                                            <span>Download</span>
                                        </DropdownItem>
                                    </li>
                                </ul>
                            </DropdownMenu>
                        </UncontrolledDropdown>
                    </div>
                )}
            </div>
        </>
    )
}

export default File