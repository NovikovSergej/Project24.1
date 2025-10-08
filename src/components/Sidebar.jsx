import React from 'react';

function Sidebar() {
  return (
    <div className="list-group mt-4">
      <button className="list-group-item list-group-item-action">
        Люди (People)
      </button>
      <button className="list-group-item list-group-item-action">
        Планети (Planets)
      </button>
      <button className="list-group-item list-group-item-action">
        Кораблі (Starships)
      </button>
    </div>
  );
}

export default Sidebar;
