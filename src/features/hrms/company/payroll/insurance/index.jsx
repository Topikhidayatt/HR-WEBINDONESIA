import { useEffect, useState } from 'react';

import CustomInsurance from './custom';
import DefaultInsurance from './default';

const Insurance = ({ id }) => {
    const [reload, setReload] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            if (reload) {
                setReload(false);
            }
        }, 1000);
    }, [reload]);

    return (<>
        <DefaultInsurance id={id} reload={reload} setReload={setReload} />
        <CustomInsurance id={id} reload={reload} />
    </>)
}

export default Insurance;