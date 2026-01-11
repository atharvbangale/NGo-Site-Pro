import { useState } from "react";
import axios from "axios";

const AdminCreateCampaign = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [goalAmount, setGoalAmount] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(
      "http://localhost:5000/api/campaigns",
      { title, description, goalAmount },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    );

    alert("Campaign created");
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-md mx-auto">
      <input
        className="w-full border p-2 mb-3"
        placeholder="Title"
        onChange={e => setTitle(e.target.value)}
      />
      <textarea
        className="w-full border p-2 mb-3"
        placeholder="Description"
        onChange={e => setDescription(e.target.value)}
      />
      <input
        type="number"
        className="w-full border p-2 mb-3"
        placeholder="Goal Amount"
        onChange={e => setGoalAmount(e.target.value)}
      />
      <button className="bg-green-600 text-white p-2 rounded w-full">
        Create Campaign
      </button>
    </form>
  );
};

export default AdminCreateCampaign;
