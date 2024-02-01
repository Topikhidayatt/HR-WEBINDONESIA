import React, { useState } from 'react';

const DynamicForm = () => {
  const initialFormData = [
    {
      formName: 'Test Form',
      fields: [
        {
          id: 1,
          type: 'select',
          choices: [
            { id: 1, value: '' },
            { id: 2, value: '' }
          ]
        },
        {
          id: 2,
          type: 'radio',
          choices: [
            { id: 1, value: '' },
            { id: 2, value: '' }
          ]
        }
      ]
    }
  ];

  const [formData, setFormData] = useState(initialFormData);

  const handleChoiceInputChange = (formIndex, fieldIndex, choiceIndex, newValue) => {
    // Update the state with the new value for the corresponding field and choice
    setFormData(prevFormData =>
      prevFormData.map((form, fIndex) => ({
        ...form,
        fields: form.fields.map((field, cIndex) =>
          fIndex === formIndex && cIndex === fieldIndex
            ? {
                ...field,
                choices: field.choices.map((choice, index) =>
                  index === choiceIndex ? { ...choice, value: newValue } : choice
                )
              }
            : field
        )
      }))
    );
  };

  const handlePlusButtonClick = (formIndex, fieldIndex) => {
    // Add a new choice after the current choices
    setFormData(prevFormData =>
      prevFormData.map((form, fIndex) => ({
        ...form,
        fields: form.fields.map((field, cIndex) =>
          fIndex === formIndex && cIndex === fieldIndex
            ? {
                ...field,
                choices: [...field.choices, { id: field.choices.length + 1, value: '' }]
              }
            : field
        )
      }))
    );
  };

  return (
    <div>
      {formData.map((form, formIndex) => (
        <div key={form.formName}>
          <h3>{form.formName}</h3>
          {form.fields.map((field, fieldIndex) => (
            <div key={field.id}>
              <h4>{`Field ${field.id}`}</h4>
              {field.choices.map((choice, choiceIndex) => (
                <div key={choice.id}>
                  <input
                    type="text"
                    value={choice.value}
                    onChange={(e) => handleChoiceInputChange(formIndex, fieldIndex, choiceIndex, e.target.value)}
                  />
                  <button onClick={() => handlePlusButtonClick(formIndex, fieldIndex)}>+</button>
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default DynamicForm;
