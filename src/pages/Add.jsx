import { useState } from "react";
import { useDispatch } from "react-redux";
import { addAnimal } from "../Store/AnimalsSlice";
import { useNavigate } from "react-router-dom";
import './Add.css';

export default function Add() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    species: "",
    age: "",
    habitat: "",
    description: "",
    image: "",
  });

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

    dispatch(addAnimal({ ...form, age: Number(form.age) }));
    navigate("/");
  };

  return (
    <div className="add-container">
      <h2>Add New Animal</h2>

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

      <button onClick={handleSubmit}>Add Animal</button>
    </div>
  );
}