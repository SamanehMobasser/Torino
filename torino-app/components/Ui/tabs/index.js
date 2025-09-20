"use client";

import { createContext, useContext, useState } from "react";

// Context برای مدیریت تب فعال
const TabsContext = createContext();

export function Tabs({ value, onValueChange, children, className }) {
  const [activeTab, setActiveTab] = useState(value || null);

  const handleChange = (tab) => {
    setActiveTab(tab);
    if (onValueChange) onValueChange(tab);
  };

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab: handleChange }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ children, className }) {
  return <div className={`flex ${className}`}>{children}</div>;
}

export function TabsTrigger({ value, children, className }) {
  const { activeTab, setActiveTab } = useContext(TabsContext);

  const isActive = activeTab === value;

  return (
    <button
      onClick={() => setActiveTab(value)}
      className={`flex-1 text-center p-2 px-4 md:p-3 rounded-md transition 
        ${
          isActive
            ? "border-b-2 border-[#28A745] text-[#28A745] font-bold"
            : "text-[#282828] hover:bg-gray-100"
        } 
        ${className || ""}`}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children, className }) {
  const { activeTab } = useContext(TabsContext);
  if (activeTab !== value) return null;

  return <div className={className}>{children}</div>;
}
