"use client";
import {
  Box,
  Grid2,
  Avatar,
  Typography,
  MenuItem,
  Menu,
  Tooltip,
} from "@mui/material";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const router = useRouter();

  return (
    <Box sx={{ width: "100%", borderBottom: "1px solid #ccc" }}>
      <Grid2
        container
        spacing={12}
        sx={{
          flexDirection: "row",
          display: "flex",

          padding: "10px",
        }}
      >
        <Grid2 size={4} sx={{ display: "flex", alignItems: "center" }}>
          <Box onClick={() => router.push("/")} sx={{ cursor: "pointer" }}>
            <Image
              src="/logo/Grab_Final_Master_Logo.png"
              alt="GrabExpress Logo"
              width={100}
              height={100}
            />
          </Box>
        </Grid2>

        <Grid2 size={8} sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Box display={"flex"} alignItems={"center"}>
            <Typography variant="h6" sx={{ pr: 3 }}>
              Kimsinh
            </Typography>
            <Tooltip title="Account settings">
              <Avatar
                alt="User"
                src="https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50"
                sx={{ width: 50, height: 50 }}
                onClick={handleClick}
              />
            </Tooltip>
          </Box>
        </Grid2>
      </Grid2>
      <CustomMenu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        router={router}
      />
    </Box>
  );
}

function CustomMenu({
  anchorEl,
  onClose,
  open,
  router,
}: Readonly<{
  anchorEl: HTMLElement | null;
  onClose: () => void;
  open: boolean;
  router: ReturnType<typeof useRouter>;
}>) {
  return (
    <Menu anchorEl={anchorEl} open={open} onClose={onClose}>
      <MenuItem
        onClick={() => {
          router.push("/shop");
          onClose();
        }}
      >
        My Shop
      </MenuItem>
      <MenuItem
        onClick={() => {
          onClose();
          router.push("/register-shop");
        }}
      >
        Regiser Shop
      </MenuItem>
    </Menu>
  );
}
