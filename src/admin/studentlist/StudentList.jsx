import React, { useEffect, useState } from 'react'
import Style from './studentlist.module.css'
import { GoProjectSymlink } from "react-icons/go";
import Table from 'react-bootstrap/Table';
import { GoDownload } from "react-icons/go";
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getFile, getProjectdetails } from '../../service/studentService';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import { Avatar, Card, Typography } from '@mui/material';
const StudentList = () => {
  const [projectdetails, setProjectdetails] = useState([])
  const userid = useParams()
  const [student, setStudent] = useState()
  const [contact, setContact] = useState()
  const navi = useNavigate()
  const [loader, setLoader] = useState(true)

  const [first, setfirst] = useState()
  const [second, setsecond] = useState()


  useEffect(() => {
    if (!sessionStorage.getItem('aid')) {
      navi('/')
    }
    fetchProjectdetails()
  }, [])

  const fetchProjectdetails = async () => {
    let projects = await getProjectdetails(userid['sid'])
    if (projects) {
      setLoader(false)
      setProjectdetails(projects['project'])
      setStudent(projects['student'][0]['student_name'])
      setContact(projects['student'][0]['student_contact'])
      const names = projects['student'][0]['student_name'].split(' ');
      setfirst(names[0][0]);
      (names.length > 1 ? setsecond(names[1][0]) : setsecond(''))
    }
  }

  const handleDownload = async (URL, Projectname) => {
    let file = await getFile(URL, Projectname)
    if (file) {
      alert("Document Downloaded...!!")
    }
  }
  return (
    <div>
      <Card elevation={6} className={Style.studentlists}>
        {loader ? (
          <Box className={Style.loader}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Typography className={Style.heading}><GoProjectSymlink /> Project Details</Typography>
            <Box className={Style.studentdetails}>
              <Avatar sx={{
                width: 52, height: 52, bgcolor: '#0b397fff',
                color: '#A3EAFF',
              }}>{first != null ? `${first}${second}` : ""}</Avatar>
              <Box className={Style.nn}>
                <Typography>{student != null ? student : "Name Not Avalible"}</Typography>
                <Typography>{contact}</Typography>
              </Box>
            </Box>
            <Table bordered hover>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Project</th>
                  <th>Description</th>
                  <th>Date</th>
                  <th>File</th>
                </tr>
              </thead>
              <tbody>
                {projectdetails.length > 0 ? (
                  projectdetails.map((data, index) => (
                    <tr key={data.id}>
                      <td>{index + 1}</td>
                      <td>{data.document_projectname}</td>
                      <td>{data.document_projectdescription}</td>
                      <td>{new Date(data.document_projectdate).toLocaleString()}</td>
                      <td>
                        <div className={Style.links}><GoDownload onClick={() => handleDownload(data.document_projectfile, data.document_projectname)} className={Style.downloadlink} /></div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className={Style.norecord} colSpan={5} align={'center'}>No Records Found</td>
                  </tr>
                )}
              </tbody>
            </Table>
          </>
        )}
      </Card>
    </div>
  )
}

export default StudentList