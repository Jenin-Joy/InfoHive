import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from '../admin/dashboard/Dashboard'
import StudentList from '../admin/studentlist/StudentList'
import StaffList from '../admin/staff/StaffList'

const Adminroutes = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Dashboard />}></Route>
        <Route path='StudentList/:sid' element={<StudentList />}></Route>
        <Route path='Staff/' element={<StaffList />}></Route>
      </Routes>
    </div>
  )
}

export default Adminroutes