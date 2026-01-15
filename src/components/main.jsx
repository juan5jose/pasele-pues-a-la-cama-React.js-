import React from "react";

const Home = () => {
  return (
    <>
      <div className="hero border-1 pb-3">
        <div className="card bg-dark text-white border-0 mx-3">
          <img
            className="card-img img-fluid"
            src="./assets/fonodefinitivo.png"
            alt="Card"
            height={500}
          />
          <div className="card-img-overlay d-flex align-items-center">
            <div className="container">
              <h5 className="card-title fs-1 text fw-lighter">¡Pásele Pues a la Cama! </h5>
              <p className="card-text fs-5 d-none d-sm-block ">
              Somos la tiendita más caliente de Colombia, mijo! Aquí encontrará desde cositas pa' jugar que lo ponen a uno a sudar, hasta tangas que lo dejan a uno sin aliento. No se quede con las ganas, ¡pásele pues y vea que cada noche puede ser más sabrosa que la anterior!
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
