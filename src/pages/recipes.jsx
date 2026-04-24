import { Link } from "react-router-dom";

const Recipes = () => {
    return (
        <div>
            <p>Recipes</p>

            <Link to="/">
                <button>back</button>
            </Link>
        </div>
    )
}
export default Recipes;


