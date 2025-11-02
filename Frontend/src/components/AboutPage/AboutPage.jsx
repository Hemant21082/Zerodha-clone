import Spacing from "../Spacing"

function AboutPage(){
    return (
      <div className="container border-bottom">
        <div className="row text-center">
          <Spacing height="100px"></Spacing>
          <h1 className="fs-4 text-muted">
            We pioneered the discount broking model in India.<br></br>Now, we
            are breaking ground with our technology.
          </h1>
          <Spacing height="100px"></Spacing>
        </div>
        <Spacing height="10px"></Spacing>
        <div className="row p-5 border-top">
          <div className="col-6 mt-5">
            <p>
              We kick-started operations on the 15th of August, 2010 with the
              goal of breaking all barriers that traders and investors face in
              India in terms of cost, support, and technology. We named the
              company Zerodha, a combination of Zero and "Rodha", the Sanskrit
              word for barrier.
            </p>
            <p>
              Today, our disruptive pricing models and in-house technology have
              made us the biggest stock broker in India.
            </p>
            <p>
              Over 1.6+ crore clients place billions of orders every year
              through our powerful ecosystem of investment platforms,
              contributing over 15% of all Indian retail trading volumes.
            </p>
          </div>
          <div className="col-6 mt-5">
            <p>
              In addition, we run a number of popular open online educational
              and community initiatives to empower retail traders and investors.
            </p>
            <p>
              Rainmatter, our fintech fund and incubator, has invested in
              several fintech startups with the goal of growing the Indian
              capital markets.
            </p>
            <p>
              And yet, we are always up to something new every day. Catch up on
              the latest updates on our blog or see what the media is saying
              about us or learn more about our business and product
              philosophies.
            </p>
          </div>
          <div className="row mt-5 p-5">
            <h1 className="text-center mt-3 fs-3 mb-5">People</h1>
            <div className="col-6 mt-4 text-center">
              <img
                className="rounded-circle w-50"
                src="assets/nithin-kamath.jpg"
              ></img>
              <h1 className="fs-4 mt-4">Nithin Kamath</h1>
              <h2 className="text-muted fs-6 mt-3">Founder,CEO</h2>
            </div>
            <div className="col-6 mt-5">
              <p>
                Nithin bootstrapped and founded Zerodha in 2010 to overcome the
                hurdles he faced during his decade long stint as a trader.
                Today, Zerodha has changed the landscape of the Indian broking
                industry.
              </p>
              <p>
                He is a member of the SEBI Secondary Market Advisory Committee
                (SMAC) and the Market Data Advisory Committee (MDAC).
              </p>
              <p>Playing basketball is his zen.</p>
              <p>
                Connect on <a href="#">Homepage</a> / <a href="#">TradingQnA</a>{" "}
                /<a href = "#">Twitter</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
}


export default AboutPage;