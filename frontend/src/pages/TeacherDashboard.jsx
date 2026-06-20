import TeacherLayout from "../layouts/TeacherLayout";

function TeacherDashboard() {

 return (

  <TeacherLayout>

   <h1 className="text-3xl font-bold">
     Teacher Dashboard
   </h1>

   <div className="grid grid-cols-4 gap-6 mt-8">

    <div className="bg-white p-6 rounded-xl shadow">
      Students
      <h2 className="text-3xl font-bold mt-3">
       124
      </h2>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      Assignments
      <h2 className="text-3xl font-bold mt-3">
       15
      </h2>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      Reviews Pending
      <h2 className="text-3xl font-bold mt-3">
       28
      </h2>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      Average Score
      <h2 className="text-3xl font-bold mt-3">
       88%
      </h2>
    </div>

   </div>

  </TeacherLayout>

 );
}

export default TeacherDashboard;