import { Navbar, Main, Product, Footer } from "../components";
import { CartProvider } from "../redux/action/CartProvider";

function Home() {
  return (
    <>
      <CartProvider>
        <Navbar />
        <Main />
        <Product />
        <Footer />
      </CartProvider>
    </>
  )
}

export default Home