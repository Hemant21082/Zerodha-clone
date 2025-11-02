function OpenAccount({Heading,description,button}){
    return (
      <div className="container">
        <div className="row text-center">
          <h1 className="mt-3 fs-2 text-muted">{Heading}</h1>
          <p className="mt-2 fs-4">{description}</p>
          <button className="mt-4 mx-auto">
            <b className="fs-5">{button}</b>
          </button>
        </div>
      </div>
    );
}

export default OpenAccount;