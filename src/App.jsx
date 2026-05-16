import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import WeaveSpinner from "./components/WeaveSpinner";

// Lazy-load all pages so WeaveSpinner shows during route transitions
const UserLayout   = lazy(() => import("./layouts/UserLayout"));
const Home         = lazy(() => import("./components/HomePage/Home"));
const Properties   = lazy(() => import("./pages/Properties"));
const About        = lazy(() => import("./pages/About"));
const Contact      = lazy(() => import("./pages/Contact"));
const PostProperty = lazy(() => import("./pages/SellProperty"));
const PropertyDetails = lazy(() => import("./pages/PropertyDetails"));

import "./App.css";

function App() {
  useEffect(() => {
    const handleContextMenu = (e) => e.preventDefault();
    window.addEventListener("contextmenu", handleContextMenu);
    return () => window.removeEventListener("contextmenu", handleContextMenu);
  }, []);

  return (
    <BrowserRouter>
      <Suspense fallback={<WeaveSpinner />}>
        <Routes>
          <Route path="/" element={<UserLayout />}>
            <Route index element={<Home />} />
            <Route path="properties" element={<Properties />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="sell-property" element={<PostProperty />} />
            <Route path="property/:id" element={<PropertyDetails />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
