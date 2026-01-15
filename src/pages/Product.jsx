import React from "react";
import { Link, useParams } from "react-router-dom";
import Marquee from "react-fast-marquee";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action/CartProvider";
import { Footer, Navbar } from "../components";

const Product = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  // Array de productos local
  const products = [
    {
      id: 1,
      title: "Lencería Sexy",
      description: "¡Ay, mija! Con esta lencería, hasta el mismísimo Pablo se habría dejado atrapar. Prepárate para ser más irresistible que una bandeja paisa después de una noche de rumba.",
      price: 90.999,
      image: "/assets/lenceria1.jpg",
      category: "women's clothing"
    },
    {
      id: 2,
      title: "Lencería Sexy",
      description: "Póntela y verás que no hay Medellín tan grande para esconderse de tanto piropo. ¡Con esta lencería, ni los carros en la 70 se detienen tanto como las miradas que vas a robar!",
      price: 90.999,
      image: "/assets/lenceria3.jpg",
      category: "women's clothing"
    },
    {
      id: 3,
      title: "Lencería Sexy",
      description: "Con esta lencería, te vas a sentir tan divina que ni la Virgen de la Candelaria te podría hacer competencia. ¡Prepárate para hacer milagros en casa!",
      price: 90.999,
      image: "/assets/lenceria2.jpg",
      category: "women's clothing"
    },
  
    {
      id: 4,
      title: "Lubricante",
      description: "Con este lubricante, lo vas a tener más resbaloso que una arepa en mantequilla. ¡Porque, entre nos, no hay nada mejor que hacer que todo se sienta facilito!",
      price: 50.999,
      image: "/assets/lubricante1.jpg",
      category: "lubricant"
    },
    {
      id: 5,
      title: "Lubricante",
      description: "¡Parce, con este lubricante, hasta el más difícil se desliza! 😏 Perfecto para esas noches en las que querés que todo fluya más suave que un aguardiente bien frío.",
      price: 50.999,
      image: "/assets/lubricante2.jpg",
      category: "lubricant"
    },
    {
      id: 6,
      title: "Lubricante",
      description: "Este lubricante es tan suave que hasta una culebra en manteca se quedaría pegada. ¡Vas a patinar más que en una pista de hielo en plena Feria de las Flores! ",
      price: 50.999,
      image: "/assets/lubricante3.jpg",
      category: "lubricant"
    },
    {
      id: 7,
      title: "Juguete sexual",
      description: "¡Con este pene gigante, te vas a sentir como escalando el cerro Nutibara, pero con mucho más placer! Prepárate para una aventura épica… ¡que ni el metro logra cubrir tanta distancia! 🏔️🍆",
      price: 100.999,
      image: "/assets/juguete1.jpg",
      category: "sex toys"
    },
    {
      id: 8,
      title: "Juguete sexual",
      description: "Este pene de pulpo tiene más tentáculos que una fiesta de mariscos. ¡Perfecto para cuando querés una experiencia que te deje pegada al techo! 🐙💥",
      price: 200.999,
      image: "/assets/juguete2.jpg",
      category: "sex toys"
    },
    {
      id: 9,
      title: "Juguete sexual",
      description: "Este dildo es tan versátil que convierte cualquier camino empedrado en una autopista de pura felicidad. ¡Prepárate para un viaje sin baches y a toda velocidad!",
      price: 200.999,
      image: "/assets/juguete3.jpg",
      category: "sex toys"
    },
    {
      id: 13,
      title: "Juguete sexual",
      description: "Este masturbador es tan realista que hasta vas a querer presentárselo a tu mamá. ¡Pero mejor dejalo en la mesita de noche, que ahí es donde hace magia!",
      price: 200.999,
      image: "/assets/juguete 5.jpg",
      category: "sex toys"
    },
    {
      id: 10,
      title: "Vitaminas",
      description: "Este potenciador es como tener cinco oportunidades para ganar en una rifa, cada ronda es una celebración y la diversión está garantizada! 🎉🎟️",
      price: 70.999,
      image: "/assets/vitamina1.jpg",
      category: "vitamins"
    },
    {
      id: 11,
      title: "Sexual booster",
      description: "Este potenciador es como una ronda de cervezas en la terraza: te asegura más de una vuelta. ¡Prepárate para disfrutar de cinco noches de placer que van a dejar huella! 🍻💥",
      price: 70.999,
      image: "/assets/vitamina2.jpg",
      category: "vitamins"
    },
    {
      id: 12,
      title: "Siempre arrecho",
      description: "Con ‘Arrecho’, no solo subís la temperatura, sino que te volvés el alma de la fiesta! Prepárate para una noche en la que tu energía va a ser más calientica que plena rumba en la 70. 🔥🎉",
      price: 70.999,
      image: "/assets/vitamina3.jpg",
      category: "vitamins"
    },
    {
      id: 14,
      title: "Vergoncín",
      description: "Este peluche con verga es la mezcla perfecta entre ternura y picardía. ¡Es como tener un amigo de peluche que sabe cómo llevar la diversión a otro nivel, sin dejar de ser el rey de los abrazos! 🧸🔥😉",
      price: 70.999,
      image: "/assets/peluche.jpg",
      category: "sex toys"
    }
  ];

  // Encuentra el producto actual basado en el ID
  const product = products.find((p) => p.id === parseInt(id));
  
  // Filtra los productos similares basados en la categoría
  const similarProducts = products.filter((p) => p.category === product.category && p.id !== product.id);

  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  const ShowProduct = () => (
    <div className="container my-5 py-2">
      <div className="row">
        <div className="col-md-6 col-sm-12 py-3">
          <img
            className="img-fluid"
            src={product.image}
            alt={product.title}
            width="400px"
            height="400px"
          />
        </div>
        <div className="col-md-6 col-md-6 py-5">
          <h4 className="text-uppercase text-muted">{product.category}</h4>
          <h1 className="display-5">{product.title}</h1>
          <p className="lead">
            {product.rating && product.rating.rate} <i className="fa fa-star"></i>
          </p>
          <h3 className="display-6 my-4">${product.price}</h3>
          <p className="lead">{product.description}</p>
          <button
            className="btn btn-outline-dark"
            onClick={() => addProduct(product)}
          >
            Añadir al carrito
          </button>
          <Link to="/cart" className="btn btn-dark mx-3">
            Ve al carrito
          </Link>
        </div>
      </div>
    </div>
  );

  const ShowSimilarProduct = () => (
    <div className="py-4 my-4">
      <div className="d-flex">
        {similarProducts.map((item) => (
          <div key={item.id} className="card mx-4 text-center">
            <img
              className="card-img-top p-3"
              src={item.image}
              alt="Card"
              height={300}
              width={300}
            />
            <div className="card-body">
              <h5 className="card-title">
                {item.title.substring(0, 15)}...
              </h5>
            </div>
            <div className="card-body">
              <Link to={`/product/${item.id}`} className="btn btn-dark m-1">
                ¡Compralo pues!
              </Link>
              <button
                className="btn btn-dark m-1"
                onClick={() => addProduct(item)}
              >
                ¡Agregalo pues al carrito!
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="row">
          <ShowProduct />
        </div>
        <div className="row my-5 py-5">
          <div className="d-none d-md-block">
            <h2 className="">También te puede gustar, parcerito</h2>
            <Marquee pauseOnHover={true} pauseOnClick={true} speed={50}>
              <ShowSimilarProduct />
            </Marquee>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Product;
