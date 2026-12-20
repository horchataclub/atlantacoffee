import React from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import { Map } from "./components/Map";
import Footer from "./components/Footer";
import About from "./pages/About";
import Roadmap from "./pages/Roadmap";

function Home() {
  // A selection carries the chosen shop plus a token that changes on every
  // click, so clicking the same card again still re-centers the map.
  const [selection, setSelection] = React.useState(null);
  // Mobile shows either the card list or the map; desktop shows both.
  const [mobileView, setMobileView] = React.useState("list");

  const handleSelectShop = (shop, source = "list") => {
    setSelection({ shop, source, token: Date.now() });
    setMobileView("map");
  };

  return (
    <div
      id="appContainer"
      className="flex min-h-0 w-full flex-1 flex-row overflow-hidden mobile:flex-col"
    >
      <Sidebar
        onSelectShop={handleSelectShop}
        view={mobileView}
        onViewChange={setMobileView}
        scrollTarget={selection && selection.source === "map" ? selection : null}
      />

      <Map
        mobileHidden={mobileView !== "map"}
        selectedShop={selection && selection.shop}
        selectionToken={selection && selection.token}
        onSelectShop={(shop) => handleSelectShop(shop, "map")}
      />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex h-dvh flex-col overflow-hidden">
        <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/about" component={About} />
            <Route path="/roadmap" component={Roadmap} />
          </Switch>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
