import Spacing from "../Spacing.jsx"
import LeftImage from "./LeftImage.jsx"
import RightImage from "./RightImage.jsx";
import Comp_para from "./Comp_para.jsx";

function ProductPage(){
    return (
      <>
        <div className="container text-center mt-5 border-bottom">
          <div className="row">
            <Spacing height="50px"></Spacing>
            <h1 className="fs-3 text-muted mb-3">Zerodha Products</h1>
            <h3 className="fs-5 text-muted mb-3">
              Sleek, modern, and intuitive trading platforms
            </h3>
            <h3 className="fs-6 text-muted mb-3">
              Check out our <a href="#">investment offerings</a>
              <i class="fa-solid fa-arrow-right-long"></i>
            </h3>
            <Spacing height="70px"></Spacing>
          </div>
        </div>
        <LeftImage
          image_url="assets/products-kite.png"
          heading="Kite"
          paragraph="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
          link1="Try demo "
          link2="learn more"
        ></LeftImage>
        <RightImage
          image_url="assets/products-console.png"
          heading="Console"
          paragraph="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
          link1="Learn more"
        ></RightImage>
        <LeftImage
          image_url="assets/products-coin.png"
          heading="Coin"
          paragraph="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
          link1="Coin "
        ></LeftImage>
        <RightImage
          heading="Kite Connect API"
          paragraph="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
          link1="Kite Connect "
          image_url="assets/landing.svg"
        ></RightImage>
        <LeftImage
          heading="Varsity mobile"
          image_url="assets/varsity-products.png"
          paragraph="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        ></LeftImage>
        <div className="container">
          <div className="row">
            <h1 className="fs-5 text-center mt-5">
              Want to know more about our technology stack? Check out the
              <a href="#">Zerodha.tech</a> blog.
            </h1>
            <Spacing height="100px"></Spacing>
            <h1 className="text-center fs-3 mb-3">The Zerodha Universe</h1>
            <p className="text-center">
              Extend your trading and investment experience even further with
              our partner platforms
            </p>
            <div className="col-4">
              <Comp_para
                company_url="assets/zerodhafundhouse.png"
                paragraph="Our asset management venture
                that is creating simple and transparent index
                funds to help you save for your goals."
              ></Comp_para>
              <Comp_para
                company_url="assets/streak-logo.png"
                paragraph="Systematic trading platform
                that allows you to create and backtest
                strategies without coding."
              ></Comp_para>
            </div>
            <div className="col-4">
              <Comp_para
                company_url="assets/sensibull-logo.svg"
                paragraph="Options trading platform that lets you
                create strategies, analyze positions, and examine
                data points like open interest, FII/DII, and more.
"
              ></Comp_para>
              <Comp_para
                company_url="assets/smallcase-logo.png"
                paragraph="Thematic investing platform
                that helps you invest in diversified
                baskets of stocks on ETFs."
              ></Comp_para>
            </div>
            <div className="col-4">
              <Comp_para
                company_url="assets/tijori.svg"
                paragraph="Investment research platform
                that offers detailed insights on stocks,
                sectors, supply chains, and more.
"
              ></Comp_para>
              <Comp_para
                company_url="assets/ditto-logo.png"
                paragraph="Personalized advice on life
                and health insurance. No spam
                and no mis-selling.
                Sign up for free"
              ></Comp_para>
            </div>
          </div>
          <div className="mt-5 text-center mb-5">
            <button className="mt-4 mx-auto">
              <b className="fs-5">Sign up for free</b>
            </button>
          </div>
        </div>
      </>
    );
}

export default ProductPage;