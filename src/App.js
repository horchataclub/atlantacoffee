import React from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import { Map } from "./Map";
import Footer from "./Footer";
import About from "./About";
import Roadmap from "./Roadmap";

function Home() {
  // A selection carries the chosen shop plus a token that changes on every
  // click, so clicking the same card again still re-centers the map.
  const [selection, setSelection] = React.useState(null);

  const handleSelectShop = (shop) => {
    setSelection({ shop, token: Date.now() });
  };

  return (
    <div id="appContainer" className="relative top-0 right-0 w-full h-full flex flex-1 flex-row overflow-hidden mobile:flex-col">
      <Sidebar onSelectShop={handleSelectShop} />
      <Map
        selectedShop={selection && selection.shop}
        selectionToken={selection && selection.token}
      />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="relative left-0 flex flex-col overflow-hidden">
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/roadmap" component={Roadmap} />
        </Switch>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
