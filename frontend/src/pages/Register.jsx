function Register() {

 return (

 <div className="min-h-screen flex items-center justify-center bg-slate-100">

  <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md">

   <h1 className="text-3xl font-bold text-center">
    Create Account
   </h1>

   <input
    placeholder="Full Name"
    className="w-full border p-3 rounded-lg mt-6"
   />

   <input
    placeholder="Email"
    className="w-full border p-3 rounded-lg mt-4"
   />

   <input
    type="password"
    placeholder="Password"
    className="w-full border p-3 rounded-lg mt-4"
   />

   <select
    className="w-full border p-3 rounded-lg mt-4"
   >
    <option>Student</option>
    <option>Teacher</option>
   </select>

   <button
    className="w-full bg-blue-600 text-white p-3 rounded-lg mt-5"
   >
    Register
   </button>

  </div>

 </div>

 );
}

export default Register;