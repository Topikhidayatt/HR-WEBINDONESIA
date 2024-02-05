const standardField = [
    { id: 1, type: 'text', name: 'name', label: 'Name', desc: '' },
    { id: 2, type: 'text', name: 'email', label: 'Email', desc: '', email: true },
    { id: 3, type: 'text', name: 'phone', label: 'Phone', desc: '' },
    { id: 4, type: 'date', name: 'birthday', label: 'Birthday', desc: '' },
    { id: 5, type: 'text', name: 'birthplace', label: 'Birth Place', desc: '' },
    { id: 6, type: 'textarea', name: 'address', label: 'Address', desc: '' },
    { id: 7, type: 'file', name: 'ktp', label: 'Upload KTP', desc: '' },
    { id: 8, type: 'file', name: 'sim', label: 'Upload SIM', desc: '' }
];

const generalField = [
    { id: 9, type: 'header', name: 'header', label: 'Header', desc: '' },
    { id: 10, type: 'content', name: 'content', label: 'Content Display', desc: 'Sample description for content display' },
    { id: 11, type: 'text', name: 'singleinput', label: 'Single Line Input', desc: '' },
    { id: 12, type: 'textarea', name: 'multiinput', label: 'Multi Line Input', desc: '' },
    { id: 13, type: 'select', name: 'dropdown', label: 'Dropdown', desc: '', choices: true },
    { id: 14, type: 'radio', name: 'multiplechoice', label: 'Multiple Choice', desc: '', choices: true },
    { id: 15, type: 'checkbox', name: 'checkbox', label: 'Checkbox', desc: '', choices: true },
    { id: 16, type: 'number', name: 'number', label: 'Number', desc: '' },
    { id: 17, type: 'date', name: 'date', label: 'Date', desc: '' },
    { id: 18, type: 'time', name: 'time', label: 'Time', desc: '' },
    { id: 19, type: 'datetime', name: 'datetime', label: 'Date Time', desc: '' },
    { id: 20, type: 'file', name: 'fileupload', label: 'File Upload', desc: '' }
];

export { generalField, standardField }