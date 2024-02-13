const standardField = [
    { id: 1, type: 'text', name: 'fullname', label: 'Name', desc: '' },
    { id: 2, type: 'text', name: 'email', label: 'Email', desc: '', email: true },
    { id: 3, type: 'select', name: 'gender', label: 'Gender', desc: '', choices: [
        {id: 'male', default: false, value: 'L', label: 'Laki-laki'},
        {id: 'female', default: false, value: 'P', label: 'Perempuan'}
    ]},
    { id: 4, type: 'text', name: 'phone', label: 'Phone', desc: '' },
    { id: 5, type: 'date', name: 'birthday', label: 'Birthday', desc: '' },
    { id: 6, type: 'text', name: 'birthplace', label: 'Birth Place', desc: '' },
    { id: 7, type: 'text', name: 'ktp', label: 'No. KTP', desc: '' },
    { id: 8, type: 'text', name: 'npwp', label: 'NPWP', desc: '' },
    { id: 9, type: 'select', name: 'religion', label: 'Religion', desc: '', choices: [
        {id: 'islam', default: false, value: 'islam', label: 'Islam'},
        {id: 'kristen', default: false, value: 'kristen', label: 'Kristen'},
        {id: 'katholik', default: false, value: 'katholik', label: 'Katholik'},
        {id: 'protestan', default: false, value: 'protestan', label: 'Protestan'},
        {id: 'budha', default: false, value: 'budha', label: 'Budha'},
        {id: 'hindu', default: false, value: 'hindu', label: 'Hindu'},
        {id: 'lainnya', default: false, value: 'lainnya', label: 'Lainnya'}
    ]},
    { id: 10, type: 'select', name: 'study', label: 'Last Study', desc: '', choices: [
        {id: 'sd', default: false, value: 'sd', label: 'SD'},
        {id: 'smp', default: false, value: 'smp', label: 'SMP / Sederajat'},
        {id: 'sma', default: false, value: 'sma', label: 'SMA / SMK atau Sederajat'},
        {id: 'd3', default: false, value: 'd3', label: 'D3'},
        {id: 's1', default: false, value: 's1', label: 'S1'}
    ]},
    { id: 11, type: 'textarea', name: 'address', label: 'Address', desc: '' },
    { id: 12, type: 'file', name: 'ktp_file', label: 'Upload KTP', desc: '' }
];

const generalField = [
    { id: 13, type: 'header', name: 'header', label: 'Header', desc: '' },
    { id: 14, type: 'content', name: 'content', label: 'Content Display', desc: 'Sample description for content display' },
    { id: 15, type: 'text', name: 'singleinput', label: 'Single Line Input', desc: '' },
    { id: 16, type: 'textarea', name: 'multiinput', label: 'Multi Line Input', desc: '' },
    { id: 17, type: 'select', name: 'dropdown', label: 'Dropdown', desc: '', choices: true },
    { id: 18, type: 'radio', name: 'multiplechoice', label: 'Multiple Choice', desc: '', choices: true },
    { id: 19, type: 'checkbox', name: 'checkbox', label: 'Checkbox', desc: '', choices: true },
    { id: 20, type: 'number', name: 'number', label: 'Number', desc: '' },
    { id: 21, type: 'date', name: 'date', label: 'Date', desc: '' },
    { id: 22, type: 'time', name: 'time', label: 'Time', desc: '' },
    { id: 23, type: 'datetime', name: 'datetime', label: 'Date Time', desc: '' },
    { id: 24, type: 'file', name: 'fileupload', label: 'File Upload', desc: '' }
];

export { generalField, standardField }