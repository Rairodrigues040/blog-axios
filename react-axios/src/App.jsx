import Navbar from "./components/Navbar";

import { Outlet } from "react-router-dom";

import "./App.css"

const App = () => {
  return (
    <div>
      <div className="App">
        <Navbar />
        <div className="container">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default App;
