"use client";
import { Box, Stack, TextField, Typography, Button } from "@mui/material";

import { useState } from "react";
export default function RegisterShop() {
  const [shopState, setShopState] = useState({
    shopName: "",
    address: "",
    description: "",
    openTime: "",
    closeTime: "",
    logo: "",
  });
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(shopState);
  };
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const target = event.target;
    setShopState({
      ...shopState,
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
            Register your shop
          </Typography>
          <Stack spacing={2} sx={{ marginTop: 2 }} direction="column">
            <TextField
              id="outlined-basic"
              label="Shop Name"
              variant="outlined"
              margin="normal"
              name="shopName"
              value={shopState.shopName}
              onChange={handleChange}
            />
            <TextField
              id="outlined-basic"
              label="Address"
              variant="outlined"
              margin="normal"
              name="address"
              onChange={handleChange}
              value={shopState.address}
            />
            <TextField
              id="outlined-basic"
              label="Description"
              variant="outlined"
              margin="normal"
              name="description"
              multiline
              onChange={handleChange}
              value={shopState.description}
              type="text"
            />
            <TextField
              id="outlined-basic"
              label="Open Time"
              variant="outlined"
              margin="normal"
              name="openTime"
              onChange={handleChange}
              value={shopState.openTime}
              slotProps={{ inputLabel: { shrink: true } }}
              type="time"
            />
            <TextField
              id="outlined-basic"
              label="Close Time"
              variant="outlined"
              margin="normal"
              name="closeTime"
              onChange={handleChange}
              value={shopState.closeTime}
              slotProps={{ inputLabel: { shrink: true } }}
              type="time"
            />
            <TextField
              id="outlined-basic"
              label="Logo"
              variant="outlined"
              margin="normal"
              name="logo"
              onChange={handleChange}
              value={shopState.logo}
              slotProps={{ inputLabel: { shrink: true } }}
              type="file"
            />
          </Stack>

          <Button
            variant="contained"
            sx={{ marginTop: 2 }}
            color="success"
            type="submit"
          >
            Confirm
          </Button>
        </form>
      </Box>
    </Box>
  );
}
