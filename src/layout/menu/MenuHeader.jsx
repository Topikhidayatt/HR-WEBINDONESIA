import React, { Fragment, useEffect, useLayoutEffect } from "react";
import classNames from "classnames";
import { NavLink, useLocation } from "react-router-dom";
import { getParents } from "@utils/utils";

const MenuHeader = ({ data }) => {
  const location = useLocation();

  const currentLink = (selector) => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((item) => {
      const isActive = item.classList.contains("active");
      if (isActive) {
        const parents = getParents(item, `.nk-menu-main`, "nk-menu-item");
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

  const routeChange = () => {
    const selectors = document.querySelectorAll(".header-menu-link");
    selectors.forEach(() => {
      currentLink(`.header-menu-link`);
    });
  };

  useLayoutEffect(() => {
    routeChange();
  }, [location.pathname]);

  useEffect(() => {
    currentLink(`.header-menu-link`);
  }, []);

  return (
    <ul className={classNames({ "nk-menu nk-menu-main": true })}>
      {[].map((item, index) => (
        <li className={classNames({ "nk-menu-item": true, "has-sub": item.subMenu })} key={index}>
          {!item.subMenu ? (
            <NavLink to={item.link} className="nk-menu-link header-menu-link" target={item.newTab ? "_blank" : undefined} end>
              <span className="nk-menu-text">{item.text}</span>
              {item.badge && <span className="nk-menu-badge">{item.badge}</span>}
            </NavLink>
          ) : (
            <>
              <a href="#" className="nk-menu-link header-menu-link nk-menu-toggle">
                <span className="nk-menu-text">{item.text}</span>
                {item.badge && <span className="nk-menu-badge">{item.badge}</span>}
              </a>
              <ul className="nk-menu-sub">
                {item.subMenu.map((sItem, sIndex) => (
                  <Fragment key={sIndex}>
                    {sItem.heading ? (
                      <li className="nk-menu-heading">
                        <h6 className="overline-title text-primary">{sItem.heading}</h6>
                      </li>
                    ) : (
                      <li className={classNames({ "nk-menu-item": true, "has-sub": sItem.subMenu })}>
                        {!sItem.subMenu ? (
                          <NavLink to={sItem.link} className="nk-menu-link header-menu-link" target={sItem.newTab ? "_blank" : undefined} end>
                            <span className="nk-menu-text">{sItem.text}</span>
                            {sItem.badge && <span className="nk-menu-badge">{sItem.badge}</span>}
                          </NavLink>
                        ) : (
                          <>
                            <a href="#" className="nk-menu-link header-menu-link nk-menu-toggle">
                              <span className="nk-menu-text">{sItem.text}</span>
                              {sItem.badge && <span className="nk-menu-badge">{sItem.badge}</span>}
                            </a>
                            <ul className="nk-menu-sub">
                              {sItem.subMenu.map((s2Item, s2Index) => (
                                <li className={classNames({ "nk-menu-item": true, "has-sub": s2Item.subMenu })} key={s2Index}>
                                  {!s2Item.subMenu ? (
                                    <NavLink to={s2Item.link} className="nk-menu-link header-menu-link" target={s2Item.newTab ? "_blank" : undefined} end>
                                      <span className="nk-menu-text">{s2Item.text}</span>
                                      {s2Item.badge && <span className="nk-menu-badge">{s2Item.badge}</span>}
                                    </NavLink>
                                  ) : (
                                    <>
                                      <a href="#" className="nk-menu-link header-menu-link nk-menu-toggle">
                                        <span className="nk-menu-text">{s2Item.text}</span>
                                        {s2Item.badge && <span className="nk-menu-badge">{s2Item.badge}</span>}
                                      </a>
                                      <ul className="nk-menu-sub">
                                        {s2Item.subMenu.map((s3Item, s3Index) => (
                                          <li className="nk-menu-item" key={s3Index}>
                                            <NavLink to={s3Item.link} className="nk-menu-link header-menu-link" target={s3Item.newTab ? "_blank" : undefined} end>
                                              <span className="nk-menu-text">{s3Item.text}</span>
                                              {s3Item.badge && <span className="nk-menu-badge">{s3Item.badge}</span>}
                                            </NavLink>
                                          </li>
                                        ))}
                                      </ul>
                                    </>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </>
                        )}
                      </li>
                    )}
                  </Fragment>
                ))}
              </ul>
            </>
          )}
        </li>
      ))}
    </ul>
  );
};

export default MenuHeader;
