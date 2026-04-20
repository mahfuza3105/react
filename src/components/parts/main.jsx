import "../styles/main.css";
import Bread from "../../assets/bread.png";
import Bread2 from "../../assets/bread_2.png";

const Main = () => {
  return (
    <section className="main">
      <div className="main-body">
        
        <div className="main-img">
          <img src={Bread} alt="bread" className="img-top" />
          <img src={Bread2} alt="bread" className="img-bottom" />
          <div className="blob"></div>
        </div>

        <div className="main-text">
          <p className="label">About Us</p>


          <h2 className="title">
            Baking Special Moments
          </h2>

          <div className="content">
            <span className="number">01</span>

            <h3>Last view back</h3>

            <p>
              She packed her seven versalia, put her initial into the belt and
              made herself on the way. When she reached the first hills of the Italic.
            </p>

            <ul>
              <li>On the skyline</li>
              <li>Pityful a rethoric</li>
              <li>On her way she</li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Main;