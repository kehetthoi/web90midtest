import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

export default function Navbar({ user, onLogout }) {
  return (
    <AppBar position="static" color="primary" sx={{ mb: 4 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
          Web90 Social
        </Typography>
        {user && (
          <Box display="flex" alignItems="center">
            <Typography variant="subtitle1" sx={{ mr: 2 }}>
              {user.userName || user.email}
            </Typography>
            <Button color="inherit" onClick={onLogout}>
              Đăng xuất
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}