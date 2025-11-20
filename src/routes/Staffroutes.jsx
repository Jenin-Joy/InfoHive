import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Student from '../staff/student/Student'
import Dashboard from '../staff/dashboard/Dashboard'

const Staffroutes = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Dashboard />}></Route>
        <Route path='Student/:sid' element={<Student />}></Route>
      </Routes>
    </div>
  )
}

export default Staffroutes