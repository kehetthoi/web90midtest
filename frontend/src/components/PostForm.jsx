import React, { useState } from "react";
import { createPost } from "../api.js";
import { TextField, Button, Box, Typography, Stack } from "@mui/material";

export default function PostForm({ apiKey }) {
  const [content, setContent] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await createPost({ content }, apiKey);
      setMsg("Đăng bài thành công!");
      setContent("");
    } catch (err) {
      setMsg(err.response?.data?.error || "Lỗi đăng bài");
    }
  };

  return (
    <Box mb={3}>
      <form onSubmit={handleSubmit}>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <TextField
            label="Bạn đang nghĩ gì?"
            value={content}
            onChange={e => setContent(e.target.value)}
            fullWidth
            required
            multiline
            minRows={2}
          />
          <Button type="submit" variant="contained" sx={{ minWidth: 120, height: 56 }}>
            Đăng bài
          </Button>
        </Stack>
      </form>
      {msg && <Typography color="primary" mt={1}>{msg}</Typography>}
    </Box>
  );
}