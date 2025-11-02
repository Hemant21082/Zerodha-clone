function Support_portal(){
    return (
      <div
        className="contain p-5"
        style={{ backgroundColor: "rgba(216, 218, 224,0.3)" }}
      >
        <div>
          <div className="support-portal">
            <h1>Support portal</h1>
            <button className="my-tickets">My tickets</button>
          </div>
          <div className="input-box mt-4">
            <i class="fa fa-search"></i>
            <input
              className="w-100"
              type="text"
              placeholder="Eg: How do i open account.."
            ></input>
          </div>
        </div>
      </div>
    );   
}

export default Support_portal;  