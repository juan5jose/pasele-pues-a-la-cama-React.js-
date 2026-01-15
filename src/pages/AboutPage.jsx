import React from 'react'
import { Footer, Navbar } from "../components";
const AboutPage = () => {
  return (
    <>
      <Navbar />
      <div className="container my-3 py-3">
        <h1 className="text-center">Sobre nosotros</h1>
        <hr />
        <p className="lead text-center">

        ¡Hola, parceros y parceras! Bienvenidos a ¡Pásele Pues a la Cama!

Aquí en el corazón del Paisa, hemos creado un rincón donde el amor y la picardía se encuentran en perfecta armonía. Somos la tienda que entiende que cada noche merece ser especial y sabemos que el secreto está en los detalles. Desde jugueticos traviesos que te harán reír hasta lencería que te hará sentir como en un sueño, aquí tenemos todo lo necesario para que tus noches sean más calientes y divertidas.

En ¡Pásele Pues a la Cama!, nuestro lema es: ¡si lo vas a disfrutar, que sea bien grande! Cada producto está seleccionado para darle un toque único y chispeante a tus momentos íntimos. Aquí, lo único que se calienta más que el ambiente es tu deseo.

Así que, no te quedes con las ganas, ven a conocer nuestra tienda y deja que te ayudemos a encender la chispa. ¡Nos vemos en la cama!
        </p>

        <h2 className="text-center py-4">Lo más nuevo pa' calentar el parche</h2>
        <div className="row">
          <div className="col-md-3 col-sm-6 mb-3 px-3">
            <div className="card h-100">
              <img className="card-img-top img-fluid" src="https://images.pexels.com/photos/19150734/pexels-photo-19150734/free-photo-of-bikini-mujer-modelo-maqueta.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1 " alt="" height={160} />
              <div className="card-body">
                <h5 className="card-title text-center">Lencería pa' las muñecas</h5>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 mb-3 px-3">
            <div className="card h-100">
              <img className="card-img-top img-fluid" src="https://images.pexels.com/photos/3783610/pexels-photo-3783610.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1 " alt="" height={160} />
              <div className="card-body">
                <h5 className="card-title text-center">  Lubricantes</h5>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 mb-3 px-3">
            <div className="card h-100">
              <img className="card-img-top img-fluid" src="https://images.pexels.com/photos/5187576/pexels-photo-5187576.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1 " alt="" height={160} />
              <div className="card-body">
                <h5 className="card-title text-center">Jugueticos</h5>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 mb-3 px-3">
            <div className="card h-100">
              <img className="card-img-top img-fluid" src="https://images.pexels.com/photos/3683042/pexels-photo-3683042.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1 " alt="" height={160} />
              <div className="card-body">
                <h5 className="card-title text-center">Pa' que aguante un ratico más</h5>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default AboutPage