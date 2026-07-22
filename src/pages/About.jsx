import React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";


import { FaGraduationCap, FaCalendarAlt } from 'react-icons/fa';


const DemoPaper = styled(Paper)(({ theme }) => ({
  width: 120,
  height: 120,
  padding: theme.spacing(2),
  ...theme.typography.body2,
  textAlign: "center",
}));

 

function About() {
  return (
    <>
      <Box>
        <Stack
          direction="column"
          spacing={3}
          sx={{
            justifyContent: "center",
            alignItems: "center",
            marginTop: "40px",
          }}
        >
          <Typography variant="h3" color="#1A2A7A" >About Me</Typography>

          <Stack direction="row" spacing={2} >
            <DemoPaper variant="elevation" sx={{width:'600px' , height:'200px' , }}>
              Hi, I’m Razi — a passionate Full-Stack Developer who loves
              bringing ideas to life through code. I enjoy creating websites and
              applications that are not just fast and responsive, but also
              meaningful and user-friendly. Solving problems with technology
              excites me, and I’m always curious to learn new tools, frameworks,
              and techniques to improve my craft. Outside of coding, I love
              traveling and photography — they inspire me to look at the world
              from different perspectives, which also helps me in building
              creative digital solutions. I believe growth comes from continuous
              learning, and I’m on a journey to push my limits, explore new
              challenges, and make an impact through the work I create.
            </DemoPaper>
          </Stack>

        </Stack>
      </Box>

      
        <div className="qualification-container">
      <h1 className="qualification-title">Qualification</h1>
      <p className="qualification-subtitle">My personal journey</p>

      <div className="education-section">
        <div className="education-icon">
          <FaGraduationCap />
          <span>Education</span>
        </div>

        <div className="timeline">
          {/* Bachelor of Computer Application */}
          <div className="timeline-item left">
            <div className="timeline-content">
              <h3>Bachelor of Computer Application</h3>
              <p><FaCalendarAlt /> Pursuing (2025 – Present)</p>
            </div>
          </div>

          {/* Higher Secondary */}
          <div className="timeline-item right">
            <div className="timeline-content">
              <h3>Higher Secondary</h3>
              <p><FaCalendarAlt /> 2023 – 2024</p>
            </div>
          </div>

          {/* High School */}
          <div className="timeline-item left">
            <div className="timeline-content">
              <h3>High School</h3>
              <p><FaCalendarAlt /> 2022</p>
            </div>
          </div>
        </div>
      </div>
    </div>

        
      
    </>
  );
}

export default About;
