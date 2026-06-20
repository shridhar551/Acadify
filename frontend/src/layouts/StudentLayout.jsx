import { Link } from "react-router-dom";
import {
 FaBook,
 FaClipboardList,
 FaTasks,
 FaUser
} from "react-icons/fa";

function StudentLayout({ children }) {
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
    to="/student"
    className="block p-3 rounded-lg hover:bg-gray-100"
  >
    Dashboard
  </Link>

  <Link
    to="/student/assignments"
    className="block p-3 rounded-lg hover:bg-gray-100"
  >
    Assignments
  </Link>

  <Link
    to="/student/todos"
    className="block p-3 rounded-lg hover:bg-gray-100"
  >
    Todo List
  </Link>

  <Link
    to="/student/syllabus"
    className="block p-3 rounded-lg hover:bg-gray-100"
  >
    Syllabus
  </Link>

  <Link
    to="/student/grades"
    className="block p-3 rounded-lg hover:bg-gray-100"
  >
    Grades
  </Link>

  <Link
    to="/student/profile"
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

export default StudentLayout;