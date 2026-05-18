import React, { useEffect, useState } from "react";

const Pegination = () => {
  const [data, setData] = useState([]);
  const [currentpage, setCurrentPage] = useState(1)

  const Total_page = data.length / 10;
  const pagearr = [...Array(Total_page)];

  console.log("curentpage", currentpage);

  const fetchData = async () => {
    const response = await fetch("https://dummyjson.com/products");
    const result = await response.json();
    setData(result.products);
  };

  useEffect(() => {
    fetchData();
  }, []);

   const start = currentpage * 10 - 10
   const end = currentpage * 10

  return (
    <div className=" h-screen w-screen">
      <div className="flex flex-wrap">
        {data.slice(start,end).map((product) => {
          return (
            <div className="min-h-60 w-60 m-5 border-1" key={product.id}>
              <div className="img h-40 mt-5 flex item-center justify-center">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="h-30"
                />
              </div>
              <p className="mt-5 text-center">
                {product.title}
              </p>
            </div>
          );
        })}
      </div>
       <div className="flex items-center justify-center mt-10">
       <button className="border-1 m-1 px-2 cursor-pointer bg-amber-50" onClick={() => setCurrentPage((currentpage)=>currentpage !== 1 ? currentpage-1 : currentpage )}>Prev</button>
        {pagearr.map((_, index) => {
          return (<button onClick={() => setCurrentPage(index+1)} key={index} className="border-1 m-1 px-2 cursor-pointer bg-amber-50 ">{index + 1}</button>);
        })}
        <button className="border-1 m-1 px-2 cursor-pointer bg-amber-50" onClick={() => setCurrentPage((currentpage)=>currentpage !== Total_page ? currentpage + 1 : currentpage )}>Next</button>
      </div>
    </div>
  );
};

export default Pegination;
