import { useState } from "react";
import data from "../database/data.json";
const Renderer = () => {
    const [colors, setColors] = useState<string[]>(['blue', 'green', 'red', 'yellow', 'gray']);
  return (
    <section >
      {data.single_series.length > 0
        ? 
        <div>
        <h2>single series : </h2>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
         {data.single_series.map((item, index) => {
           return (
             <div key={item+index}>
            {typeof item === "number" && <span>{item}</span>}
            </div>
            )
          })}
          </div>
          </div>
          : <h3>single_series is empty</h3>}
        {data.multi_series.length > 0
        ? 
        <>
        <h2>multi series : </h2>
        {data.multi_series.map((item, index) => {
          return (
            <div key={item[index]}>
            {typeof item === "number" ? <span>{item}</span> : Array.isArray(item) ? <p style={{color : colors[index]}}>{item}</p> : null}
            </div>
            )
          })}
          </>
        : <h3>multi_series is empty</h3>}
    </section>
  );
};

export default Renderer;
