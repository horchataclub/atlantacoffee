import React from "react";
import Sidebar from "./Sidebar";
import { Map } from "./Map";
import Footer from "./Footer";

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex flex-1">
        <Sidebar />
        <Map />
      </div>
      <Footer />
    </div>
  );
}

export default App;
