import Spacing from "../Spacing";

function RightImage({heading , paragraph, link1,image_url}){
    return (
      <>
        <div className="container p-5">
          <div className="row">
            <div className="col-6 p-5 mt-3">
                <Spacing height="140px"></Spacing>
              <h1 className="mb-3 fs-3">{heading}</h1>
              <p>{paragraph}</p>
              {link1 && (
                <a href="#">
                  {link1} <i class="fa-solid fa-arrow-right-long"></i>
                </a>
              )}
            </div>
            <div className="col-6">
              <img src={image_url}></img>
            </div>
          </div>
        </div>
      </>
    );
}


export default RightImage;