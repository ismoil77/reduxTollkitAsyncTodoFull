import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { AddData, DeleteData, EditUser, GetData } from './reducers/TodoSlice'
import { useDispatch, useSelector } from 'react-redux'

function App() {
const dispatch = useDispatch()
const data = useSelector((state: any) => state.todos.data)
const [editData, setEditData] = useState<{ id: string; title: string; description: string } | null>(null)
const [editModal, setEditModal] = useState(false)
const [addModal, setAddModal] = useState(false)
    useEffect(() => {
      dispatch(GetData())
    }, [dispatch])

    return (
    <>
    <div className="w-[90%] mx-auto ">
 {
      editModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-bold">Edit TODO</h2>
            <input
              type="text"
              placeholder="Title"
              value={editData?.title}
              onChange={(e) => setEditData({ ...editData, title: e.target.value })}
              className="border p-2 rounded w-full"
            />
            <textarea
              placeholder="Description"
              value={editData?.description}
              onChange={(e) => setEditData({ ...editData, description: e.target.value })}
              className="border p-2 rounded w-full"
            />
            <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => {
              if (editData) {
                dispatch(EditUser(editData))
                setEditModal(false)
              }
            }}>Save</button>
            <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={() => setEditModal(false)}>Cancel</button>
          </div>
        </div>
      )
    }
    {
      addModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-bold">Add TODO</h2>
            <input
              type="text"
              placeholder="Title"
              value={editData?.title}
              onChange={(e) => setEditData({ ...editData, title: e.target.value })}
              className="border p-2 rounded w-full"
            />
            <textarea
              placeholder="Description"
              value={editData?.description}
              onChange={(e) => setEditData({ ...editData, description: e.target.value })}
              className="border p-2 rounded w-full"
            />
            <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => {
              if (editData) {
                dispatch(AddData(editData))
                setAddModal(false)
              }
            }}>Save</button>
            <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={() => setAddModal(false)}>Cancel</button>
          </div>
        </div>
      )
    }
<h1 className='text-2xl font-bold'>TODO</h1>
<button className='bg-blue-500 text-white px-4 py-2 rounded' onClick={() => setAddModal(true)}>ADD</button>
   <div className="flex flex-col space-y-4 flex-wrap">
     {data.map((item: any) => (
       <div className="border p-4 rounded shadow-xl hover:shadow-2xl transition hover:-translate-2">
         <h2 className="text-xl font-bold">NAME: {item.title}</h2>
          <p className="text-gray-600">DESCRIPTION: {item.description}</p>
          <p>{item.completed ? 'Completed' : 'Not Completed'}</p>
          <button className='bg-red-500 text-white px-4 py-2 rounded' onClick={() => dispatch(DeleteData(item.id))}>DELETE</button>
          <button className='bg-yellow-500 text-white px-4 py-2 rounded' onClick={() => {
            setEditData(item)
            setEditModal(true)
          }}>EDIT</button>
          <input type="checkbox" onClick={() => dispatch(EditUser({ ...item, completed: !item.completed }))} checked={item.completed} />
        </div>
      ))
    }
    </div>
    </div>
   
    </>
  )
}

export default App
