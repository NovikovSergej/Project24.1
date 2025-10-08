import React from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import PeopleList from './components/PeopleList';
import PlanetsList from './components/PlanetsList';
import StarshipsList from './components/StarshipsList';
import "./App.css";

function App() {
  return (
    <div className="container-fluid">
      <Header />
      <div className="row">
        <div className="col-md-3">
          <Sidebar />
        </div>
        <div className="col-md-9 mt-4">
          <PeopleList />
          <PlanetsList />
          <StarshipsList />
        </div>
      </div>
    </div>
  );
}

export default App;