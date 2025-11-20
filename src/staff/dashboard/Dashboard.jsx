import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import Style from './dashboard.module.css'
import { AiTwotoneFolderOpen } from "react-icons/ai";
import { IoAddCircleOutline } from "react-icons/io5";
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { getStudent, insertProject, insertStudent, updateStudent } from '../../service/studentService';
import { Avatar, Box, Card, CircularProgress, Tooltip, Typography } from '@mui/material';
import { FaUsers } from 'react-icons/fa6';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

const Dashboard = () => {
  const [show, setShow] = useState(false);
  const [projectForm, setProjectForm] = useState(false);
  const [students, setStudents] = useState([])
  const [contact, setContact] = useState('')
  const [studentid, setStudentid] = useState('')
  const [studentname, setStudentname] = useState('')
  const [projectname, setProjectname] = useState('')
  const [projectdesc, setProjectdesc] = useState('')
  const [projectdoc, setProjectdoc] = useState(null)
  const navi = useNavigate()
  const [loader, setLoader] = useState(true)
  

  useEffect(() => {
    if(!sessionStorage.getItem('sid')){
      navi('/')
    }
    fetchstudent()
  },[])

  const fetchstudent = async() => {
    let student = await getStudent()
    setStudents(student)
    setLoader(false)
  }
  
  const handleClose = async() => {
    let studentdata = await insertStudent(contact)
    if(studentdata.length > 0){
      setStudentid(studentdata[0]['id'])
      setStudentname(studentdata[0]['student_name'])
    }
    setShow(false);
    setProjectForm(true);
  }

  const submitProject = async() => {
    await updateStudent(studentid,studentname)
    let projectData = await insertProject(
      {
        document_projectname:projectname,
        document_projectdescription:projectdesc,
        document_projectfile:projectdoc,
        student_id:studentid
      }
    )    
    if(projectData){
      setProjectForm(false);
      fetchstudent()
    }
  }
  const handleShow = () => setShow(true);
  const handleCloseModal = () => setShow(false);
  const projectFormClose = () => setProjectForm(false);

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
            <Box className={Style.heading}><Box><FaUsers /> Student List</Box>  <Tooltip title="Add Contact"><IoAddCircleOutline onClick={handleShow} className={Style.add_btn} /></Tooltip></Box>
            <Box>
              {students.length > 0 ? (
        students.map((data, index) => (
                  <Link className={Style.link} to={`/Staff/Student/${data.id}`} key={data.id}>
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

      <Modal
        show={show}
        onHide={handleCloseModal}
        size="lg"
        aria-labelledby="contained-modal-title-vcenter"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title id="contained-modal-title-vcenter">
            Contact Details
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p><input type="number" className='form-control' onChange={(e) => setContact(`${e.target.value}`) } placeholder='Contact Number' name="txt_number" id="txt_number" /></p>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={handleClose}>Submit</Button>
          <Button onClick={handleCloseModal}>Close</Button>
        </Modal.Footer>
      </Modal>


      <Modal
        show={projectForm}
        onHide={projectFormClose}
        size="lg"
        aria-labelledby="contained-modal-title-vcenter"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title id="contained-modal-title-vcenter">
            Project Details
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p><input type="text" name="txt_name" id="txt_name" placeholder='Student Name' onChange={(e) => setStudentname(e.target.value)} defaultValue={studentname != '' ? studentname : ''} className='form-control' /></p>
          <p><input type="text" name="txt_projectname" id="txt_projectname" placeholder='Project Name' onChange={(e) => setProjectname(e.target.value)} className='form-control' /></p>
          <p><textarea name="txt_description" id="txt_description" cols="20" rows="5" placeholder='Project Description' onChange={(e) => setProjectdesc(e.target.value)} className='form-control'></textarea></p>
          <p><input type="file" name="txt_file" id="txt_file" multiple className='form-control' onChange={(e) => setProjectdoc(e.target.files[0])} /></p>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={submitProject}>Submit</Button>
          <Button onClick={projectFormClose}>Close</Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default Dashboard