import Sliding_table from "./Sliding_table";
import Account_charges from "./Account_charges.jsx";

function PricingPage(){
    return (
      <div className="container mt-5 mb-5">
        <div className="row">
          <h1 className="text-center fs-2 mt-5">Charges</h1>
          <p className="text-center mt-2 fs-5 text-muted mb-5">
            List of all charges and taxes
          </p>
        </div>
        <div className="row text-center p-5">
          <div className="col-4">
            <img className="w-75" src="assets/pricing-eq.svg"></img>
            <h1 className="fs-3 mb-3">Free equity delivery</h1>
            <p className="text-muted">
              All equity delivery investments (NSE, BSE), are absolutely free —
              ₹ 0 brokerage.
            </p>
          </div>
          <div className="col-4">
            <img className="w-75" src="assets/other-trades.svg"></img>
            <h1 className="fs-3 mb-3">Intraday and F&O trades</h1>
            <p className="text-muted">
              Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
              intraday trades across equity, currency, and commodity trades.
              Flat ₹20 on all option trades.
            </p>
          </div>
          <div className="col-4">
            <img className="w-75" src="assets/pricing-eq.svg"></img>
            <h1 className="fs-3 mb-3">Free direct MF</h1>
            <p className="text-muted">
              All direct mutual fund investments are absolutely free — ₹ 0
              commissions & DP charges.
            </p>
          </div>
        </div>
        <Sliding_table></Sliding_table>
        <h1 className="fs-4 my-5 text-center text-muted">
          <a href = "#">Calculate your costs upfront</a> using our brokerage calculator
        </h1>

        <Account_charges></Account_charges>
      </div>
    );
}

export default PricingPage;