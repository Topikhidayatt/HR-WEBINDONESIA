import { Spinner } from 'reactstrap';
import SimpleBar from "simplebar-react";

import { Block, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button } from '../../../../components/Component';

const ColumnList = ({ open, columns, setColumns, onSubmit, isLoading }) => {

    const handleCheckboxChange = (columnField) => {
        setColumns(prevState => {
            return prevState.map((item) => {
                if (item.field == columnField) {
                    item.checked = !item.checked;
                }

                return item;
            })
        });
    };

    return (
        <>
            <SimpleBar className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${open ? "content-active" : ""}`}>
                <BlockHead>
                    <BlockHeadContent>
                        <BlockTitle tag="h5">Table Columns</BlockTitle>
                        <BlockDes>
                            <p>Show/Hide table data.</p>
                        </BlockDes>
                    </BlockHeadContent>
                </BlockHead>
                <Block>
                    {columns.map((column) => (
                        <div className="mb-1">
                            <div className="custom-control custom-control-sm custom-checkbox">
                                <input
                                    type="checkbox"
                                    className="custom-control-input"
                                    id={`labelcol-${column.field}`}
                                    checked={column.checked}
                                    onChange={() => handleCheckboxChange(column.field)}
                                />
                                <label className="custom-control-label" htmlFor={`labelcol-${column.field}`}>
                                    {column.label}
                                </label>
                            </div>
                        </div>
                    ))}
                    <div className="mt-3">
                        <Button color="primary" type="button" disabled={isLoading} onClick={() => onSubmit()}>
                            {isLoading ? <Spinner color="light" size={"sm"} /> : "View Report"}
                        </Button>
                    </div>
                </Block>
            </SimpleBar>
        </>
    )
}

export default ColumnList;