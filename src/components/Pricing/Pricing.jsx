import React from 'react'
import './Pricing.css'
import Image1 from '../../assets/price-1.svg'
import Image2 from '../../assets/price-2.svg'
import Image3 from '../../assets/price-3.svg'

function Pricing() {
  return (
    <section className="pricing section container" id="pricing">
      <h2 className="section__title">Pricing Plans</h2>

      <div className="pricing__container grid">
        <div className="pricing__item">
          <img src={Image1} alt="Basic Plan" className="pricing__image" />
          <h3 className="pricing__plan">Basic</h3>
          <p className="pricing__title">Perfect for starters</p>
          <p className="pricing__support">Includes: Statics Website + Basic Support</p>
          <h3 className="price"><em>$</em>9 <span>/Month</span></h3>
          <a href="#" className="btn">Get Started</a>
        </div>

        <div className="pricing__item best">
          <span className='badge'>Recommended</span>
          <img src={Image2} alt="Standard Plan" className="pricing__image" />
          <h3 className="pricing__plan">Standard</h3>
          <p className="pricing__title">For growing businesses</p>
          <p className="pricing__support">Includes: Website + SEO + Priority Support</p>
          <h3 className="price"><em>$</em>20 <span>/Month</span></h3>
          <a href="#" className="btn">Get Started</a>
        </div>

        <div className="pricing__item">
          <img src={Image3} alt="Premium Plan" className="pricing__image" />
          <h3 className="pricing__plan">Premium</h3>
          <p className="pricing__title">Best for professionals</p>
          <p className="pricing__support">Includes: Website + SEO + Marketing + 24/7 Support</p>
          <h3 className="price"><em>$</em>59 <span>/Month</span></h3>
          <a href="#" className="btn">Get Started</a>
        </div>
      </div>
    </section>
  )
}

export default Pricing