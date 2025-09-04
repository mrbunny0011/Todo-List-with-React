import React, { useState } from "react";
import Button from "./Button";
import DivForTask from "./DivForTask";

function App() {
  // Use States
  let [input, setInput] = useState("");
  let [tasks, setTasks] = useState([]);

  //  This Function Add Task in UseState
  function addTask() {
    if (input.trim() !== "") {
      setTasks([...tasks, input]);
      setInput("");
    } else {
      alert("Please Enter Task ");
    }
  }

  // This Function Take Input From Input Tag and Set it in "setInput"
  function setInputFn(e) {
    setInput(e.target.value);
  }

  // This Function Delete All Task From List
  function deleteTask() {
    setTasks([]);
  }

  // This Function Delete Only One Selective Task
  function deleteOne(tas) {
    let newdata = tasks.filter((t) => {
      return t !== tas;
    });
    setTasks(newdata);
  }

  // App return Here
  return (
    <div className="border border-white rounded-2xl flex justify-center items-center p-5 bg-zinc-900">
      <div className="  flex flex-col gap-2.5">
        <h1 className=" m-auto text-3xl font-medium"> Todo List </h1>
        {/* Input Field  */}
        <input
          className="border border-white px-3 py-1 m-2 rounded"
          type="text"
          placeholder="Enter Your Task Here ...!"
          value={input}
          onChange={(e) => {
            setInputFn(e);
          }}
        />
        {/* Button For Add Task */}
        <Button add={addTask} text={"Add Task"} />

        {/* Div for Render All Task and Delete Button */}
        <div>
          {tasks.map((task) => {
            return (
              <div className="flex gap-3 bg-zinc-700 m-1 px-2 py-1 rounded">
                {/* <DivForTask data={task} /> */}
                <Button
                  add={() => {
                    deleteOne(task);
                  }}
                  text={"Delete"}
                />
              </div>
            );
          })}
        </div>

        {/* Button For Delete All Task */}
        <Button add={deleteTask} text={"Delete All"} />
      </div>
    </div>
  );
}

export default App;
