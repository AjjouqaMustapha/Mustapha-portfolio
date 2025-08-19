import React from 'react'
import './Sidebar.css'
import logo from '../../assets/logo.svg'
import { useEffect, useState } from "react";

const Sidebar = () => {
  const [toggel, showMenu] = useState(false);

  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const handleScroll = () => {
      let scrollY = window.pageYOffset;

      sections.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 50; // margin correction
        const sectionId = current.getAttribute("id");

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <>
      <aside className={toggel ? "aside show-menu" : "aside"}>
        <a href="#home" className='nav__logo'>
          <img src={logo} alt="" />
        </a>

        <nav className='nav'>
          <div className='nav__menu'>
            <ul className='nav__list'>
              <li className='nav__item'>
                <a href="#home" className={`nav__link ${activeSection === "home" ? "active" : ""}`}>
                  <i className='icon-home'></i>
                </a>
              </li>
              <li className='nav__item'>
                <a href="#about" className={`nav__link ${activeSection === "about" ? "active" : ""}`}>
                  <i className="icon-user-following"></i>
                </a>
              </li>
              <li className='nav__item'>
                <a href="#services" className={`nav__link ${activeSection === "services" ? "active" : ""}`}>
                  <i className="icon-briefcase"></i>
                </a>
              </li>
              <li className='nav__item'>
                <a href="#resume" className={`nav__link ${activeSection === "resume" ? "active" : ""}`}>
                  <i className="icon-graduation"></i>
                </a>
              </li>
              <li className='nav__item'>
                <a href="#portfolio" className={`nav__link ${activeSection === "portfolio" ? "active" : ""}`}>
                  <i className="icon-layers"></i>
                </a>
              </li>
              <li className='nav__item'>
                <a href="#blog" className={`nav__link ${activeSection === "blog" ? "active" : ""}`}>
                  <i className="icon-note"></i>
                </a>
              </li>
              <li className='nav__item'>
                <a href="#contact" className={`nav__link ${activeSection === "contact" ? "active" : ""}`}>
                  <i className="icon-bubble"></i>
                </a>
              </li>
            </ul>
          </div>
        </nav>
        <div className='nav__footer'>
          <span className='copyright'>© 2025 - 3J9</span>
        </div>
      </aside>
      <div className={toggel ? "nav__toggel nav__toggel-open" : "nav__toggel"}  onClick={()=>showMenu(!toggel)}>
        <i className="icon-menu"></i>
      </div>
    </>

  )
}

export default Sidebar