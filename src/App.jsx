import React, { useState } from "react";
import { Trash } from "lucide-react";
const App = () => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");

  const [Tasks, setTasks] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...Tasks];
    copyTask.push({ title, detail });
    setTasks(copyTask);

    setTitle("");
    setDetail("");
  };

  const delTask = (idx) => {
    const copyTask = [...Tasks];
    copyTask.splice(idx, 1);
    setTasks(copyTask);
  };

  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex lg:w-1/2 flex-col gap-4 py-10 px-10"
      >
        <h1 className="text-4xl text-center font-bold py-6">Add Notes</h1>

        {/* first input for title */}
        <input
          className=" px-2 py-2 border-2 outline-none border-white rounded-xl resize-none"
          type="text"
          placeholder="Enter Heading"
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          value={title}
        />
        {/* second detailed input */}
        <textarea
          className=" px-2 py-4 border-2 outline-none 
            border-white rounded-xl resize-none h-60"
          placeholder="Enter Tasks"
          value={detail}
          onChange={(e) => {
            setDetail(e.target.value);
          }}
        ></textarea>
        <button className="bg-white text-black px-5 py-2.5 rounded-full hover:bg-gray-800 hover:text-white hover:scale-95 ">
          Add Notes
        </button>
      </form>
      <div className="lg:w-1/2 lg:border-l-2 overflow-hidden md:h-full md:bg-black sm:h-full sm:bg-black @max-[640px]:bg-black @max-[640px]:h-screen">
        <h1 className="text-4xl text-center font-bold py-6">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-center gap-5 h-[90%] py-5 overflow-auto @max-[640px]:h-[80%] @max-[640px]: bg-black @max-[640px]:overflow-auto @max-[640px]:w-full">
          {Tasks.map(function (props, idx) {
            return (
              <div
                key={idx}
                className=" relative h-50 w-40 rounded-2xl text-black overflow-auto p-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] bg-cover"
              >
                <h2
                  className="absolute top-4 right-2 rounded-full p-1 hover:bg-gray-900 hover:text-white cursor-pointer"
                  onClick={() => {
                    delTask(idx);
                  }}
                >
                  <Trash size={16} strokeWidth={2} />
                </h2>
                <h3 className="text-xl leading-tight font-bold uppercase mr-2">
                  {props.title}
                </h3>
                <p className=" text-gray-500 text-sm capitalize leading-tight">
                  {props.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
