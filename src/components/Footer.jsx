import React from 'react'
import { IoIosMailUnread } from "react-icons/io";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { Box, Stack } from '@mui/material'
function Footer() {
  return (
    <div>

      <Box sx={{backgroundColor:"#1A2A7A"}}>
    
        <Stack
          direction="column"
          spacing={3}
          sx={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >

          <h1 className='mt-5' style={{color:'white'}}>Raziq</h1>
         
          <div className="d-flex justify-content-center fs-4 mt-4 mb-5">
            <FaWhatsapp className='me-3'style={{color:'white'}} />
            <FaInstagram className='me-3' style={{color:'white'}} />
            <FaLinkedin className='me-3' style={{color:'white'}} />
          </div>
          <p  style={{color:'white'}}>Copyright © 2025. All rights are reserved</p>

        </Stack>
      </Box>


    </div>
  )
}

export default Footer