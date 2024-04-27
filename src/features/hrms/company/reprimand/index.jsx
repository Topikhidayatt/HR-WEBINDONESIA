import React from 'react';

import CompanyReprimandList from './list';
import { BlockBetween, BlockHead, BlockTitle } from "@components/Component";

export default function ReprimandTab({ id }) {
    return (
        <React.Fragment>
            <BlockBetween className="mb-3">
                <BlockHead>
                    <BlockTitle tag="h5">Reprimand Setting</BlockTitle>
                    <p>Manage reprimand of current company.</p>
                </BlockHead>
            </BlockBetween>

            <CompanyReprimandList id={id} />
        </React.Fragment>
    )
}