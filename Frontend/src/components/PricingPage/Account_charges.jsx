

function Account_charges(){
    return (
      <div className="container p-5">
        <div className="row">
          <h1 className="fs-3 mt-5 mb-5">Charges for account opening</h1>
          <table className="account_table">
            <tr className="border-bottom">
              <th>Type of Account</th>
              <th>Charges</th>
            </tr>
            <tr>
              <td>Online account</td>
              <td>
                <button className="free-btn">Free</button>
              </td>
            </tr>
            <tr>
              <td>Offline account</td>
              <td>
                <button className="free-btn">Free</button>
              </td>
            </tr>
            <tr>
              <td>NRI account(offline only)</td>
              <td>₹ 500</td>
            </tr>
            <tr>
              <td>Partnership,LLP,HUF,or Corporate accounts (offline only)</td>
              <td>₹ 500</td>
            </tr>
          </table>
        </div>
      </div>
    );
}


export default Account_charges;