function FooterPage(){
    return (
      <div className="Footer border-top p-5">
        <div className="row mx-auto">
          <div className="col">
            <img className="w-75 mb-3" src="assets/logo.svg"></img>
            <p>
              © 2010 - 2025, Zerodha Broking Ltd.<br></br>All rights reserved.
            </p>
            <div className="border-bottom d-flex fs-5 pb-3" style={{ gap: "20px" }}>
              <a href="">
                <i class="fa-brands fa-x-twitter"></i>
              </a>
              <a href="">
                <i class="fa-brands fa-facebook"></i>
              </a>
              <a href="">
                <i class="fa-brands fa-instagram"></i>
              </a>
              <a href="">
                <i class="fa-brands fa-linkedin-in"></i>
              </a>
            </div>
            <div className="fs-5 d-flex mt-3" style={{ gap: "20px" }}>
              <a href="#">
                <i class="fa-brands fa-youtube"></i>
              </a>
              <a href="#">
                <i class="fa-brands fa-whatsapp"></i>
              </a>
              <a href="#">
                <i class="fa-brands fa-telegram"></i>
              </a>
            </div>
          </div>
          <div className="col">
            <h5 className="mb-4">Account</h5>
            <p>Open demat account</p>
            <p>Minor demat account</p>
            <p>NRI demat account</p>
            <p>Commodity</p>
            <p>Dematerialisation</p>
            <p>Fund transfer</p>
            <p>MTF</p>
            <p>Referral program</p>
          </div>
          <div className="col">
            <h5 className="mb-4">Support</h5>
            <p>Contact us</p>
            <p>Support portal</p>
            <p>How to file a complaint</p>
            <p>status of your complaints</p>
            <p>Bulletin</p>
            <p>Circular</p>
            <p>Z-connect blog</p>
            <p>Downloads</p>
          </div>
          <div className="col">
            <h5 className="mb-4">Company</h5>
            <p>About</p>
            <p>Philosophy</p>
            <p>Press and media</p>
            <p>Careers</p>
            <p>Zerodha cares</p>
            <p>Zerodha.tech</p>
            <p>Open source</p>
          </div>
          <div className="col">
            <h5 className="mb-4">Quick links</h5>
            <p>Upcoming IPOs</p>
            <p>Brokerage charges</p>
            <p>Market holidays</p>
            <p>Economic calender</p>
            <p>Calculators</p>
            <p>Markets</p>
            <p>Sectors</p>
          </div>
        </div>
      </div>
    );
}


export default FooterPage;