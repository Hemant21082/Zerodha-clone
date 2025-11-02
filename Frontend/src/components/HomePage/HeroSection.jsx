import OpenAccount from "../OpenAccount";

function HeroSection(){
    return (
      <>
        <div className="container mb-5">
          <div className="row">
            <img
              src="assets/Hero-image.svg"
              className="w-50 mt-5 mb-5 mx-auto"
            ></img>
            <OpenAccount
              Heading="Invest in everything"
              description="Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more."
              button = "Sign up for free"
            ></OpenAccount>
          </div>
        </div>
      </>
    );
}


export default HeroSection;