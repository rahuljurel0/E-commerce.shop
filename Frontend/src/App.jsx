import Header from "./Comp/Header";
import Home from "./Comp/Home";
import About from "./Comp/About";
import Blog from "./Comp/Blog";
import Service from "./Comp/Services";
import Contact from "./Comp/Contact";
import NotFound from "./Comp/NotFound";
import { BrowserRouter, Routes, Route } from "react-router-dom";
const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Service />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
