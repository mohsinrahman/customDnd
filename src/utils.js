export const reset = (setItems, setSelectedItems, initialList) => {
    setItems(initialList);
    setSelectedItems([]);
};


export const addItem = (items,setItems) => {
    const newItem = {
      id: items.length + 1,
      column: "Column 1",
      value: `Card ${items.length + 1}`,
    };
    setItems([...items, newItem]);
  };

export const handleClick = (itemId, setSelectedItems) => {
    setSelectedItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId) 
        : [...prev, itemId] 
    );
  };

  export const list = [
    { id: 1, column: "Column 1", value: "Card 1" },
    { id: 2, column: "Column 2", value: "Card 2" },
    { id: 3, column: "Column 3", value: "Card 3" },
  ];
  export const swip = (itemId, column, setItems) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, column } : item
      )
    );
  };
  
  export const dropHandler = (ev, column, dragData, setItems, setSelectedItems) => {
    ev.preventDefault();
    const draggedIds = dragData.ids || [];
    draggedIds.forEach((id) => swip(id, column, setItems));
    setSelectedItems([]);
  };