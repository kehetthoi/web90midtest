import React, { useState } from "react";
import { login } from "../api.js";
import {
  TextField,
  Button,
  Typography,
  Box,
  Stack,
  Avatar,
  InputAdornment,
  IconButton,
  Paper
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import EmailIcon from "@mui/icons-material/Email";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export default function Login({ onSuccess, onBack }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await login(form);
      setMsg("Đăng nhập thành công! Đang chuyển...");
      setTimeout(() => onSuccess(res.data.apiKey, { email: form.email }), 1000);
    } catch (err) {
      setMsg(err.response?.data?.error || "Lỗi đăng nhập");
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
          <Avatar sx={{ bgcolor: "primary.main", width: 56, height: 56 }}>
            <LockOutlinedIcon fontSize="large" />
          </Avatar>
          <Typography variant="h5" fontWeight={700}>
            Đăng nhập
          </Typography>
        </Stack>
        <form onSubmit={handleSubmit}>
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
                  <EmailIcon color="primary" />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            label="Mật khẩu"
            name="password"
            type={showPassword ? "text" : "password"}
            value={form.password}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(v => !v)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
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
              Đăng nhập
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