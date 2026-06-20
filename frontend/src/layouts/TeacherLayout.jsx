import { Link } from "react-router-dom";

function TeacherLayout({ children }) {
 return (
  <div className="flex h-screen">

   <aside className="w-64 bg-white border-r">

    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-600">
        Acadify
      </h1>
    </div>

    <nav className="space-y-2 p-4">

  <Link
    to="/teacher/students"
    className="block p-3 rounded-lg hover:bg-gray-100"
  >
    Students
  </Link>

  <Link
    to="/teacher/assignments"
    className="block p-3 rounded-lg hover:bg-gray-100"
  >
    Assignments
  </Link>

  <Link
    to="/teacher/analytics"
    className="block p-3 rounded-lg hover:bg-gray-100"
  >
    Analytics
  </Link>

  <Link
    to="/teacher/syllabus"
    className="block p-3 rounded-lg hover:bg-gray-100"
  >
    Syllabus
  </Link>

  <Link
    to="/teacher/profile"
    className="block p-3 rounded-lg hover:bg-gray-100"
  >
    Profile
  </Link>

</nav>

   </aside>

   <main className="flex-1 p-6">
    {children}
   </main>

  </div>
 );
}

export default TeacherLayout;