import { useEffect } from "react";
import { useState } from "react";

const App = () => {
  const [taskobj, setTaskobj] = useState(() => {
    try {
      const data = JSON.parse(localStorage.getItem("todo_tasks"));
      if (data) return data;
      else return [];
    } catch (error) {
      console.log(error);
      return [];
    }
  });
  const [currentTab, setCurrentTab] = useState("all");
  const [inputvalue, setInputvalue] = useState("");

  const filterbyTab = (label) => {
    if (label == "active") {
      return taskobj.filter((item) => item.active);
    }
    if (label == "completed") {
      return taskobj.filter((item) => !item.active);
    } else {
      return taskobj;
    }
  };

  useEffect(() => {
    localStorage.setItem("todo_tasks", JSON.stringify(taskobj));
  }, [taskobj]);

  const handleAddNewTask = (e) => {
    e.preventDefault();
    if (inputvalue.trim() === "") return;
    const frame = {
      id: Date.now(),
      text: inputvalue,
      active: true,
    };
    setTaskobj([frame, ...taskobj]);
    setInputvalue("");
  };

  const handleCompleteTask = (id) => {
    const updateTaskobj = taskobj.map((item) => {
      if (item.id === id) return { ...item, active: !item.active };
      else return item;
    });
    setTaskobj(updateTaskobj);
  };

  const handleDeleteTask = (id) => {
    const updateTaskobj = taskobj.filter((item) => item.id !== id);
    setTaskobj(updateTaskobj);
  };

  const handleDeleteAllCompletedTasks = () => {
    const updateTaskobj = taskobj.filter((item) => item.active === true);
    setTaskobj(updateTaskobj);
  };

  return (
    <div className="w-full min-h-dvh flex justify-center">
      <div className="w-lg border-x border-b border-zinc-200 px-4 pb-4">
        <div className="header flex items-center h-30">
          <p className="text-2xl w-full text-center">#todo</p>
        </div>
        <div className="content">
          <div className="tabBar w-full flex border-b border-zinc-200">
            <button
              className="flex-1 hover:bg-zinc-100 py-2 duration-200"
              style={{
                borderBottom:
                  currentTab == "all" ? "2px black solid" : "2px white solid",
              }}
              onClick={() => setCurrentTab("all")}
            >
              All
            </button>
            <button
              className="flex-1 hover:bg-zinc-100 py-2 duration-200"
              style={{
                borderBottom:
                  currentTab == "active"
                    ? "2px black solid"
                    : "2px white solid",
              }}
              onClick={() => {
                setCurrentTab("active");
              }}
            >
              Active
            </button>
            <button
              className="flex-1 hover:bg-zinc-100 py-2 duration-200"
              style={{
                borderBottom:
                  currentTab == "completed"
                    ? "2px black solid"
                    : "2px white solid",
              }}
              onClick={() => {
                setCurrentTab("completed");
              }}
            >
              Completed
            </button>
          </div>
          <div className="my-4">
            {currentTab !== "completed" && (
              <form className="addTask flex gap-2" onSubmit={handleAddNewTask}>
                <input
                  className="flex-3 px-3.5 py-1.5 border-2 border-zinc-200 outline-0 w-full rounded-lg duration-100 focus:border-blue-500 focus:border-2"
                  type="text"
                  placeholder="Type some task to do..."
                  value={inputvalue}
                  onChange={(e) => setInputvalue(e.target.value)}
                />
                <button
                  type="submit"
                  className="flex-1 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 duration-100"
                >
                  Add task
                </button>
              </form>
            )}
          </div>
          <div className="todo-item flex flex-col gap-2">
            {filterbyTab(currentTab).map((item) => (
              <div
                key={item.id}
                className="item hover:bg-zinc-100 hover:duration-0 duration-300 flex gap-2 items-center justify-between border border-zinc-200 rounded-lg"
              >
                <label
                  htmlFor={item.id}
                  className="flex flex-1 gap-2 items-center py-3 pl-4 h-full"
                >
                  <input
                    type="checkbox"
                    checked={!item.active}
                    id={item.id}
                    onChange={() => handleCompleteTask(item.id)}
                    className="size-3.5 cursor-pointer"
                  />
                  <p
                    className={`${!item.active ? "opacity-50 line-through" : "text-black"} cursor-pointer leading-none`}
                  >
                    {item.text}
                  </p>
                </label>
                {currentTab == "completed" && (
                  <button
                    onClick={() => handleDeleteTask(item.id)}
                    className="bg-red-100 text-red-500 rounded-md px-2 py-0.5 hover:bg-red-200 duration-200"
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
            {currentTab == "completed" && (
              <div className="flex justify-end">
                <button
                  onClick={() => handleDeleteAllCompletedTasks()}
                  className="bg-red-100 text-red-500 rounded-lg px-4 py-1.5 hover:bg-red-200 duration-200"
                >
                  Delete all
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
