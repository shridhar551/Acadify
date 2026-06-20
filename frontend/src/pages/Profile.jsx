function Profile(){

 const user =
 JSON.parse(
 localStorage.getItem("user")
 );

 return(

 <div>

 <h1 className="text-3xl font-bold">
  Profile
 </h1>

 <div className="bg-white p-6 mt-6 rounded-xl shadow">

  <p>
   Name:
   {user?.name}
  </p>

  <p>
   Email:
   {user?.email}
  </p>

  <p>
   Role:
   {user?.role}
  </p>

 </div>

 </div>

 );

}

export default Profile;