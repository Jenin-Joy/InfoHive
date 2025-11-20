import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaTrash } from "react-icons/fa";
import Style from './stafflist.module.css'
import { FiUsers } from "react-icons/fi";
import DeleteIcon from '@mui/icons-material/Delete';
import { deleteStaff, getStaff } from '../../service/staffService';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import { Card, Typography } from '@mui/material';

const StaffList = () => {
  const [staffs, setStaffs] = useState([])
  const [loader, setLoader] = useState(true)
  const navi = useNavigate()
  useEffect(() => {
    if (!sessionStorage.getItem('aid')) {
      navi('/')
    }
    fetchStaff()
  }, [])

  const fetchStaff = async () => {
    let staff = await getStaff();
    if (staff) {
      setLoader(false)
      setStaffs(staff)
    }
  }

  const handlestaff = async (id) => {
    let error = await deleteStaff(id)
    if (!error) {
      alert("Staff Removed..")
      fetchStaff()
    }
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
            <Typography className={Style.heading}><FiUsers />Staff List</Typography>
            <Box>
              {staffs.length > 0 ? (
                staffs.map((data, index) => (
                  <Card className={Style.staffcard} key={data.id}>
                    <Box className={Style.staffdetails}>
                      <Typography>{index + 1}</Typography>
                      <Box>
                        <Typography className={Style.name} >{data.staff_name}</Typography>
                        <Typography className={Style.contact}>{data.staff_designation}</Typography>
                      </Box>
                    </Box>
                    <Box className={Style.openicon}><Link className={Style.link} onClick={() => handlestaff(data.id)}><DeleteIcon /></Link></Box>
                  </Card>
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

export default StaffList