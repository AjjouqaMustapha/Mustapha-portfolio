import React from 'react'
import './About.css'
import AboutImg from '../../assets/avatar-2.svg'
import AboutBox from './AboutBox'

const skills = [
  { id:1, name: 'HTML', percentage: '90%' },
  { id:2,name: 'CSS', percentage: '90%' },
  { id:3,name: 'JavaScript', percentage: '60%' },
  { id:4,name: 'React', percentage: '75%' },
  { id:5,name: 'SQL', percentage: '65%' },
  { id:6,name: 'Laravel', percentage: '70%' },
];
const About = () => {
  //skills data
  return (
    <section className="about container section" id='about'>
      <h2 className="section__title">
        About Me
      </h2>
      <div className="about__container grid">
        <img src={AboutImg} alt="" className='about__img'/>

        <div className="about__data grid">
          <div className="about__info">
            <p className="about__description">
              I am a front and back-end developer with a passion for creating dynamic and responsive web applications. I have experience in various technologies including React, Lravel, and SQL. My goal is to build user-friendly interfaces and efficient back-end systems that enhance user experience.
            </p>
            <a href="" className="btn">
              Download CV
            </a>
          </div>
          <div className="about__skills grid">
            {skills.map((skill) => (
              <div className="skills__data" key={skill.id}>
                <div className="skills__title">
                  <h3 className="skills__name">
                    {skill.name}
                  </h3>
                  <span className="skills__number">
                    {skill.percentage}
                  </span>
                </div>
                <div className="skills__bar">
                  <span className="skills__percentage skills__html" style={{ width: skill.percentage }}></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AboutBox />
    </section>
  )
}

export default About