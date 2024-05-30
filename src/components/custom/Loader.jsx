import React, { useState, useEffect } from 'react';
import { Progress } from 'reactstrap';
import Content from '../../layout/content/Content';

// ==============================|| Loader ||============================== //

const Loader = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prevProgress) => {
                if (prevProgress >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prevProgress + 1;
            });
        }, 100); // Adjust the time interval as needed

        return () => {
            clearInterval(interval);
        };
    }, []);

    return (
        <Content>
            <div style={{ position: 'absolute', top: '0', left: '0', width: '100%' }} className="asu kon!">
                <Progress color="info" value={progress} />
            </div>
        </Content>
    );
};

export default Loader;