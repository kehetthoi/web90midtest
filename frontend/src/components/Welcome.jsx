import React from "react";
import { Box, Typography, Button, Stack } from "@mui/material";

export default function Welcome({ onLogin, onRegister }) {
  return (
    <Box textAlign="center" py={8}>
      <Typography variant="h2" fontWeight={700} color="primary" gutterBottom>
        Chào mừng đến với Web90 Social!
      </Typography>
      <Typography variant="h6" color="text.secondary" gutterBottom>
        Nơi bạn có thể chia sẻ cảm xúc, kết nối bạn bè và cập nhật bảng tin mỗi ngày.
      </Typography>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={3} justifyContent="center" mt={6}>
        <Button variant="contained" size="large" onClick={onLogin}>
          Đăng nhập
        </Button>
        <Button variant="outlined" size="large" onClick={onRegister}>
          Đăng ký
        </Button>
      </Stack>
    </Box>
  );
}