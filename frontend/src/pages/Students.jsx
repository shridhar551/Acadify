import { useEffect, useState } from "react";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setStudents([
      {
        id: 1,
        name: "John Doe",
        score: 92,
        assignments: 12,
        status: "Excellent"
      },
      {
        id: 2,
        name: "Sarah Smith",
        score: 85,
        assignments: 10,
        status: "Good"
      },
      {
        id: 3,
        name: "Michael Johnson",
        score: 76,
        assignments: 8,
        status: "Average"
      },
      {
        id: 4,
        name: "Emily Davis",
        score: 95,
        assignments: 12,
        status: "Excellent"
      }
    ]);
  }, []);

  const filteredStudents = students.filter(
    (student) =>
      student.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="p-6">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Students
        </h1>

        <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-semibold">
          Total Students: {filteredStudents.length}
        </div>

      </div>

      <div className="mb-6">

        <input
          type="text"
          placeholder="Search Student..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full md:w-96 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Score
              </th>

              <th className="p-4 text-left">
                Assignments
              </th>

              <th className="p-4 text-left">
                Performance
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredStudents.length > 0 ? (
              filteredStudents.map(
                (student) => (
                  <tr
                    key={student.id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-4">
                      {student.name}
                    </td>

                    <td className="p-4 font-semibold">
                      {student.score}%
                    </td>

                    <td className="p-4">
                      {student.assignments}
                    </td>

                    <td className="p-4">
                      {student.status}
                    </td>
                  </tr>
                )
              )
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="text-center p-6 text-gray-500"
                >
                  No students found
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Students;