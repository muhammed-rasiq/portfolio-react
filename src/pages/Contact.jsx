import React from "react";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { CiLocationOn } from "react-icons/ci";
import { MdOutlineEmail } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { IoIosArrowRoundForward } from "react-icons/io";
import TextField from "@mui/material/TextField";
import { BsSend } from "react-icons/bs";

const bull = (
  <Box
    component="span"
    sx={{ display: "inline-block", mx: "2px", transform: "scale(0.8)" }}
  >
    •
  </Box>
);

function Contact() {
  return (
    <div>
      <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "space-around",
          alignItems: "center",
          padding: "80px",
        }}
      >
        <Stack
          direction="column"
          spacing={2}
          sx={{
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <Stack
            direction="column"
            spacing={2}
            sx={{
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              gap: "1",
            }}
          >
            <p>Write me your message</p>
            <Box
              component="form"
              sx={{ "& .MuiTextField-root": { m: 1, width: "50ch" } }}
              noValidate
              autoComplete="off"
            >
              <div>
                <TextField label="Mail" id="outlined-size-normal" />
                <br />
                <TextField label="Name" id="outlined-size-normal" />
                <br />
                <TextField
                  id="outlined-multiline-static"
                  label="Message"
                  multiline
                  rows={4}
                />{" "}
                <br />
                <Button
                  sx={{ backgroundColor: "#212121" }}
                  variant="contained"
                  endIcon={<BsSend />}
                >
                  Sent Message
                </Button>
              </div>
            </Box>
          </Stack>
        </Stack>
      </Stack>
    </div>
  );
}

export default Contact;
