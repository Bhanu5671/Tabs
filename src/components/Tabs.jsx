import React, { createContext, useContext, useState } from 'react'
import '../styles/tabs.css'

const TabContext = createContext()

export default function Tabs({ children }) {
    const [activeTab, setActiveTab] = useState("home")

    return (
        <TabContext.Provider value={{ activeTab, setActiveTab }}>
            <div className="tabs-container">
                {children}
            </div>
        </TabContext.Provider>
    )
}

export { TabContext };

Tabs.TabList = function TabList({ children }) {
    return (
        <div className="tab-list">
            {children}
        </div>
    )
}

Tabs.Tab = function Tab({ children, id, icon }) {
    const { activeTab, setActiveTab } = useContext(TabContext)
    return (
        <button 
            className={`tab-button ${activeTab === id ? 'active' : ''}`}
            onClick={() => setActiveTab(id)}
            aria-selected={activeTab === id}
        >
            {icon && <span className="tab-icon">{icon}</span>}
            <span className="tab-label">{children}</span>
        </button>
    )
}

Tabs.Panel = function Panel({ children, id }) {
    const { activeTab } = useContext(TabContext)
    return (
        <div 
            className={`tab-panel ${activeTab === id ? 'active' : ''}`}
            role="tabpanel"
        >
            {activeTab === id && children}
        </div>
    )
}
