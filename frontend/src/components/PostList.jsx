import React, { useEffect, useState } from "react";
import axios from "axios";
import { updatePost } from "../api.js";
import {
  Box, Typography, TextField, Button, Paper, Stack, Divider
} from "@mui/material";

const API_URL = "http://localhost:8080";

export default function PostList({ apiKey, user }) {
  const [posts, setPosts] = useState([]);
  const [editId, setEditId] = useState("");
  const [editContent, setEditContent] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    axios.get(`${API_URL}/posts`).then(res => setPosts(res.data.posts || []));
  }, [msg]);

  const handleEdit = (id, content) => {
    setEditId(id);
    setEditContent(content);
  };

  const handleUpdate = async (id) => {
    try {
      await updatePost(id, { content: editContent }, apiKey);
      setMsg("Cập nhật thành công!");
      setEditId("");
      setEditContent("");
    } catch (err) {
      setMsg(err.response?.data?.error || "Lỗi cập nhật");
    }
  };

  return (
    <Box>
      {posts.length === 0 && (
        <Typography color="text.secondary" align="center" mt={4}>
          Chưa có bài viết nào. Hãy là người đầu tiên đăng bài!
        </Typography>
      )}
      {posts.map(post => (
        <Paper key={post._id} sx={{ p: 2, my: 2, borderRadius: 2 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Box>
              {editId === post._id ? (
                <>
                  <TextField
                    value={editContent}
                    onChange={e => setEditContent(e.target.value)}
                    fullWidth
                    multiline
                  />
                  <Stack direction="row" spacing={1} mt={1}>
                    <Button onClick={() => handleUpdate(post._id)} variant="contained" size="small">
                      Lưu
                    </Button>
                    <Button onClick={() => setEditId("")} size="small">
                      Hủy
                    </Button>
                  </Stack>
                </>
              ) : (
                <>
                  <Typography variant="body1" sx={{ mb: 1 }}>
                    {post.content}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {new Date(post.createdAt).toLocaleString()}
                  </Typography>
                </>
              )}
            </Box>
            {apiKey && post.userId === user?._id && editId !== post._id && (
              <Button onClick={() => handleEdit(post._id, post.content)} size="small">
                Sửa
              </Button>
            )}
          </Stack>
        </Paper>
      ))}
      {msg && <Typography color="primary" mt={2}>{msg}</Typography>}
    </Box>
  );
}