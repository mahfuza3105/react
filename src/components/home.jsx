import Navbar from "./navbar";
import Header from "./parts/header";
import Main from "./parts/main";
import Footer from "./parts/footer";
import "./home.css";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Header />
      <Main />
      <Footer />
    </div>
  );
};

export default Home;