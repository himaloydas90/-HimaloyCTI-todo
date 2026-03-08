import React, { useState, useEffect } from 'react'

const App = () => {
  const [todo, settodo] = useState('')
  const [list, setlist] = useState([])
  const [editTask, setEditTask] = useState({}) 

  useEffect(() => {
    const savetodo = localStorage.getItem("list")
    if (savetodo) {
      setlist(JSON.parse(savetodo))
    }
  }, [])

  const addtodo = () => {
    if (todo.trim() === "") return;
    const arry = [...list, { id: Math.floor(Math.random() * 9000), value: todo, isComplete: false }];
    setlist(arry);
    settodo("");
    localStorage.setItem("list", JSON.stringify(arry));
  }

  const editTodo = (item) => {
    setEditTask(item);
  }

  const updateTodo = () => {
    if (editTask.value.trim() === "") return;
    const updatedList = list.map((item) => 
      item.id === editTask.id ? { ...item, value: editTask.value } : item
    );
    setlist(updatedList);
    localStorage.setItem("list", JSON.stringify(updatedList));
    setEditTask({}); 
  }

  return (
    <div className='flex min-h-screen items-center justify-center '>
      <div className='max-w-md w-full bg-amber-50 rounded-2xl shadow-xl p-4'>
        <h1 className='text-center font-bold text-amber-400 text-xl mb-4'> Todo App</h1>
        <div className='flex gap-2 '>
          <input value={todo} onChange={(e) => settodo(e.target.value)} type="text" className='w-full rounded-xl px-4 py-2.5 border border-amber-200 outline-none focus:ring-2 focus:ring-amber-200 transition-all' />
          <button onClick={addtodo} className='active:scale-95 cursor-pointer p-3 rounded-xl bg-blue-200 font-semibold hover:bg-blue-100'>Add</button>
        </div>
        <div>
          <ol className='space-y-3'>
            {list.map((item, i) => (
              <li key={item.id} className='flex pt-3 justify-between items-center gap-3'>
                {editTask.id === item.id ? (
                  <div className="flex items-center gap-2">
                    <span>{i + 1}.</span>
                    <input
                      value={editTask.value}
                      onChange={(e) => setEditTask({ ...editTask, value: e.target.value })}
                      className='rounded-xl px-4 py-2.5 border border-amber-200 outline-none focus:ring-2 focus:ring-amber-200 transition-all'
                    />
                  </div>
                ) : (
                  <p>{i + 1}. {item.value}</p>
                )}
                <div className='flex gap-2'>
                  {editTask.id === item.id ? (
                    <button onClick={updateTodo} className='active:scale-95 cursor-pointer p-3 rounded-xl bg-blue-200 font-semibold hover:bg-blue-100'>Update</button>
                  ) : (
                    <>
                      <button onClick={() => editTodo(item)} className='active:scale-95 cursor-pointer p-3 rounded-xl bg-blue-200 font-semibold hover:bg-blue-100'>edit</button>
                      <button onClick={() => {
                        const arry = list.filter((a) => a.id !== item.id)
                        setlist(arry)
                        localStorage.setItem("list", JSON.stringify(arry))
                      }} className='active:scale-95 cursor-pointer p-3 rounded-xl bg-blue-200 font-semibold hover:bg-blue-100'>Delete</button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

export default App