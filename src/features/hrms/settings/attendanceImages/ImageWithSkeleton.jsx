import React, { useEffect, useState } from 'react';

import Skeleton from "react-loading-skeleton";

import 'react-loading-skeleton/dist/skeleton.css'

const ImageWithSkeleton = ({ src }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const img = new Image();
        img.src = src;
        img.onload = () => setIsLoaded(true);
    }, [src]);

    return (
        <>
            <div className="nk-file-image-type">
                {isLoaded ? (
                    <img src={src} alt="loaded content" />
                ) : (
                    <Skeleton />
                )}
            </div>
        </>
    );
};

export default ImageWithSkeleton;
