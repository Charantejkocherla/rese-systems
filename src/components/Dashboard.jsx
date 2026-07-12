import "./Login.css";

function Dashboard() {

  const user=JSON.parse(localStorage.getItem("user"));

  return(

    <div className="dashboard">

      <div className="dashboard-card">

        <h1>
          Welcome to Rese Systems
        </h1>

        <h2>
          {user.fullname}
        </h2>

        <p>
          Authentication Successful
        </p>

        <button
          onClick={()=>{

            localStorage.clear();

            window.location.href="/";

          }}
        >
          Logout
        </button>

      </div>

    </div>

  );

}

export default Dashboard;