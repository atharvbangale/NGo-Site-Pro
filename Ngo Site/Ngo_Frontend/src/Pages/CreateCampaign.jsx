import React, { useState } from "react";
import api from "../Services/api";

const CreateCampaign = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [goalAmount, setGoalAmount] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/campaigns", {
        title,
        description,
        goalAmount
      });

      alert("Campaign created successfully ✅");

      // reset form
      setTitle("");
      setDescription("");
      setGoalAmount("");
    } catch (error) {
      console.error(error);
      alert("Failed to create campaign ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          Create Campaign
        </h2>

        <input
          type="text"
          placeholder="Campaign Title"
          className="w-full p-2 mb-3 border rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Campaign Description"
          className="w-full p-2 mb-3 border rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Goal Amount"
          className="w-full p-2 mb-4 border rounded"
          value={goalAmount}
          onChange={(e) => setGoalAmount(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Create
        </button>
      </form>
    </div>
  );
};

export default CreateCampaign;
