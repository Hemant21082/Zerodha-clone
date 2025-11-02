function Comp_para({company_url,paragraph}){
    return (
      <>
        <div className="container p-3">
          <div className="row">
            <img className="mx-5 w-50 mt-5" src={company_url}></img>
            <p className="text-center fs-6">{paragraph}</p>
          </div>
        </div>
      </>
    );
}


export default Comp_para;