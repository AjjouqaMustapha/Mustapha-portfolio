import React from 'react'
import './Services.css'
import ImageService1 from '../../assets/service-1.svg'
import ImageService2 from '../../assets/service-2.svg'
import ImageService3 from '../../assets/service-3.svg'
import ImageService4 from '../../assets/service-4.svg'



const data = [
  {
    id:1,
    image:ImageService1,
    title: "Web Development",
    description: "Building responsive and dynamic websites using modern frameworks.",
    icon: "🌐",
  },
  {
    id:2,
    image:ImageService2,
    title: "UI/UX Design",
    description: "Designing user-friendly interfaces with a focus on great user experience.",
  },
  {
    id:3,
    image:ImageService3,
    title: "Graphic Design",
    description: "Creating logos, flyers, and visual identities for brands.",
  },
  {
    id:4,
    image:ImageService4,
    title: "SEO Optimization",
    description: "Improving website ranking and visibility on search engines.",
  },
];


const Services = () => {
  return (
    <section className="services container section" id='services'>
      <h2 className="section__title">Services</h2>
      <div className="services_container grid">
        {
          data.map(({id,image,title,description})=>{
            return (
            <div className="services__card" key={id}>
              <img src={image} className="services__img" />
              <h3 className="services__title">{title}</h3>
              <p className='services__description'>
                {description}
              </p>
            </div>
          )})
        }
      </div>


    </section>
  )
}

export default Services
