import React, { Fragment, useEffect, useLayoutEffect } from "react";
import Icon from "@components/icon/Icon";
import classNames from "classnames";
import { NavLink, useLocation } from "react-router-dom";
import { slideUp, slideDown, getParents } from "@utils/utils";
import { useThemeUpdate } from "../provider/Theme";

const Menu = ({ data }) => {
  const themeUpdate = useThemeUpdate();
  const location = useLocation();

  const currentLink = (selector) => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((item) => {
      const activeRouterLink = item.classList.contains("active");
      if (activeRouterLink) {
        const parents = getParents(item, `.sidebar-menu`, "nk-menu-item");
        parents.forEach((parentElement) => {
          parentElement.classList.add("active", "current-page");
          const subItem = parentElement.querySelector(`.nk-menu-wrap`);
          if (subItem) {
            subItem.style.display = "block";
          }
        });
      } else {
        item.parentElement.classList.remove("active", "current-page");
      }
    });
  };

  const dropdownToggle = (element) => {
    const parent = element.parentElement;
    const nextElement = element.nextElementSibling;
    const speed = nextElement.children.length > 5 ? 400 + nextElement.children.length * 10 : 400;
    if (!parent.classList.contains("active")) {
      parent.classList.add("active");
      slideDown(nextElement, speed);
    } else {
      parent.classList.remove("active");
      slideUp(nextElement, speed);
    }
  };

  const closeSiblings = (element) => {
    const parent = element.parentElement;
    const siblings = parent.parentElement.children;
    Array.from(siblings).forEach((item) => {
      if (item !== parent) {
        item.classList.remove("active");
        if (item.classList.contains("has-sub")) {
          const subItems = item.querySelectorAll(`.nk-menu-wrap`);
          subItems.forEach((child) => {
            child.parentElement.classList.remove("active");
            slideUp(child, 400);
          });
        }
      }
    });
  };

  const menuToggle = (event) => {
    event.preventDefault();
    const item = event.target.closest(`.nk-menu-toggle`);
    if (!item) return;
    dropdownToggle(item);
    closeSiblings(item);
  };

  const routeChange = () => {
    const selectors = document.querySelectorAll(".sidebar-menu-link");
    selectors.forEach((item) => {
      if (item.classList.contains("active")) {
        closeSiblings(item);
        item.parentElement.classList.add("active");
      } else {
        item.parentElement.classList.remove("active");
        currentLink(`.sidebar-menu-link`);
      }
    });
  };

  useLayoutEffect(() => {
    routeChange();
    if (themeUpdate?.sidebarHide) {
      themeUpdate.sidebarHide();
    }
  }, [location.pathname]);

  useEffect(() => {
    currentLink(`.sidebar-menu-link`);
  }, []);

  return (
    <ul className="nk-menu sidebar-menu">
      {data.map((item, index) => (
        <Fragment key={index}>
          {item.heading ? (
            <li className="nk-menu-heading">
              <h6 className="overline-title text-primary-alt">{item.heading}</h6>
            </li>
          ) : (
            <li className={classNames({ "nk-menu-item": true, "has-sub": item.subMenu && item.subMenu.length })}>
              {!item.subMenu || item.subMenu.length === 0 ? (
                <NavLink
                  to={item.link}
                  className="nk-menu-link sidebar-menu-link"
                  target={item.newTab ? "_blank" : undefined}
                  end
                >
                  {item.icon ? (
                    <span className="nk-menu-icon">
                      <Icon name={item.icon} />
                    </span>
                  ) : null}
                  <span className="nk-menu-text">{item.text}</span>
                  {item.badge && <span className="nk-menu-badge">{item.badge}</span>}
                </NavLink>
              ) : (
                <>
                  <a href="#" className="nk-menu-link sidebar-menu-link nk-menu-toggle" onClick={menuToggle}>
                    {item.icon ? (
                      <span className="nk-menu-icon">
                        <Icon name={item.icon} />
                      </span>
                    ) : null}
                    <span className="nk-menu-text">{item.text}</span>
                    {item.badge && <span className="nk-menu-badge">{item.badge}</span>}
                  </a>
                  <div className="nk-menu-wrap">
                    <ul className="nk-menu-sub">
                      {item.subMenu.map((subItem, subIndex) => (
                        <li
                          className={classNames({
                            "nk-menu-item": true,
                            "has-sub": subItem.subMenu && subItem.subMenu.length,
                          })}
                          key={subIndex}
                        >
                          {!subItem.subMenu || subItem.subMenu.length === 0 ? (
                            <NavLink
                              to={subItem.link}
                              className="nk-menu-link sidebar-menu-link"
                              target={subItem.newTab ? "_blank" : undefined}
                              end
                            >
                              {subItem.icon ? (
                                <span className="nk-menu-icon">
                                  <Icon name={subItem.icon} />
                                </span>
                              ) : null}
                              <span className="nk-menu-text">{subItem.text}</span>
                              {subItem.badge && <span className="nk-menu-badge">{subItem.badge}</span>}
                            </NavLink>
                          ) : (
                            <>
                              <a href="#" className="nk-menu-link sidebar-menu-link nk-menu-toggle" onClick={menuToggle}>
                                {subItem.icon ? (
                                  <span className="nk-menu-icon">
                                    <Icon name={subItem.icon} />
                                  </span>
                                ) : null}
                                <span className="nk-menu-text">{subItem.text}</span>
                                {subItem.badge && <span className="nk-menu-badge">{subItem.badge}</span>}
                              </a>
                              <div className="nk-menu-wrap">
                                <ul className="nk-menu-sub">
                                  {subItem.subMenu.map((subChild, subChildIndex) => (
                                    <li
                                      className={classNames({
                                        "nk-menu-item": true,
                                        "has-sub": subChild.subMenu && subChild.subMenu.length,
                                      })}
                                      key={subChildIndex}
                                    >
                                      {!subChild.subMenu || subChild.subMenu.length === 0 ? (
                                        <NavLink
                                          to={subChild.link}
                                          className="nk-menu-link sidebar-menu-link"
                                          target={subChild.newTab ? "_blank" : undefined}
                                          end
                                        >
                                          {subChild.icon ? (
                                            <span className="nk-menu-icon">
                                              <Icon name={subChild.icon} />
                                            </span>
                                          ) : null}
                                          <span className="nk-menu-text">{subChild.text}</span>
                                          {subChild.badge && <span className="nk-menu-badge">{subChild.badge}</span>}
                                        </NavLink>
                                      ) : (
                                        <>
                                          <a
                                            href="#"
                                            className="nk-menu-link sidebar-menu-link nk-menu-toggle"
                                            onClick={menuToggle}
                                          >
                                            {subChild.icon ? (
                                              <span className="nk-menu-icon">
                                                <Icon name={subChild.icon} />
                                              </span>
                                            ) : null}
                                            <span className="nk-menu-text">{subChild.text}</span>
                                            {subChild.badge && <span className="nk-menu-badge">{subChild.badge}</span>}
                                          </a>
                                          <div className="nk-menu-wrap">
                                            <ul className="nk-menu-sub">
                                              {subChild.subMenu.map((lastItem, lastIndex) => (
                                                <li className="nk-menu-item" key={lastIndex}>
                                                  <NavLink
                                                    to={lastItem.link}
                                                    className="nk-menu-link sidebar-menu-link"
                                                    target={lastItem.newTab ? "_blank" : undefined}
                                                    end
                                                  >
                                                    {lastItem.icon ? (
                                                      <span className="nk-menu-icon">
                                                        <Icon name={lastItem.icon} />
                                                      </span>
                                                    ) : null}
                                                    <span className="nk-menu-text">{lastItem.text}</span>
                                                    {lastItem.badge && (
                                                      <span className="nk-menu-badge">{lastItem.badge}</span>
                                                    )}
                                                  </NavLink>
                                                </li>
                                              ))}
                                            </ul>
                                          </div>
                                        </>
                                      )}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </li>
          )}
        </Fragment>
      ))}
    </ul>
  );
};

export default Menu;
