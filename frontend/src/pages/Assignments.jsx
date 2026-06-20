import { useState } from "react";

function Assignments() {
  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");

  const createAssignment = () => {
    console.log({
      title,
      description
    });
  };

  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        Create Assignment
      </h1>

      <div className="bg-white p-6 rounded-xl shadow">

        <input
          className="w-full border p-3 rounded-lg"
          placeholder="Assignment Title"
          value={title}
          onChange={(e)=>
            setTitle(e.target.value)
          }
        />

        <textarea
          className="w-full border p-3 rounded-lg mt-4"
          rows="5"
          placeholder="Description"
          value={description}
          onChange={(e)=>
            setDescription(e.target.value)
          }
        />

        <button
          onClick={createAssignment}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-4"
        >
          Create Assignment
        </button>

      </div>

    </div>
  );
}

export default Assignments;