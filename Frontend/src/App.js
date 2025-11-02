import HomePage from "./components/HomePage/HomePage.jsx";
import SignupPage from "./components/SignupPage/SignupPage.jsx";
import AboutPage from "./components/AboutPage/AboutPage.jsx";
import ProductPage from "./components/ProductPage/ProductPage.jsx";
import PricingPage from "./components/PricingPage/PricingPage.jsx";
import SupportPage from "./components/SupportPage/SupportPage.jsx"
import { Routes, Route } from "react-router-dom";


function App() {
  return (
    <>
      <Routes>
        <Route path = "/"  element= {<HomePage></HomePage>}></Route>
        <Route path = "/signup" element = {<SignupPage></SignupPage>}></Route>
        <Route path = "/about" element = {<AboutPage></AboutPage>}></Route>
        <Route path = "/products" element = {<ProductPage></ProductPage>}></Route>
        <Route path = "/pricing" element = {<PricingPage></PricingPage>}></Route>
        <Route path="/support" element = {<SupportPage></SupportPage>}></Route>
      </Routes>
    </>
  );
}

export default App;
