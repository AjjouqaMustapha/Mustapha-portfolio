import React from 'react'

function AboutBox() {
    // Placeholder data for the AboutBox component
    const aboutData = [
        {
            id:1,
            title: 'Experience',
            subtitle: '3+ years',
            icon: 'icon-fire about__icon'
        },
        {
            id:2,
            title: 'Projects completed',
            subtitle: '50+',
            icon: 'icon-graph about__icon'
        },
        {
            id:3,
            title: 'Clients',
            subtitle: '50+',
            icon: 'icon-people about__icon'
        },
        {
            id:4,
            title: 'Awards',
            subtitle: '5+',
            icon: 'icon-trophy about__icon'
        }
    ];
  return (
    <div className="about__boxes grid">
        {aboutData.map((item, index) => (
            <div className="about__box" key={item.id}>
                <i className={item.icon}></i>
                <div>
                    <h3 className="about__title">{item.subtitle}</h3>
                    <span className='about__subtitle'>{item.title}</span>
                </div>
            </div>
        ))}
    </div>
  )
}

export default AboutBox