import "../styles/header.css";
import background from "../../assets/background.png";

const Header = () => {
    return (
        <div className="header">
            
            <div className="header_text">
                <h3 className="tex1">Sience 1984</h3>
                <h1 className="h1">Fresh
                    Bakery
                    Every Day </h1>
                    
                    <p className="tex2">Even the all-powerful Pointing has no control about the blind texts it is an almost.</p>
            
            </div>
            <img src={background} alt="Background" className="header_img" />
            
        </div>
    )
    
}
export default Header;