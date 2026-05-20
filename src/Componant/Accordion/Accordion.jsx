import React, { useState } from "react";
import data from "./data";

const Accordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="flex items-center justify-center h-screen w-screen">
      <div className="flex flex-col gap-5 w-xl">
        {data.map((d, index) => {
          return (
            <>
              <h1 className="bg-amber-50 p-5"
                onClick={() => setOpenIndex(openIndex == index ? null : index)}
              >
                {d.title}
              </h1>
              {openIndex == index && <article>{d.content}</article>}
            </>
          );
        })}
      </div>
    </div>
  );
};

export default Accordion;
