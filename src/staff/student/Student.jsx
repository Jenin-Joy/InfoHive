import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { GoProjectSymlink } from "react-icons/go";
import Table from 'react-bootstrap/Table';
import { GoDownload } from "react-icons/go";
import Style from './student.module.css'
import { deleteproject, getFile, getProjectdetails, insertProject, updateStudent } from '../../service/studentService'
import { FaPen } from "react-icons/fa";
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { TiDocumentAdd } from "react-icons/ti";
import { FaTrash } from "react-icons/fa";
import { Alert, Avatar, Box, Card, CircularProgress, Snackbar, Tooltip, Typography } from '@mui/material';

const Student = () => {
  const [projectdetails, setProjectdetails] = useState([])
  const [student, setStudent] = useState()
  const [contact, setContact] = useState()
  const userid = useParams()
  const [show, setshow] = useState(false)
  const [newname, setNewname] = useState()
  const [projectname, setProjectname] = useState('')
  const [projectdesc, setProjectdesc] = useState('')
  const [projectdoc, setProjectdoc] = useState(null)
  const [projectshow, setProjectshow] = useState(false)
  const handleproject = () => setProjectshow(false)
  const navi = useNavigate()
  const [loader, setLoader] = useState(true)
  const [snackbarmsg, setSnackbarmsg] = useState(false)
  const [alertmsg, setAlertmsg] = useState()

  const [first, setfirst] = useState()
  const [second, setsecond] = useState()

  const handleCloseModal = () => setshow(false);
  useEffect(() => {
    if (!sessionStorage.getItem('sid')) {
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

  const updateName = async () => {
    let update = await updateStudent(userid['sid'], newname)
    if (!update) {
      setSnackbarmsg(true)
      setAlertmsg("Name Updated...!")
      setshow(false);
      fetchProjectdetails()
    }
  }

  const submitProject = async () => {
    let projectData = await insertProject(
      {
        document_projectname: projectname,
        document_projectdescription: projectdesc,
        document_projectfile: projectdoc,
        student_id: userid['sid']
      }
    )
    if (projectData) {
      setProjectshow(false);
      fetchProjectdetails()
    }
  }

  const dp = async (id) => {
    let dp = await deleteproject(id)
    if (!dp) {
      setSnackbarmsg(true)
      setAlertmsg("Document Removed...!!")
      fetchProjectdetails()
    }
  }

  const handleDownload = async (URL, Projectname) => {
    let file = await getFile(URL, Projectname)
    if (file) {
      setSnackbarmsg(true)
      setAlertmsg("Document Downloaded...!!")
    }
  }
  return (
    <div>
      <Snackbar
        open={snackbarmsg}
        autoHideDuration={5000}
        onClose={() => setSnackbarmsg(false)}
      >
        <Alert variant="filled" severity="success">
          {alertmsg}
        </Alert>
      </Snackbar>
      <Card elevation={6} className={Style.studentlists}>
        {loader ? (
          <Box className={Style.loader}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Typography className={Style.heading}><GoProjectSymlink /> Project Details</Typography>
            <Box className={Style.studentdetails}>
              <Tooltip title="Edit">
                <Avatar onClick={() => setshow(true)} sx={{
                  width: 52, height: 52, bgcolor: '#0b397fff',
                  color: '#A3EAFF',
                  cursor: 'pointer'
                }}>{first != null ? `${first}${second}` : ""}</Avatar>
              </Tooltip>
              <Box className={Style.nn}>
                <Typography>{student != null ? student : "Name Not Avalible"}</Typography>
                <Typography>{contact}</Typography>
              </Box>
            </Box>
            <Table bordered hover>
              <thead>
                <tr>
                  <td colSpan={5} align='right'>
                    <Tooltip title="Add Project"><TiDocumentAdd onClick={() => setProjectshow(true)} className={Style.addicon} /></Tooltip>
                  </td>
                </tr>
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
                        <div className={Style.links}>
                          <Tooltip title="Download">
                            <GoDownload className={Style.downloadlink} onClick={() => handleDownload(data.document_projectfile, data.document_projectname)} />
                          </Tooltip>
                          <Tooltip title="Delete"><FaTrash className={Style.deletelink} onClick={() => dp(data.id)} />
                          </Tooltip>
                        </div>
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
            <Modal
              show={show}
              onHide={handleCloseModal}
              size="lg"
              aria-labelledby="contained-modal-title-vcenter"
              centered
            >
              <Modal.Header closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                  Update Name
                </Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <p><input type="text" name="txt_name" id="txt_name" defaultValue={student} onChange={(e) => setNewname(e.target.value)} className='form-control' /></p>
              </Modal.Body>
              <Modal.Footer>
                <Button onClick={updateName}>Submit</Button>
                <Button onClick={handleCloseModal}>Close</Button>
              </Modal.Footer>
            </Modal>

            <Modal
              show={projectshow}
              onHide={handleproject}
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
                <p><input type="text" name="txt_projectname" id="txt_projectname" placeholder='Project Name' onChange={(e) => setProjectname(e.target.value)} className='form-control' /></p>
                <p><textarea name="txt_description" id="txt_description" cols="20" rows="5" placeholder='Project Description' onChange={(e) => setProjectdesc(e.target.value)} className='form-control'></textarea></p>
                <p><input type="file" name="txt_file" id="txt_file" multiple className='form-control' onChange={(e) => setProjectdoc(e.target.files[0])} /></p>
              </Modal.Body>
              <Modal.Footer>
                <Button onClick={submitProject}>Submit</Button>
                <Button onClick={handleproject}>Close</Button>
              </Modal.Footer>
            </Modal>
          </>
        )}
      </Card>
    </div>
    // <div className={Style.studentlists}>
    //     <h3><GoProjectSymlink /> Project Details</h3>
    //     <div className={Style.studentCont}>
    //       <div className={Style.editpen} onClick={() => setshow(true)}><FaPen /></div>
    //       <div className={Style.student}>
    //         <div>Name : {student}</div>
    //         <div>Contact : {contact}</div>
    //       </div>
    //     </div>
    //     <Table bordered hover>
    //         <thead>
    //           <tr>
    //             <td colSpan={5} align='right'><TiDocumentAdd onClick={() => setProjectshow(true)} className={Style.addicon} /></td>
    //           </tr>
    //         <tr>
    //             <th>#</th>
    //             <th>Project</th>
    //             <th>Description</th>
    //             <th>Date</th>
    //             <th>Action</th>
    //         </tr>
    //         </thead>
    //         <tbody>
    //           { projectdetails.length > 0 ? (
    //             projectdetails.map((data, index) => (
    //               <tr key={data.id}>
    //                   <td>{index + 1}</td>
    //                   <td>{data.document_projectname}</td>
    //                   <td>{data.document_projectdescription}</td>
    //                   <td>{new Date(data.document_projectdate).toLocaleString()}</td>
    //                   <td>
    //                     <div className={Style.links}><GoDownload className={Style.downloadlink} onClick={() => handleDownload(data.document_projectfile,data.document_projectname)} /><FaTrash className={Style.deletelink} onClick={() => dp(data.id)} /></div>
    //                   </td>
    //               </tr>
    //             ))
    //           ) : (
    //             <tr>
    //                 <td className={Style.norecord} colSpan={5} align={'center'}>No Records Found</td>
    //             </tr>
    //           ) }            
    //         </tbody>
    //     </Table>

    // </div>
  )
}

export default Student