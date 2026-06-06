import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apartmentsData from "../data/apartments";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const nav = useNavigate();

  const [apartments, setApartments] = useState(apartmentsData);

  const handleSearch = (query) => {
    const filtered = apartmentsData.filter((apt) =>
      apt.name.toLowerCase().includes(query.toLowerCase()) ||
      apt.location.toLowerCase().includes(query.toLowerCase())
    );

    setApartments(filtered);
  };

  return (
    <div>
      <Navbar onSearch={handleSearch} />

      <div className="grid">
        {apartments.map((apt) => (
          <div
            key={apt.id}
            className="apt-card"
            onClick={() => nav(`/apartment/${apt.id}`)}
          >
            <img src={apt.image} alt={apt.name} />
            <h3>{apt.name}</h3>
            <p>{apt.location}</p>
            <p>${apt.price}/month</p>
          </div>
        ))}
      </div>
    </div>
  );
}