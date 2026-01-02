import React, { useEffect, useState } from "react";

function StudentDetails() {
  let [students, setStudents]   = useState([]) ;
  let [name, setName] = useState("") ;
  let [age, setAge] = useState("");

  useEffect(()=>{
    gettingDataFromServer();
  },[])
  
  let gettingDataFromServer = async () => {
    let reqOptions = {
      method: "GET",
    };
    let response = await fetch("http://localhost:7777/students", reqOptions);
    let data = await response.json();
    setStudents(data);
  };

  let add = async () => {
    let dataToSend = {
      name: name,
      age: age,
    };
    let dataToSendInJSON = JSON.stringify(dataToSend);
    let myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    let reqOptions = {
      method: "POST",
      body: dataToSendInJSON,
      headers: myHeaders,
    };
    let response = await fetch("http://localhost:7777/students",reqOptions);
     let data = await response.json();
       setStudents([...students,data]);
    // setName("");
    // setAge("");
  };

  let del = async (id) => {
   await fetch(`http://localhost:7777/students/${id}`, { method: "DELETE" }).then(
      () => setStudents(students.filter((s) => s._id !== id))
    );
  };

  return (
    <div className="App">
      <h1>Students</h1>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="Age"
      />
      <button onClick={()=>{
        add();
      }}>Add</button>
        {students.map((s) => (
          <li key={s._id}>
            {s.name} ({s.age})<button onClick={() => del(s._id)}>X</button>
          </li>
        ))}
     
    </div>
  );
}

export default StudentDetails