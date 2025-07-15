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
            className={`position-relative border border-secondary me-2 rounded  ${className}`}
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