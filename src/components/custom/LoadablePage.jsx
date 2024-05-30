import { Suspense } from 'react';
import Loader from './Loader';

const LoadablePage = (Component) => {
    const WrappedComponent = (props) => {

        return (
            <Suspense fallback={<Loader />}>
                <Component {...props} />
            </Suspense>
        );
    };

    WrappedComponent.displayName = `LoadablePage(${Component.displayName || Component.name || 'Component'})`;

    return WrappedComponent;
};

export default LoadablePage;
