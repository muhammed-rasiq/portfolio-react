import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Stack from '@mui/material/Stack';
import { Link } from "react-router-dom";

function Header() {
  return (
    <div>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static"  sx={{backgroundColor:'#1A2A7A' ,  width: '100%'}} >
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              
              
              sx={{ mr: 2 }}
              
            ></IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1,  }}>
              Raziq
            </Typography>
            {/* <Button color="inherit">Login</Button> */}

            <Stack
              direction="row"
              spacing={2}
              sx={{
                
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Link to={''}>
                <Button sx={{color:'white'}}>
                  Home
                </Button>
              </Link>
              <Link to={'about'}>
                <Button sx={{color:'white'}} >
                  About
                </Button>
              </Link>

             <Link to={'project'}>
                <Button sx={{color:'white'}}>
                  Project
                </Button>
             </Link>

             <Link to={'contact'}>
                <Button sx={{color:'white'}}>
                  Contact
                </Button>
             </Link>

            </Stack>
          </Toolbar>
        </AppBar>
      </Box>
    </div>
  );
}

export default Header;
