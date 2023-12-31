import React, { useEffect, useState } from "react";

import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { Alert, Form, Spinner } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";

import AuthFooter from "./AuthFooter";
import Logo from "../../images/logo.png";
import Head from "../../layout/head/Head";
import { useLoginMutation } from "./authApi";
import LogoDark from "../../images/logo-dark.png";
import defaultMenu from "../../layout/menu/MenuData";
import { setRoleMenu } from "../../store/reducers/theme";
import clientMenu from "../../layout/menu/clientMenu";
import regionalMenu from "../../layout/menu/regionalMenu";
import { selectCurrentToken, setCredentials } from "../../store/reducers/authSlice";
import { Block, BlockContent, BlockDes, BlockHead, BlockTitle, Button, Icon, PreviewCard } from "../../components/Component";

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate();
  const hasToken = useSelector(selectCurrentToken);

  const [login, { isLoading }] = useLoginMutation();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [errorVal, setError] = useState("");

  useEffect(() => {
    if (hasToken) {
      navigate('/dashboard', { replace: true });
    }
  }, [hasToken]);

  const onFormSubmit = async (formData) => {
    try {
      const results = await login({ username: formData.name, password: formData.passcode }).unwrap();

      // ? Set Role Menu
      if (results.data.user.user_type == 'company') {
        dispatch(setRoleMenu(clientMenu));
      } else if (results.data.user.user_type == 'branch') {
        dispatch(setRoleMenu(regionalMenu));
      } else {
        dispatch(setRoleMenu(defaultMenu));
      }

      dispatch(setCredentials(results.data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.data.message);
    }
  };

  const { register, handleSubmit, formState: { errors } } = useForm();

  return <>
    <Head title="Login" />
    <Block className="nk-block-middle nk-auth-body  wide-xs">
      <div className="brand-logo pb-4 text-center">
        <Link to={import.meta.env.VITE_PUBLIC_URL + "/"} className="logo-link">
          <img className="logo-light logo-img logo-img-lg" src={Logo} alt="logo" />
          <img className="logo-dark logo-img logo-img-lg" src={LogoDark} alt="logo-dark" />
        </Link>
      </div>

      <PreviewCard className="card-bordered" bodyClass="card-inner-lg">
        <BlockHead>
          <BlockContent>
            <BlockTitle tag="h4">Sign-In</BlockTitle>
            <BlockDes>
              <p>Access Dashlite using your email and passcode.</p>
            </BlockDes>
          </BlockContent>
        </BlockHead>
        {errorVal && (
          <div className="mb-3">
            <Alert color="danger" className="alert-icon">
              <Icon name="alert-circle" /> {errorVal}
            </Alert>
          </div>
        )}
        <Form className="is-alter" onSubmit={handleSubmit(onFormSubmit)}>
          <div className="form-group">
            <div className="form-label-group">
              <label className="form-label" htmlFor="default-01">
                Email or Username
              </label>
            </div>
            <div className="form-control-wrap">
              <input
                type="text"
                id="default-01"
                {...register('name', { required: "This field is required" })}
                defaultValue=""
                placeholder="Enter your email address or username"
                className="form-control-lg form-control" />
              {errors.name && <span className="invalid">{errors.name.message}</span>}
            </div>
          </div>
          <div className="form-group">
            <div className="form-label-group">
              <label className="form-label" htmlFor="password">
                Passcode
              </label>
              <Link className="link link-primary link-sm" to={`${import.meta.env.VITE_PUBLIC_URL}/auth-reset`}>
                Forgot Code?
              </Link>
            </div>
            <div className="form-control-wrap">
              <a
                href="#password"
                onClick={(ev) => {
                  ev.preventDefault();
                  setIsPasswordVisible(!isPasswordVisible);
                }}
                className={`form-icon lg form-icon-right passcode-switch ${isPasswordVisible ? "is-hidden" : "is-shown"}`}
              >
                <Icon name="eye" className="passcode-icon icon-show"></Icon>

                <Icon name="eye-off" className="passcode-icon icon-hide"></Icon>
              </a>
              <input
                type={isPasswordVisible ? "text" : "password"}
                id="password"
                {...register('passcode', { required: "This field is required" })}
                defaultValue=""
                placeholder="Enter your passcode"
                className={`form-control-lg form-control ${isPasswordVisible ? "is-hidden" : "is-shown"}`} />
              {errors.passcode && <span className="invalid">{errors.passcode.message}</span>}
            </div>
          </div>
          <div className="form-group">
            <Button size="lg" className="btn-block" type="submit" color="primary">
              {isLoading ? <Spinner size="sm" color="light" /> : "Sign in"}
            </Button>
          </div>
        </Form>
      </PreviewCard>
    </Block>
    <AuthFooter />
  </>;
};
export default Login;
