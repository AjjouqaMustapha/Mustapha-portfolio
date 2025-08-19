import React from 'react'
import './Testamonials.css'
import Image1 from '../../assets/avatar-1.svg'
import Image2 from '../../assets/avatar-2.svg'
import Image3 from '../../assets/avatar-3.svg'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const Data = [
  {
    id: 1,
    image: Image1,
    name: "John Doe",
    role: "Product Designer at Dribbble",
    comment:
      "I enjoy working with this theme and learned so much. The team makes the process fun and interesting. Good luck! 👍",
  },
  {
    id: 2,
    image: Image2,
    name: "Michael Brown",
    role: "Frontend Developer at Upwork",
    comment:
      "Great design and very flexible code. Everything works perfectly, and the support is amazing!",
  },
  {
    id: 3,
    image: Image3,
    name: "Sarah Smith",
    role: "CEO at StartupX",
    comment:
      "This template helped us launch our product much faster. Clean, modern, and easy to use.",
  },
];

function Testamonials() {
  return (
    <section className="testamonials section container" id="testamonials">
      <h2 className="section__title">Clients & Reviews</h2>

      <Swiper className="testamonials__container grid"

        modules={[Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        grabCursor={true}
        pagination={{ clickable: true }}
        
      >
        {Data.map(({ id, image, name, role, comment }) => (
          <SwiperSlide className="testimonial__item" key={id}>
            <div className='thumb'>
              <img src={image} alt={name} className="testimonial__img" />
            </div>
            <h3 className="testamonial__title">{name}</h3>
            <span className="testimonial__role">{role}</span>
            <p className="testimonial__comment">“{comment}”</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

export default Testamonials