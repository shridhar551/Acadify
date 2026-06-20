import StudentLayout from "../layouts/StudentLayout";

function StudentDashboard() {

 return (

  <StudentLayout>

   <h1 className="text-3xl font-bold">
     Student Dashboard
   </h1>

   <div className="grid grid-cols-4 gap-6 mt-8">

    <div className="bg-white p-6 rounded-xl shadow">
      Total Assignments
      <h2 className="text-3xl font-bold mt-3">
       12
      </h2>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      Pending
      <h2 className="text-3xl font-bold mt-3">
       4
      </h2>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      Completed
      <h2 className="text-3xl font-bold mt-3">
       8
      </h2>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      Average Grade
      <h2 className="text-3xl font-bold mt-3">
       92%
      </h2>
    </div>

   </div>

  </StudentLayout>

 );
}

export default StudentDashboard;