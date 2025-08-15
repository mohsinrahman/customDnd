import React, { useState } from "react";
import "./style.css";
import resetIcon from "./assets/reset.svg";
import { reset as resetBoard, addItem, handleClick, list, dropHandler } from "./utils";

const Columns = ["Column 1", "Column 2", "Column 3"];


function Home() {
  const [items, setItems] = useState(list);
  const [dragData, setDragData] = useState({});
  const [selectedItems, setSelectedItems] = useState([]);

  const dragstartHandler = (ev, id, column) => {
    let draggingIds = [...selectedItems];
    if (!draggingIds.includes(id)) {
      draggingIds = [id];
      setSelectedItems([id]);
    }
    setDragData({ ids: draggingIds, initialGroup: column });
    const Div = document.createElement("div");
    Div.style.position = "absolute";
    Div.style.padding = "8px 12px";
    Div.style.background = "#eeebff";
    Div.style.color = "#000";
    Div.style.fontSize = "14px";
    Div.style.borderRadius = "5px";
    Div.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
    Div.innerText = `${draggingIds.length} card(s)`;
  
    document.body.appendChild(Div);
    ev.dataTransfer.setDragImage(Div, 0, 0);
  
    setTimeout(() => {
      document.body.removeChild(Div);
    }, 0);
  };
  
  const dragoverHandler = (ev) => {
    ev.preventDefault();
  };

  
  return (
    <>
      <div className="heading">
        <h2>Drag & Drop Custom Solution</h2>
      </div>
      <div>
        <button onClick={ () => addItem(items,setItems)}>+</button>
        <button onClick={() => setSelectedItems([])}>Clear Selection</button>
        <button onClick={() => resetBoard(setItems, setSelectedItems, list)}>
          <img src={resetIcon} alt="Reset" width={15} height={15} />
        </button>
      </div>
      <div className="columns">
        {Columns.map((column) => (
          <div
            className="column"
            onDragOver={dragoverHandler}
            onDrop={(e) =>
              dropHandler(e, column, dragData, setItems, setSelectedItems)
            }
            key={column}
          >
            <h3 className="title">{column}</h3>
            <div>
              {items
                .filter((item) => item.column === column)
                .map((item) => (
                  <div
                    key={item.id}
                    id={item.id}
                    className={`item ${
                      selectedItems.includes(item.id) ? "selected" : ""
                    }`}
                    draggable
                    onClick={() => handleClick(item.id, setSelectedItems)}
                    onDragStart={(e) => dragstartHandler(e, item.id, column)}
                  >
                    {item.value}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Home;
