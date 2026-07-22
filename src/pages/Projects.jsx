import React from "react";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

function Projects() {
  return (
    <div>
      <Stack
        direction="row"
        spacing={4}
        sx={{
          justifyContent: "center",
          alignItems: "center",
          marginTop: "150px",
        }}
      >
        <Stack
          direction="row"
          spacing={2}
          sx={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >

           <Card sx={{ maxWidth: 345}}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="180"
          image="src/assets/Screenshot (230).png"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Furnicom Furniture
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
           <Button variant="contained" href="https://voluble-bunny-5083f8.netlify.app/" sx={{backgroundColor:'#1A2A7A'}}>LIVE DEMO</Button>
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>



     <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="180"
          image="src/assets/Screenshot (233).png"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Restaurant
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
           <Button variant="contained" href="https://soft-fudge-1c3c27.netlify.app/" sx={{backgroundColor:'#1A2A7A'}}>LIVE DEMO</Button>
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>




    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="180"
          image="src/assets/Screenshot (232).png"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Movie
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <Button variant="contained" href="https://dapper-toffee-e7ef24.netlify.app/" sx={{backgroundColor:'#1A2A7A'}}>LIVE DEMO</Button>
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>





        </Stack>
      </Stack>
    </div>
  );
}

export default Projects;
