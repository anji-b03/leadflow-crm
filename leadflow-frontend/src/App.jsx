import { useState } from "react";

function App() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });


  const submitLead = async (e) => {
    e.preventDefault();

    await fetch("http://127.0.0.1:8000/api/leads/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    alert("Lead submitted successfully!");

    setForm({
      name: "",
      email: "",
      phone: "",
    });
  };


  return (
    <div>

      <h1>LeadFlow</h1>

      <p>Digital Heroes Training Task</p>


      <form onSubmit={submitLead}>

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e)=>setForm({...form,name:e.target.value})}
        />


        <input
          placeholder="Email"
          value={form.email}
          onChange={(e)=>setForm({...form,email:e.target.value})}
        />


        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e)=>setForm({...form,phone:e.target.value})}
        />


        <button>
          Submit Lead
        </button>

      </form>

    </div>
  );
}


export default App;