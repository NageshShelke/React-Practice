import React, { useState } from "react";

const tabs = [
  { id: "home", label: "Home", content: "Welcome to the Home tab!" },
  { id: "profile", label: "Profile", content: "This is your Profile." },
  { id: "settings", label: "Settings", content: "Adjust your Settings here." },
];

const TabComponent = () => {
  const [activeTab, setActiveTab] = useState("home");

  return (
    
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
      
    
      <div className="mx-auto mt-20 w-full max-w-[720px] select-none rounded-[14px] bg-[#e6f0f3] px-10 py-[30px] font-sans text-[#1f3a3a] shadow-[0_6px_18px_rgba(0,0,0,0.1)]">
        
       
        <h1 className="mb-7 text-center text-[2.25rem] font-semibold tracking-[1.2px] text-[#134140]">
          Tab Switch Component
        </h1>

        <div className="mb-[30px] flex justify-center gap-[18px]">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-lg border-2 px-7 py-3 text-base font-semibold transition-all duration-300 ease-out 
                  ${
                    isActive
                      ? "border-[#0f5a56] bg-[#147b74] text-[#e6f0f3] shadow-[0_8px_20px_rgba(20,123,116,0.6)] -translate-y-[3px]"
                      : "border-transparent bg-white text-[#2c5d58] shadow-[0_3px_8px_rgba(47,79,79,0.07)] hover:-translate-y-[2px] hover:bg-[#a1d2ce] hover:text-[#134140] hover:shadow-[0_6px_14px_rgba(47,79,79,0.12)]"
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mx-auto flex min-h-[100px] w-full select-text items-center justify-center rounded-xl bg-white px-7 py-9 text-center text-xl leading-relaxed text-[#1f3a3a] shadow-[0_6px_22px_rgba(0,0,0,0.08)]">
          {tabs.find((tab) => tab.id === activeTab)?.content}
        </div>

      </div>
    </div>
  );
};

export default TabComponent;
