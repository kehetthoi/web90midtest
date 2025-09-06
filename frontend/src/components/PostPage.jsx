import React from "react";
import { Box, Typography, Divider } from "@mui/material";
import PostForm from "./PostForm.jsx";
import PostList from "./PostList.jsx";

export default function PostPage({ apiKey, user }) {
  return (
    <Box>
      <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
        Bảng tin
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <PostForm apiKey={apiKey} />
      <PostList apiKey={apiKey} user={user} />
    </Box>
  );
}