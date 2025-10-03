"use client";
import { Box, Stack, TextField, Typography, Button } from "@mui/material";

import { useState } from "react";

export default function AddMenu() {
  const [menuState, setMenuState] = useState({
    foodName: "",
    description: "",
    price: "",
    image: "",
  });
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(menuState);
  };
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const target = event.target;
    setMenuState({
      ...menuState,
      [target.name]: target.value,
    });
  };
  return (
    <Box>
      <Box
        sx={{
          border: "1px solid #ccc",
          padding: "10px",
          width: "800px",
          margin: "auto",
          marginTop: 20,
        }}
      >
        <form onSubmit={handleSubmit}>
          <Typography variant="h5" sx={{ textAlign: "center" }}>
            Add Menu
          </Typography>
          <Stack spacing={2} sx={{ marginTop: 2 }} direction="column">
            <TextField
              id="outlined-basic"
              label="Food Name"
              variant="outlined"
              margin="normal"
              name="foodName"
              value={menuState.foodName}
              onChange={handleChange}
            />
            <TextField
              id="outlined-basic"
              label="Description"
              variant="outlined"
              margin="normal"
              name="description"
              onChange={handleChange}
              value={menuState.description}
            />
            <TextField
              id="outlined-basic"
              label="Price"
              variant="outlined"
              margin="normal"
              name="price"
              onChange={handleChange}
              value={menuState.price}
            />
            <TextField
              id="outlined-basic"
              label="Image"
              variant="outlined"
              margin="normal"
              name="image"
              onChange={handleChange}
              value={menuState.image}
              type="file"
              slotProps={{
                inputLabel: { shrink: true },
              }}
            />
            <Button type="submit" variant="contained">
              Add Menu
            </Button>
          </Stack>
        </form>
      </Box>
    </Box>
  );
}
