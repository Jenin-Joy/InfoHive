import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Style from './dashboard.module.css'
import { FaUsers } from "react-icons/fa6";
import { AiTwotoneFolderOpen } from "react-icons/ai";
import { getStudent } from '../../service/studentService';
import CircularProgress from '@mui/material/CircularProgress';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import Box from '@mui/material/Box';
import { Avatar, Card, Typography } from '@mui/material';

const Dashboard = () => {
  const [student, setStudent] = useState([])
  const [loader, setLoader] = useState(true)
  const navi = useNavigate()
  useEffect(() => {
    if (!sessionStorage.getItem('aid')) {
      navi('/')
    }
    fetchstudent()
  }, [])

  const fetchstudent = async () => {
    let student = await getStudent()
    if (student) {
      setLoader(false)
      setStudent(student)
    }
  }

  const getletter = (name) => {
    if (!name) return ''; 
    const names = name.split(' ');
    let n = names[0][0]
    if (names.length > 1) {
    n += names[1][0].toUpperCase();
  }
    return n
  }

  return (
    <div>
      <Card elevation={6} className={Style.dashboard}>
        {loader ? (
          <Box className={Style.loader}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Typography className={Style.heading}><FaUsers /> Student List</Typography>
            <Box>
              {student.length > 0 ? (
                student.map((data, index) => (
                  <Link className={Style.link} to={`/Admin/StudentList/${data.id}`} key={data.id}>
                    <Card className={Style.studentcard}>
                      <Box className={Style.studentdetails}>
                        <Typography>{index + 1}</Typography>
                        <Avatar
                        sx={{
                          width: 50,
                          height: 50,
                          bgcolor: '#0b397fff',
                          color: '#A3EAFF',
                        }}
                        >
                          {getletter(data.student_name)}
                        </Avatar>
                        <Box>
                          <Typography className={Style.name} >{data.student_name != null ? data.student_name : "Name Not Avalible"}</Typography>
                          <Typography className={Style.contact}>{data.student_contact}</Typography>
                        </Box>
                      </Box>
                      <Box className={Style.openicon}><KeyboardArrowRightIcon /></Box>
                    </Card>
                  </Link>
                ))
              ) : (
                <Card elevation={4}>
                  <Typography className={Style.norecord}>No Records</Typography>
                </Card>
              )}

            </Box>
          </>
        )}
      </Card>
    </div>
  )
}

export default Dashboard