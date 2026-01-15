import React from "react";
import { Footer, Navbar } from "../components";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
const Checkout = () => {
  const state = useSelector((state) => state.handleCart);

  const EmptyCart = () => {
    return (
      <div className="container">
        <div className="row">
          <div className="col-md-12 py-5 bg-light text-center">
            <h4 className="p-3 display-5">¡No hay nada en el carrito, parcero!</h4>
            <Link to="/" className="btn btn-outline-dark mx-4">
              <i className="fa fa-arrow-left"></i> ¡No parés, seguí comprando!
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const ShowCheckout = () => {
    let subtotal = 0;
    let shipping = 30.199;
    let totalItems = 0;
    state.map((item) => {
      return (subtotal += item.price * item.qty);
    });

    state.map((item) => {
      return (totalItems += item.qty);
    });
    return (
      <>
        <div className="container py-5">
          <div className="row my-4">
            <div className="col-md-5 col-lg-4 order-md-last">
              <div className="card mb-4">
                <div className="card-header py-3 bg-light">
                  <h5 className="mb-0">Resumen de la vuelta</h5>
                </div>
                <div className="card-body">
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 pb-0">
                      Productos ({totalItems})<span>${(subtotal)}</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                    Envío
                      <span>${shipping}</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 mb-3">
                      <div>
                        <strong>Total de la vuelta</strong>
                      </div>
                      <span>
                        <strong>${(subtotal + shipping)}</strong>
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-7 col-lg-8">
              <div className="card mb-4">
                <div className="card-header py-3">
                  <h4 className="mb-0">Dirección pa' la factura</h4>
                </div>
                <div className="card-body">
                  <form className="needs-validation" novalidate>
                    <div className="row g-3">
                      <div className="col-sm-6 my-1">
                        <label for="firstName" className="form-label">
                        Nombres
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="firstName"
                          placeholder="Yesid"
                          required
                        />
                        <div className="invalid-feedback">
                        ¡Falta el nombre, parcerito!
                        </div>
                      </div>

                      <div className="col-sm-6 my-1">
                        <label for="lastName" className="form-label">
                          Apellidos
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="lastName"
                          placeholder="Castrillón Sánchez"
                          required
                        />
                        <div className="invalid-feedback">
                        ¡Falta el apellido, parcerito!
                        </div>
                      </div>

                      <div className="col-12 my-1">
                        <label for="email" className="form-label">
                          Email
                        </label>
                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          placeholder="yesidkas@gmail.com"
                          required
                        />
                        <div className="invalid-feedback">
                        ¡Falta el email, parcerito!
                        </div>
                      </div>

                      <div className="col-12 my-1">
                        <label for="address" className="form-label">
                          Dirección
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="address"
                          placeholder="calle 48 #55-28"
                          required
                        />
                        <div className="invalid-feedback">
                        ¡Falta la dirección, parcerito!
                        </div>
                      </div>

                      <div className="col-md-5 my-1">
                        <label for="country" className="form-label">
                        País
                        </label>
                        <br />
                        <select className="form-select" id="country" required>
                          <option value="">¡Escogé, pues!</option>
                          <option>Colombia</option>
                        </select>
                        
                      </div>

                      <div className="col-md-4 my-1">
                        <label for="state" className="form-label">
                          Departamento
                        </label>
                        <br />
                        <select className="form-select" id="state" required>
                          <option value="">¡Escogé, pues!</option>
                          <option>Antioquia</option>
                          <option>Cundinamarca</option>
                          <option>Nariño</option>
                          <option>Valle del Cauca</option>
                        </select>
                        <div className="invalid-feedback">
                        ¡Falta el departamento, parcerito!
                        </div>
                      </div>

                    
                    </div>

                    <hr className="my-4" />

                    <h4 className="mb-3">¡Pagá pues!</h4>

                    <div className="row gy-3">
                      <div className="col-md-6">
                        <label for="cc-name" className="form-label">
                          Nombre de la tarjeta
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="cc-name"
                          
              
                        />
                
                        <div className="invalid-feedback">
                        ¡Falta el nombre de la tarjeta, parcerito!
                        </div>
                      </div>

                      <div className="col-md-6">
                        <label for="cc-number" className="form-label">
                          Número de la tarjeta de crédito
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="cc-number"
                          
              
                        />
                        <div className="invalid-feedback">
                        ¡Falta el número de la tarjeta, parcerito!
                        </div>
                      </div>

                      <div className="col-md-3">
                        <label for="cc-expiration" className="form-label">
                          Expiración
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="cc-expiration"
                          
                        />
                        <div className="invalid-feedback">
                        ¡Falta la expiración, parcerito!
                        </div>
                      </div>

                      <div className="col-md-3">
                        <label for="cc-cvv" className="form-label">
                          CVV
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="cc-cvv"
                          
              
                        />
                        <div className="invalid-feedback">
                        ¡Falta el cvv, parcerito!
                        </div>
                      </div>
                    </div>

                    <hr className="my-4" />

                    <button
                      className="w-100 btn btn-primary "
                      type="submit" disabled
                    >
                      ¡Seguí y pagá, pues!
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  };
  return (
    <>
      <Navbar />
      <div className="container my-3 py-3">
        <h1 className="text-center">¡A pagar la vuelta!</h1>
        <hr />
        {state.length ? <ShowCheckout /> : <EmptyCart />}
      </div>
      <Footer />
    </>
  );
};

export default Checkout;
