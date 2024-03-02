import React from 'react';

import CompanyLeaveList from './leave';
import CompanyPermitList from './permit';
import { BlockBetween, BlockHead, BlockTitle } from "../../../../components/Component";

export default function LeaveTab({ id }) {
    return (
        <React.Fragment>
            <BlockBetween className="mb-3">
                <BlockHead>
                    <BlockTitle tag="h5">Leave and Permit Setting</BlockTitle>
                    <p>Manage leave and permit of current company.</p>
                </BlockHead>
            </BlockBetween>

            <CompanyLeaveList id={id} />
            <CompanyPermitList id={id} />
        </React.Fragment>
    )
}