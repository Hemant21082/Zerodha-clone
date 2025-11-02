function MainSection() {
  return (
    <div className="container p-5">
      <div className="row">
        <div className="col-5">
          <h1 className="fs-3 mb-5">Trust with confidence</h1>
          <h2 className="fs-5">Customer-first always</h2>
          <p>
            That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores
            of equity investments, making us India’s largest broker;
            contributing to 15% of daily retail exchange volumes in India.
          </p>
          <h2 className="fs-5 mt-4">No spam or gimmicks</h2>
          <p>
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like. Our
            philosophies.
          </p>
          <h2 className="fs-5 mt-4">The Zerodha universe</h2>
          <p>
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>
          <h2 className="fs-5 mt-4">Do better with money</h2>
          <p>
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>
        <div className="col-7">
          <img src="assets/ecosystem.png" className="w-100"></img>
          <div className="d-flex">
            <a className="mx-5">
              Explore our products <i class="fa-solid fa-arrow-right-long"></i>
            </a>
            <a className="mx-5">
              Try kite demo <i class="fa-solid fa-arrow-right-long"></i>
            </a>
          </div>
        </div>
        <img
          className="mt-5 p-5 w-75 mx-auto mb-3"
          src="assets/press-logos.png"
        ></img>
      </div>
      <div className="row">
        <div className="col-6">
          <h1 className="fs-4 mb-3 mt-5">Unbeatable pricing</h1>
          <p>
            We pioneered the concept of discount broking and price transparency
            in India.<br></br>Flat fees and no hidden charges.
          </p>
          <a className="mt-3">
            See pricing <i class="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>
        <div className="pricing-container col-6 mt-5">
          <div className="price-para">
            <img src="assets/pricing-eq.svg"></img>
            <p>
              Free account<br></br>opening
            </p>
          </div>
          <div className="price-para">
            <img src="assets/pricing-eq.svg"></img>
            <p>
              Free equity delivery<br></br>and direct mutual funds
            </p>
          </div>
          <div className="price-para">
            <img src = "assets/other-trades.svg"></img>
            <p>Intraday and<br></br>F&amp;O</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainSection;
