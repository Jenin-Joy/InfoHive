import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from '../guest/Login'
import Homepage from '../staff/home/Homepage'
import AdminHome from '../admin/home/Homepage'

const MainRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path='Admin/*' element={<AdminHome />}></Route>
            <Route path='Staff/*' element={<Homepage />}></Route>
            <Route path='/' element={<Login />}></Route>
        </Routes>
    </div>
  )
}

export default MainRoutes