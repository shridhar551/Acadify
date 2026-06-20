import { Link } from "react-router-dom";

function Landing() {
 return (
  <div>

   <nav className="bg-white shadow-sm">

    <div className="max-w-7xl mx-auto flex justify-between items-center p-5">

      <h1 className="text-3xl font-bold text-blue-600">
        Acadify
      </h1>

      <div className="space-x-4">
       <Link
        to="/login"
        className="px-5 py-2 border rounded-lg"
       >
        Login
       </Link>

       <Link
        to="/register"
        className="px-5 py-2 bg-blue-600 text-white rounded-lg"
       >
        Register
       </Link>
      </div>

    </div>

   </nav>

   <section className="max-w-7xl mx-auto py-24 text-center">

    <h1 className="text-6xl font-bold">
      Smart Learning
      <span className="text-blue-600">
       {" "}Made Simple
      </span>
    </h1>

    <p className="mt-6 text-gray-600 text-xl">
      Manage students, assignments,
      syllabus and performance from one platform.
    </p>

    <div className="mt-10">

      <Link
       to="/register"
       className="bg-blue-600 text-white px-8 py-4 rounded-xl"
      >
       Get Started
      </Link>

    </div>

   </section>

  </div>
 );
}

export default Landing;