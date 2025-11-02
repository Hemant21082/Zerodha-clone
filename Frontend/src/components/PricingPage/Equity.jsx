function Equity(){
    return (
      <>
        <table className="mt-5 equity_table">
          <tr>  
            <th></th>
            <th>Equity delivery</th>
            <th>Equity intraday</th>
            <th>F&O-Futures</th>
            <th>F&O-Options</th>
          </tr>
          <tr>
            <td>Brokerage</td>
            <td>Zero brokerage</td>
            <td>0.03% or Rs. 20/executed order whichever is lower</td>
            <td>0.03% or Rs. 20/executed order whichever is lower</td>
            <td>Flat Rs. 20 per executed order</td>
          </tr>
          <tr>
            <td>STT/CTT </td>
            <td>0.1% on buy & sell</td>
            <td>0.025% on the sell side</td>
            <td>0.02% on the sell side</td>
            <td>
              <ul>
                <li>
                  0.125% of the intrinsic value on options that are bought and
                  exercised
                </li>
                <li>0.1% on sell side (on premium)</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td>Transaction charges</td>
            <td>NSE: 0.00297% BSE: 0.00375%</td>
            <td>NSE: 0.00297% BSE: 0.00375%</td>
            <td>NSE: 0.00173% BSE: 0</td>
            <td>NSE: 0.03503% (on premium) BSE: 0.0325% (on premium)</td>
          </tr>
          <tr>
            <td>GST</td>
            <td>18% on (brokerage + SEBI charges + transaction charges)</td>
            <td>18% on (brokerage + SEBI charges + transaction charges)</td>
            <td>18% on (brokerage + SEBI charges + transaction charges)</td>
            <td>18% on (brokerage + SEBI charges + transaction charges)</td>
          </tr>
        </table>
      </>
    );
}

export default Equity;