export const employeeCols = [
    {
        id: 1,
        name: 'General Information',
        checked: true,
        columns: [
            { label: 'Name', field: 'employee_name', checked: true },
            { label: 'NIP', field: 'employee_nip', checked: true },
            { label: 'Gender', field: 'employee_gender', checked: true },
            { label: 'KTP', field: 'employee_ktp', checked: true },
            { label: 'NPWP', field: 'employee_npwp', checked: true },
            { label: 'Phone', field: 'employee_phone', checked: true },
            { label: 'Email', field: 'employee_email', checked: true },
            { label: 'Address', field: 'employee_address', checked: true },
            { label: 'Address KTP', field: 'employee_address_ktp', checked: true },
        ]
    },
    {
        id: 2,
        name: 'Personal Information',
        columns: [
            { label: 'Religion', field: 'employee_religion' },
            { label: 'Birthdate', field: 'employee_birth_date' },
            { label: 'Birthplace', field: 'employee_birth_place' },
            { label: 'Ref. Name', field: 'employee_reference_name' },
            { label: 'Ref. Relation', field: 'employee_reference_relation' },
            { label: 'Ref. Address', field: 'employee_reference_address' },
            { label: 'Ref. Phone', field: 'employee_reference_phone' },
        ]
    },
    {
        id: 3,
        name: 'Professional Information',
        columns: [
            { label: 'Company', field: 'company_name' },
            { label: 'Group', field: 'company_group_name' },
            { label: 'Branch', field: 'branch_name' },
            { label: 'Subbranch', field: 'subbranch_name' },
            { label: 'Position', field: 'position_name' },
            { label: 'Status PTKP', field: 'status_name' },
            { label: 'Start Join', field: 'employee_start_join' },
            { label: 'Join Date', field: 'employee_join' },
            { label: 'End Contract', field: 'employee_end_contract' },
        ]
    },
    {
        id: 4,
        name: 'Family Information',
        columns: [
            { label: 'No KK', field: 'employee_no_kk' },
            { label: 'Nama Ayah', field: 'employee_ayah' },
            { label: 'Nama Ibu', field: 'employee_ibu' },
            { label: 'Suami/Istri', field: 'employee_mate_name' },
            { label: 'NIK Suami/Istri', field: 'employee_mate_nik' },
            { label: 'Tgl Lahir Suami/Istri', field: 'employee_mate_birth_date' },
            { label: 'Nama Anak ke-1', field: 'employee_child_name_1' },
            { label: 'Nama Anak ke-2', field: 'employee_child_name_2' },
            { label: 'Nama Anak ke-3', field: 'employee_child_name_3' },
            { label: 'Nama Anak ke-4', field: 'employee_child_name_4' },
            { label: 'Nama Anak ke-5', field: 'employee_child_name_5' },
            { label: 'NIK Anak ke-1', field: 'employee_child_nik_1' },
            { label: 'NIK Anak ke-2', field: 'employee_child_nik_2' },
            { label: 'NIK Anak ke-3', field: 'employee_child_nik_3' },
            { label: 'NIK Anak ke-4', field: 'employee_child_nik_4' },
            { label: 'NIK Anak ke-5', field: 'employee_child_nik_5' },
            { label: 'Birthdate Anak ke-1', field: 'employee_child_birth_date_1' },
            { label: 'Birthdate Anak ke-2', field: 'employee_child_birth_date_2' },
            { label: 'Birthdate Anak ke-3', field: 'employee_child_birth_date_3' },
            { label: 'Birthdate Anak ke-4', field: 'employee_child_birth_date_4' },
            { label: 'Birthdate Anak ke-5', field: 'employee_child_birth_date_5' },
        ]
    },
    {
        id: 5,
        name: 'Study Information',
        columns: [
            { order: 43, label: 'Last Study', field: 'employee_last_study' },
            { order: 44, label: 'School/Univ. Name', field: 'employee_last_study_name' },
            { order: 45, label: 'Faculty', field: 'employee_last_faculty' },
            { order: 46, label: 'Last Graduation', field: 'employee_last_graduation' },
        ]
    },
    {
        id: 6,
        name: 'Payroll Information',
        columns: [
            { order: 47, label: 'Basic Salary', field: 'employee_basic_salary' },
            { order: 48, label: 'UMP', field: 'employee_ump' },
            { order: 49, label: 'Bank', field: 'bank_name' },
            { order: 50, label: 'Bank Account', field: 'bank_account_name' },
            { order: 51, label: 'Bank Account Number', field: 'bank_account_number' },
        ]
    }
];