const AttachmentPreview = ({ file, className = '', onDelete }) => {
    const isFileObject = file instanceof File;
    const fileUrl = isFileObject ? URL.createObjectURL(file) : file;
    const filename = (isFileObject ? file.name : file).toLowerCase();

    const getAttachmentIcon = () => {
        if (filename.endsWith('.pdf')) {
            return (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72">
                    <path fill="#f26b6b" d="M50 61H22a6 6 0 01-6-6V22l9-11h25a6 6 0 016 6v38a6 6 0 01-6 6z" />
                    <path fill="#f4c9c9" d="M25 20.556A1.444 1.444 0 0123.556 22H16l9-11z" />
                    <path
                        fill="#fff"
                        d="M46.334 44.538a4.326 4.326 0 00-2.528-1.429 22.436 22.436 0 00-4.561-.383 19.356 19.356 0 01-3.425-4.772 56.508 56.508 0 001.375-6.086 2.339 2.339 0 00-.462-1.845 1.943 1.943 0 00-1.516-.753h-.001a1.685 1.685 0 00-1.39.697c-1.149 1.526-.363 5.219-.194 5.946a12.612 12.612 0 00.724 2.147 33.322 33.322 0 01-2.49 6.106 20.347 20.347 0 00-5.979 3.44 2.568 2.568 0 00-.886 1.827 1.802 1.802 0 00.634 1.306 2.061 2.061 0 001.395.531 2.244 2.244 0 001.459-.546 20.068 20.068 0 004.29-5.357 20.838 20.838 0 015.938-1.186 33.75 33.75 0 004.243 3.605 2.64 2.64 0 003.416-.236 2.08 2.08 0 00-.042-3.012z"
                    />
                </svg>
            );
        }

        if (filename.endsWith('.xls') || filename.endsWith('.xlsx')) {
            return (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72">
                    <path fill="#36c684" d="M50 61H22a6 6 0 01-6-6V22l9-11h25a6 6 0 016 6v38a6 6 0 01-6 6z" />
                    <path fill="#95e5bd" d="M25 20.556A1.444 1.444 0 0123.556 22H16l9-11z" />
                    <path
                        fill="#fff"
                        d="M42 31H30a3.003 3.003 0 00-3 3v11a3.003 3.003 0 003 3h12a3.003 3.003 0 003-3V34a3.003 3.003 0 00-3-3zm-13 7h6v3h-6zm8 0h6v3h-6zm6-4v2h-6v-3h5a1.001 1.001 0 011 1zm-13-1h5v3h-6v-2a1.001 1.001 0 011-1zm-1 12v-2h6v3h-5a1.001 1.001 0 01-1-1zm13 1h-5v-3h6v2a1.001 1.001 0 01-1 1z"
                    />
                </svg>
            );
        }

        if (filename.endsWith('.doc') || filename.endsWith('.docx')) {
            return (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72">
                    <path fill="#599def" d="M50 61H22a6 6 0 01-6-6V22l9-11h25a6 6 0 016 6v38a6 6 0 01-6 6z" />
                    <path fill="#c2e1ff" d="M25 20.556A1.444 1.444 0 0123.556 22H16l9-11z" />
                    <rect width="18" height="2" x="27" y="31" fill="#fff" rx="1" ry="1" />
                    <rect width="18" height="2" x="27" y="36" fill="#fff" rx="1" ry="1" />
                    <rect width="18" height="2" x="27" y="41" fill="#fff" rx="1" ry="1" />
                    <rect width="12" height="2" x="27" y="46" fill="#fff" rx="1" ry="1" />
                </svg>
            );
        }

        // PPT
        if (filename.endsWith('.ppt') || filename.endsWith('.pptx')) {
            return (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72">
                    <path d="M50,61H22a6,6,0,0,1-6-6V22l9-11H50a6,6,0,0,1,6,6V55A6,6,0,0,1,50,61Z" fill="#f25168" />
                    <path d="M25,20.556A1.444,1.444,0,0,1,23.556,22H16l9-11h0Z" fill="#ff9fb6" />
                    <path d="M44.1405,46H27.8595A1.86,1.86,0,0,1,26,44.1405V34.8595A1.86,1.86,0,0,1,27.8595,33H44.14A1.86,1.86,0,0,1,46,34.86v9.2808A1.86,1.86,0,0,1,44.1405,46ZM29.1454,44H42.8546A1.1454,1.1454,0,0,0,44,42.8546V36.1454A1.1454,1.1454,0,0,0,42.8546,35H29.1454A1.1454,1.1454,0,0,0,28,36.1454v6.7093A1.1454,1.1454,0,0,0,29.1454,44Z" fill="#fff" />
                    <path d="M36.4218,34.268a.7112.7112,0,0,1-.5048-.2093l-2.1431-2.1428a.7143.7143,0,0,1,1.01-1.01l2.1428,2.1431a.7142.7142,0,0,1-.5051,1.2192Z" fill="#fff" />
                    <path d="M36.4218,34.268a.7142.7142,0,0,1-.5048-1.2192L38.06,30.9057a.7141.7141,0,0,1,1.01,1.01l-2.1426,2.1428A.7113.7113,0,0,1,36.4218,34.268Z" fill="#fff" />
                    <path d="M32.1356,49.268a.7054.7054,0,0,1-.3665-.102.7145.7145,0,0,1-.2451-.98l2.1431-3.5713a.7142.7142,0,0,1,1.2247.735l-2.1426,3.5711A.7144.7144,0,0,1,32.1356,49.268Z" fill="#fff" />
                    <path d="M40.7083,49.268a.7138.7138,0,0,1-.6129-.3463L37.9526,45.35a.7143.7143,0,0,1,1.225-.735L41.32,48.1866a.7137.7137,0,0,1-.6121,1.0814Z" fill="#fff" />
                    <path d="M35.12,37H30.9a.5007.5007,0,1,1,0-1h4.22a.5007.5007,0,1,1,0,1Z" fill="#fff" />
                    <path d="M41.9758,43H37.5471a.5056.5056,0,1,1,0-1.0065h4.4286a.5056.5056,0,1,1,0,1.0065Z" fill="#fff" />
                    <path d="M38.14,40H33.9775a.5.5,0,1,1,0-1H38.14a.5.5,0,1,1,0,1Z" fill="#fff" />
                </svg>
            );
        }


        return (
            <img
                src={fileUrl}
                alt="Attachment Preview"
                className="w-100 h-100 object-fit-cover"
            />
        );
    };

    const handleClick = () => {
        window.open(fileUrl, '_blank');
    };

    const handleDelete = (e) => {
        e.stopPropagation();
        onDelete?.();
    };

    return (
        <div
            className={`position-relative rounded ${className}`}
            style={{ width: '6rem', height: '6rem', cursor: 'pointer', position: 'relative' }}
            onClick={handleClick}
        >
            {getAttachmentIcon()}

            {onDelete && (
                <button
                    type="button"
                    onClick={handleDelete}
                    className="btn btn-sm btn-danger p-0 position-absolute d-flex align-items-center justify-content-center"
                    style={{
                        top: '-0.4rem',
                        right: '-0.4rem',
                        width: '1.5rem',
                        height: '1.5rem',
                        borderRadius: '100%',
                        fontSize: '0.75rem',
                        lineHeight: 1,
                        zIndex: 2,
                    }}
                    title="Hapus"
                >
                    x
                </button>
            )}
        </div>
    );
};

export default AttachmentPreview;