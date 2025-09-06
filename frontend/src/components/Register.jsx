import React, { useState } from "react";
import { register } from "../api.js";
import {
  TextField,
  Button,
  Typography,
  Box,
  Stack,
  Avatar,
  InputAdornment,
  Paper
} from "@mui/material";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import EmailIcon from "@mui/icons-material/Email";
import PersonIcon from "@mui/icons-material/Person";
import LockIcon from "@mui/icons-material/Lock";

export default function Register({ onSuccess, onBack }) {
  const [form, setForm] = useState({ userName: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await register(form);
      setMsg("Đăng ký thành công! Chuyển sang đăng nhập...");
      setTimeout(() => onSuccess(), 1200);
    } catch (err) {
      setMsg(err.response?.data?.error || "Lỗi đăng ký");
    }
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight="60vh"
    >
      <Paper elevation={4} sx={{ p: 4, borderRadius: 4, minWidth: 340 }}>
        <Stack alignItems="center" spacing={1} mb={2}>
          <Avatar sx={{ bgcolor: "secondary.main", width: 56, height: 56 }}>
            <PersonAddAlt1Icon fontSize="large" />
          </Avatar>
          <Typography variant="h5" fontWeight={700}>
            Đăng ký tài khoản
          </Typography>
        </Stack>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Tên"
            name="userName"
            value={form.userName}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon color="secondary" />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            label="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon color="secondary" />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            label="Mật khẩu"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon color="secondary" />
                </InputAdornment>
              ),
            }}
          />
          <Stack direction="row" spacing={2} mt={2}>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              sx={{ fontWeight: 600 }}
            >
              Đăng ký
            </Button>
            <Button
              variant="outlined"
              onClick={onBack}
              fullWidth
              size="large"
              sx={{ fontWeight: 600 }}
            >
              Quay lại
            </Button>
          </Stack>
        </form>
        {msg && (
          <Typography
            color={msg.includes("thành công") ? "primary" : "error"}
            mt={2}
            align="center"
          >
            {msg}
          </Typography>
        )}
      </Paper>
    </Box>
  );
}