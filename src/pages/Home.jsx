import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

function Home() {
  return (
    <div >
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
          direction="column"
          spacing={4}
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box>
            <Typography variant="h5">Hello, I'm Raziq</Typography>
            <Typography variant="h3" className="typing">Software Developer</Typography>
            <Typography variant="h5"> Based in India</Typography>
            <Typography variant="h6">
              "Not just coding, but crafting solutions that solve real
              problems."
            </Typography>
            <Button sx={{ marginTop: "10px" }}>RESUME</Button>
          </Box>
        </Stack>

        <Stack
          direction="row"
          spacing={2}
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <img src="https://i.pinimg.com/736x/e0/ca/31/e0ca3155eb2afc6dba902de49f64f059.jpg" alt="" style={{width:'300px'}} />
        </Stack>
      </Stack>
    </div>
  );
}

export default Home;
