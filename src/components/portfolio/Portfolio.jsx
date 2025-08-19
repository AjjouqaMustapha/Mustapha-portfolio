import React, { useState } from 'react'
import './Portfolio.css'
import Menu from './Menu'
import { motion, AnimatePresence } from "motion/react"

const Portfolio = () => {
  const [items, setItems] = useState(Menu);
  const [activeFilter, setActiveFilter] = useState("all");

  const filterItem = (categoryItem) => {

    const updateItems = Menu.filter((curElem) => {
      if (categoryItem === "all") {
        setActiveFilter("all");
        return curElem
      } else {
        setActiveFilter(categoryItem);
        return curElem.category === categoryItem;
      }
    })
    setItems(updateItems);
  }
  return (
    <section className="Work section container" id="portfolio">
      <h2 className='section__title'>My Portfolio</h2>

      <div className="work__filters">
        <span className={`work__item ${activeFilter === "all" ? "active" : ""}`} onClick={() => filterItem("all")}>Evrything</span>
        <span className={`work__item ${activeFilter === "HtmlCss" ? "active" : ""}`} onClick={() => filterItem("HtmlCss")}>Html & Css</span>
        <span className={`work__item ${activeFilter === "React" ? "active" : ""}`} onClick={() => filterItem("React")}>React Js</span>
        <span className={`work__item ${activeFilter === "laravel" ? "active" : ""}`} onClick={() => filterItem("laravel")}>Laravel</span>
        <span className={`work__item ${activeFilter === "Design" ? "active" : ""}`} onClick={() => filterItem("Design")}>Design</span>
      </div>

      <div className="work__container grid">

        {items.map((elem) => {
          const { id, image, title, category } = elem;
          return (
            <motion.div
              className="work__card"
              key={id}
              style={{ overflow: "hidden"}}
              layout
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="work__thumbnail">
                <img src={image} alt="" className="work__img" />
                <div className="work__mask"></div>
              </div>
              <span className="work__category">{category}</span>
              <h3 className="work__title">{title}</h3>
              <a href="#" className="work__button">
                <i className="icon-link work__button-icon"></i>
              </a>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

export default Portfolio