import { Suspense } from 'react';

import { Spinner } from 'reactstrap';

const Loadable = (Component) => {
    const WrappedComponent = (props) => (
        <Suspense fallback={<Spinner />}>
            <Component {...props} />
        </Suspense>
    );

    WrappedComponent.displayName = `Loadable(${Component.displayName || Component.name || 'Component'})`;

    return WrappedComponent;
};

export default Loadable;
