import React, { useState } from "react";
import { useDispatch } from "react-redux";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Link } from "react-router-dom";
import { useCart } from '../redux/action/CartProvider';

// Array de productos de ejemplo
const productsArray = [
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

const Products = () => {
  const [filter, setFilter] = useState(productsArray);
  const [loading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { addCart } = useCart();
  const dispatch = useDispatch();

  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  const Loading = () => (
    <>
      <div className="col-12 py-5 text-center">
        <Skeleton height={40} width={560} />
      </div>
      <div className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
        <Skeleton height={592} />
      </div>
    </>
  );

  const filterProduct = (cat = '', terminoBusqueda = '') => {
    let updatedList = productsArray;
  
    // Filtrar por categoría si se proporciona
    if (cat) {
      updatedList = updatedList.filter((item) => item.category === cat);
    }
  
    // Filtrar por búsqueda si se proporciona
    if (terminoBusqueda) {
      updatedList = updatedList.filter((elemento) =>
        elemento.title.toString().toLowerCase().includes(terminoBusqueda.toLowerCase())
      );
    }
  
    // Actualizar el estado con la lista filtrada
    setFilter(updatedList);
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    console.log(event.target.value)
    filterProduct('', event.target.value)
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
  };

  const ShowProducts = () => (
    <>
      <form className="form-inline my-2 my-lg-0 d-flex justify-content-end" onSubmit={handleSearchSubmit}>
        <input
          className="form-control mr-sm-2"
          placeholder="Buscar productos"
          value={searchTerm}
          onChange={handleSearch}
          autoFocus
        />
        <button className="btn btn-outline-success my-2 my-sm-0" type="submit">Buscar</button>
      </form>
      <div className="buttons text-center py-5">
        <button className="btn btn-outline-dark btn-sm m-2" onClick={() => setFilter(productsArray)}>Todos</button>
        <button className="btn btn-outline-dark btn-sm m-2" onClick={() => filterProduct("women's clothing")}>Lencería pa' las muñecas</button>
        <button className="btn btn-outline-dark btn-sm m-2" onClick={() => filterProduct("lubricant")}>Lubricantes</button>
        <button className="btn btn-outline-dark btn-sm m-2" onClick={() => filterProduct("sex toys")}>Jugueticos</button>
        <button className="btn btn-outline-dark btn-sm m-2" onClick={() => filterProduct("vitamins")}>Pa' que aguante un ratico más</button>
      </div>

      {filter.map((product) => (
        <div id={product.id} key={product.id} className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4">
          <div className="card text-center h-100">
            <img
              className="card-img-top p-3"
              src={product.image}
              alt="Card"
              height={300}
            />
            <div className="card-body">
              <h5 className="card-title">
                {product.title.substring(0, 12)}...
              </h5>
              <p className="card-text">
                {product.description.substring(0, 90)}...
              </p>
            </div>
            <ul className="list-group list-group-flush">
              <li className="list-group-item lead">${product.price}</li>
            </ul>
            <div className="card-body">
              <Link to={"/product/" + product.id} className="btn btn-dark m-1">
                ¡Compralo pues!
              </Link>
              <button className="btn btn-dark m-1" onClick={() => addProduct(product)}>
                ¡Agregalo pues al carrito!
              </button>
            </div>
          </div>
        </div>
      ))}
    </>
  );

  return (
    <div className="container my-3 py-3">
      <div className="row">
        <div className="col-12">
          <h2 className="display-5 text-center">Lo más nuevo pa' calentar el parche</h2>
          <hr />
        </div>
      </div>
      <div className="row justify-content-center">
        {loading ? <Loading /> : <ShowProducts />}
      </div>
    </div>
  );
};

export default Products;
