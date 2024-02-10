import React, { useEffect, useState } from "react";
import FieldChoices from "./FieldChoice";
import ReactQuill from "react-quill";

const FieldOption = ({editField, formFields, setFormFields}) => {
    const [editLabel, setEditLabel] = useState();
    const [editDesc, setEditDesc] = useState();
    const [editPlaceholder, setEditPlaceholder] = useState();
    const [editValue, setEditValue] = useState();
    const [_editRequired, setEditRequired] = useState();
    const modules = {
      toolbar: [
        ['bold', 'italic', 'underline', { color: [] }, { background: [] }],
        [{'list': 'ordered'}, {'list': 'bullet'}],
        ['link', 'image', 'video']
      ],
    };  

    useEffect(() => {
      setEditLabel(editField?.label);
      setEditDesc(editField?.description);
      setEditPlaceholder(editField?.placeholder);
      setEditValue(editField?.defaultValue);
      setEditRequired(editField?.required);
    },[editField])
    
      const onChangeLabel = (id, text) => {
        setEditLabel(text);
        setFormFields((prevData) =>
          prevData.map((item) =>
            item.id === id ? { ...item, label: text } : item
          )
        );
      };
    
      const onChangeDesc = (id, text) => {
        setEditDesc(text);
        setFormFields((prevData) =>
          prevData.map((item) =>
            item.id === id ? { ...item, description: text } : item
          )
        );
      };
    
      const onChangePlaceholder = (id, text) => {
        setEditPlaceholder(text);
        setFormFields((prevData) =>
          prevData.map((item) =>
            item.id === id ? { ...item, placeholder: text } : item
          )
        );
      };
    
      const onChangeValue = (id, val) => {
        setEditValue(val);
        setFormFields((prevData) =>
          prevData.map((item) =>
            item.id === id ? { ...item, defaultValue: val } : item
          )
        );
      };
    
      const onChangeRequired = (id, isChecked) => {
        setEditRequired(isChecked);
        setFormFields((prevData) =>
          prevData.map((item) =>
            item.id === id ? { ...item, required: isChecked } : item
          )
        );
      };

    return (
      <div>
        {editField ? (
          <div>
            <div className="fw-bold mb-2">{editField.title}</div>
            {editField.type !== 'content' && (
              <div className="form-group">
                {editField.type !== 'header' && (
                  <label htmlFor="">Label</label>
                )}
                <input type="text" className="form-control" onChange={(e) => onChangeLabel(editField.id, e.target.value)} value={editLabel} />
              </div>
            )}
            {editField.type !== 'header' && (
              <div className="form-group">
                {editField.type !== 'content' && (
                  <label htmlFor="">Description</label>
                )}
                <ReactQuill
                  modules={modules}
                  value={editDesc}
                  onChange={(value) => onChangeDesc(editField.id, value)}
                />
                {/* <textarea onChange={(e) => onChangeDesc(editField.id, e.target.value)} className="form-control" value={editDesc} /> */}
              </div>
            )}
            {(editField.type === 'text' || editField.type === 'textarea' || editField.type === 'number' || editField.type === 'select') && (
            <div className="form-group">
                <label htmlFor="">Placeholder</label>
                <input type="text" className="form-control" onChange={(e) => onChangePlaceholder(editField.id, e.target.value)} value={editPlaceholder} />
            </div>
            )}
            {(editField.type === 'text' || editField.type === 'textarea' || editField.type === 'number') && (
            <div className="form-group">
                <label htmlFor="">Default Value</label>
                <input type="text" className="form-control" onChange={(e) => onChangeValue(editField.id, e.target.value)} value={editValue} />
            </div>
            )}
            {(editField.type === 'select' || editField.type === 'radio' || editField.type === 'checkbox') && (
              <div className="form-group">
                <label htmlFor="">Choices</label>
                <FieldChoices editField={editField} formFields={formFields} setFormFields={setFormFields} />
              </div>
            )}
            {(editField.type !== 'header' && editField.type !== 'content') && (
              <div className="form-group">
                <div className="custom-control custom-control-sm custom-switch">
                  <input type="checkbox" className="custom-control-input" onChange={(e) => onChangeRequired(editField.id, e.target.checked)} id={`field${editField.id}`} />
                  <label className="custom-control-label" htmlFor={`field${editField.id}`}> Required</label>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="fw-bold">Please select field on right side.</div>
        )}
      </div>
    )
  }

  export default FieldOption;