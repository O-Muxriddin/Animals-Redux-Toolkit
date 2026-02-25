import { useSelector, useDispatch } from "react-redux";
import { deleteAnimal } from "../Store/AnimalsSlice";
import { Link } from "react-router-dom";
import "./home.css";


export default function Home() {
  const animals = useSelector((state) => state.animals);
  const dispatch = useDispatch();

  return (
    <div className="home-container">
      <h1 className="home-title">🐾 Animals List</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "20px",
        }}
      >
        <Link to="/add">
          <button className="home-add-btn">Add Animal</button>
        </Link>
      </div>

      <div className="home-grid">
        {animals.map((animal) => (
          <div key={animal.id} className="home-card">
            <img src={animal.image} alt={animal.name} />
            <div className="home-card-content">
              <h3>{animal.name}</h3>
              <p>
                <b>Species:</b> {animal.species}
              </p>
              <p>
                <b>Age:</b> {animal.age}
              </p>
              <p>
                <b>Habitat:</b> {animal.habitat}
              </p>
              <p>{animal.description}</p>

              <div className="home-card-buttons">
                <Link to={`/edit/${animal.id}`}>
                  <button className="home-edit-btn">Edit</button>
                </Link>
                <button
                  onClick={() => dispatch(deleteAnimal(animal.id))}
                  className="home-delete-btn"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
