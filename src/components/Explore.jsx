import { Link } from "react-router-dom";
import { books } from "../data";

function Explore() {
  return (
    <section id="explore">
      <div className="container">
        <div className="row row__column">
          <h2>
            Explore more <span className="purple">Books</span>
          </h2>
          <Link to="/books">
            <button className="btn">Explore all {books.length} books</button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Explore;