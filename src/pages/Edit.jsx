import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editAnimal } from "../Store/AnimalsSlice";
import { useNavigate, useParams } from "react-router-dom";
import './Edit.css';

export default function Edit() {
  const { id } = useParams();
  const animal = useSelector((state) =>
    state.animals.find((a) => a.id === Number(id))
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({ ...animal });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (
      !form.name ||
      !form.species ||
      !form.age ||
      !form.habitat ||
      !form.description ||
      !form.image
    ) {
      return alert("Please fill all fields!");
    }

    dispatch(editAnimal({ ...form, age: Number(form.age) }));
    navigate("/");
  };

  return (
    <div className="edit-container">
      <h2>Edit Animal</h2>

      <input
        placeholder="Name"
        name="name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        placeholder="Species"
        name="species"
        value={form.species}
        onChange={handleChange}
      />
      <input
        type="number"
        placeholder="Age"
        name="age"
        value={form.age}
        onChange={handleChange}
      />
      <input
        placeholder="Habitat"
        name="habitat"
        value={form.habitat}
        onChange={handleChange}
      />
      <input
        placeholder="Description"
        name="description"
        value={form.description}
        onChange={handleChange}
      />
      <input
        placeholder="Image URL"
        name="image"
        value={form.image}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>Update Animal</button>
    </div>
  );
}