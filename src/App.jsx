import React from 'react'
import Home from './components/Home'
import BhajanComponent from './components/Bhajan'
import { Route, Routes } from 'react-router-dom'
import AdminPanel from './components/AdminPanel'
import AddBhajan from './components/Addbhajan'
import EditBhajan from './components/EditBhajan'
import LoginForm from './components/Login'
// import BhajanForm from './components/BhajanForm'
import ProtectedRoute from './components/ProtectedRoute'

function App() {


  return (
    <>
     
     
      {/* <BhajanComponent/> */}

      <Routes>
      <Route path="/" element={<Home/>}/>
        <Route path="/bhajan/:id" element={<BhajanComponent/>}/>
       
        {/* <Route path='/bhajanform' element={<BhajanForm isEdit={false} />}/> */}
        <Route path="/login" element={<LoginForm/>}/>
        <Route element={<ProtectedRoute />}>
        <Route path='/admin' element={<AdminPanel/>}/>
        <Route path='/edit-bhajan/:id' element={<EditBhajan/>}/>
        <Route path='/add-bhajan' element={<AddBhajan />}/>
        </Route>
        
      </Routes>
    </>
  )
}

export default App
