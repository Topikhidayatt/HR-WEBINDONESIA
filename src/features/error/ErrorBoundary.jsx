import React, { useState, useEffect } from 'react';
import HelpDesk from '../../images/icons/help-desk.svg';
import { useNavigate } from "react-router-dom";
import { Block, BlockContent, Button, Icon } from "@components/Component";

const ErrorBoundary = ({ children }) => {
    const [hasError, setHasError] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const handleError = (error, errorInfo) => {
            console.error("Error caught in ErrorBoundary:", error, errorInfo);
            setHasError(true);
        };

        const errorHandler = (error, errorInfo) => {
            console.log(error, errorInfo);
            handleError(error, errorInfo);
        };

        window.addEventListener("error", errorHandler);
        window.addEventListener("unhandledrejection", errorHandler);

        return () => {
            window.removeEventListener("error", errorHandler);
            window.removeEventListener("unhandledrejection", errorHandler);
        };
    }, []);

    if (hasError) {
        return (
            <Block className="nk-block-middle wide-md mx-auto mt-5">
                <BlockContent className="nk-error-ld text-center">
                    <img className="nk-error-gfx" src={HelpDesk} alt="error" style={{ width: '20em' }} />
                    <div className="wide-xs mx-auto">
                        <h3 className="nk-error-title">Oops! Why you’re here?</h3>
                        <p className="nk-error-text">
                            We are very sorry for inconvenience. It looks like you’re try to access a page that either has been
                            deleted or never existed.
                        </p>
                        <Button color="primary" size="lg" className="mt-2" onClick={() => navigate(-1)}>
                            <Icon name="arrow-left" className="me-2" /> Back To Previous Page
                        </Button>
                    </div>
                </BlockContent>
            </Block>
        );
    }

    return children;
};

export default ErrorBoundary;
