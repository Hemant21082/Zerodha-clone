function LeftImage({image_url,heading,paragraph,link1,link2}){
    return (
      <div className="container p-5">
        <div className="row">
          <div className="col-6">
            <img src={image_url}></img>
          </div>
          <div className="col-6 p-5 mt-3">
            <h1 className="mb-3 fs-3">{heading}</h1>
            <p>{paragraph}</p>
            {link1 && (
              <a href="#">
                {link1} <i class="fa-solid fa-arrow-right-long"></i>
              </a>
            )}
            {link2 && (
              <a className = "mx-5" href="#">
                {link2} <i class="fa-solid fa-arrow-right-long"></i>
              </a>
            )}

            <div className="mt-4">
                <img src = "assets/google-play-badge.svg"></img>
                <img className = "mx-4" src = "assets/appstore-badge.svg"></img>
            </div>
          </div>
        </div>
      </div>
    );
}


export default LeftImage;