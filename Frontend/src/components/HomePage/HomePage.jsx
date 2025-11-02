import HeroSection from "./HeroSection.jsx"
import MainSection from "./MainSection.jsx";
import Varcity from "./Varcity.jsx";
import OpenAccount from "../OpenAccount.jsx";
import Spacing from "../Spacing.jsx";

function HomePage(){
    return (
      <>
        <HeroSection></HeroSection>
        <MainSection></MainSection>
        <Varcity></Varcity>
        <Spacing height="130px"></Spacing>
        <OpenAccount
          Heading="Open a Zerodha account"
          description="Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades."
          button="Sign up for free"
        ></OpenAccount>
        <Spacing height="100px"></Spacing>
      </>
    );
}

export default HomePage;