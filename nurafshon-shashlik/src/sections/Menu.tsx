import { useState } from 'react'
import './Menu.css'
import { menuData } from '../data/menuData'

export default function Menu() {
  const [activeTab, setActiveTab] = useState(menuData[0].id)

  const activeCategory = menuData.find((cat) => cat.id === activeTab)

  return (
    <section id="menu" className="menu">
      <div className="menu-inner">
        <div className="menu-head">
          <div className="menu-eyebrow">Taomlar ro'yxati</div>
          <h2>Bizning menyu</h2>
          <p>
            Eng sara mahsulotlardan tayyorlangan milliy taomlar — har kuni
            yangi va issiq holda stolingizga.
          </p>
        </div>

        <div className="menu-tabs">
          {menuData.map((cat) => (
            <button
              key={cat.id}
              className={`menu-tab ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {activeCategory?.items.map((item) => (
            <div className="menu-item" key={item.name}>
              <div>
                <div className="menu-item-name">{item.name}</div>
                <div className="menu-item-desc">{item.desc}</div>
              </div>
              <div className="menu-item-price">{item.price}</div>
            </div>
          ))}
        </div>

        <p className="menu-note">
          * Narxlar taxminiy bo'lib, o'zingiznikiga almashtirishingiz mumkin.
        </p>
      </div>
    </section>
  )
}