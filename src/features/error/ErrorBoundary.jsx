import React, { Component } from 'react';
import HelpDesk from '../../images/icons/help-desk.svg';
import { Block, BlockContent, Button, Icon } from "@components/Component";


class ErrorBoundary extends Component {
    state = { hasError: false };

    async componentDidCatch(error, errorInfo) {
        // console.log('error-path-componentDidCatch', this.state.hasError);
        // console.log('error-data', errorInfo);
        this.setState({ errorInfo: errorInfo });
        this.setState({ hasError: true });
    }

    render() {
        const onCloseClick = () => {
            this.setState({ hasError: false });
            this.props.onClose();

            setTimeout(async () => {
                if (this.props.data.errorPath == undefined) {
                    if (this.props.data.errorPath !== window.location.href) {
                        window.location.reload();
                    }
                }
            }, 1000);
        };

        if (this.state.hasError) {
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
                            <Button color="primary" size="lg" className="mt-2" onClick={onCloseClick}>
                                <Icon name="arrow-left" className="me-2" /> Back To Previous Page
                            </Button>
                        </div>
                    </BlockContent>
                </Block>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
