import React, { useEffect, useState } from "react";
import { Button, Icon } from "../../../components/Component";
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import { genCode } from "../../../utils/helpers";

const FieldChoices = ({ editField, formFields, setFormFields }) => {
    const [fields, setFields] = useState();

    useEffect(() => {
        const getEditField = Object.values(formFields).find(obj => obj.id === editField?.id);
        if (getEditField) {
            setFields(getEditField);
        }
        // console.log('F', formFields)
    }, [formFields, editField]);

    const handleValueChange = (choiceId, newValue) => {
        setFormFields(prevData =>
            prevData.map(field =>
                field.id === editField?.id
                    ? {
                        ...field,
                        choices: field.choices.map(choice =>
                            choice.id === choiceId ? { ...choice, value: newValue, label: newValue } : choice
                        )
                    }
                    : field
            )
        );
    };

    const onDragEnd = (result) => {
        if (!result.destination) return;

        const updatedFields = Array.from(fields?.choices);
        const [movedField] = updatedFields.splice(result.source.index, 1);
        updatedFields.splice(result.destination.index, 0, movedField);

        setFormFields(prevData =>
            prevData.map(field =>
                field.id === editField?.id
                    ? {
                        ...field,
                        choices: updatedFields
                    }
                    : field
            )
        );
    };

    const onChangeDefault = (choiceId, checkedValue) => {
        setFormFields(prevData =>
            prevData.map(field =>
                field.id === editField?.id
                    ? {
                        ...field,
                        choices: field.choices.map(choice =>
                            choice.id === choiceId ? { ...choice, default: checkedValue } : { ...choice, default: false }
                        )
                    }
                    : field
            )
        );
    };

    const onAddChoice = (choiceIndex) => {
        const newItem = { id: genCode(), default: false, value: '', label: '' };

        if (choiceIndex !== -1) {
            // Use spread operator to create a new array and splice to insert the new item
            const newChoices = [...fields.choices];
            newChoices.splice(choiceIndex + 1, 0, newItem);
            setFormFields(prevData =>
                prevData.map((field) =>
                    field.id === editField?.id
                        ? {
                            ...field,
                            choices: newChoices
                        }
                        : field
                )
            );
        }
    };

    const onDelChoice = (id, choiceIndex) => {
        setFormFields(prevData =>
            prevData.map((field, cIndex) =>
                field.id === editField?.id
                    ? {
                        ...field,
                        choices: field.choices.filter((choice, index) => index !== choiceIndex)
                    }
                    : field
            )
        );
    };

    return (
        <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="formFields" direction="vertical" className="d-block">
                {(provided) => (
                    <div ref={provided.innerRef} {...provided.droppableProps} >
                        {fields?.choices?.map((choice, choiceIndex) => (
                            <Draggable key={choice.id} draggableId={choice.id.toString()} index={choiceIndex}>
                                {(provided) => (
                                    <div ref={provided.innerRef} {...provided.draggableProps}>
                                        <div className="input-group my-1">
                                            <div className="input-group-prepend">
                                                <span {...provided.dragHandleProps} className="btn bg-light fs-7 px-1 text-secondary handle"><Icon name="expand"></Icon></span>
                                            </div>
                                            <div className="input-group-prepend">
                                                <span className="input-group-text bg-light"><input type="radio" name="default" onClick={(e) => onChangeDefault(choice?.id, e.target.checked)} checked={choice?.default} /></span>
                                            </div>
                                            <input type="text" className="form-control" onChange={(e) => handleValueChange(choice?.id, e.target.value)} value={choice?.value} />
                                            <div className="input-group-append">
                                                <Button color="light" className="fs-7 px-1 text-secondary" onClick={() => onAddChoice(choiceIndex)}><Icon name="plus-round-fill"></Icon></Button>
                                            </div>
                                            <div className="input-group-append">
                                                <Button color="light" className="fs-7 px-1 text-secondary" onClick={() => onDelChoice(choice?.id, choiceIndex)}><Icon name="minus-round-fill"></Icon></Button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </Draggable>
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </DragDropContext>
    );
}

export default FieldChoices;