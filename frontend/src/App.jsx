import React, { useState } from "react";
import { Container, Paper, Box } from "@mui/material";
import Navbar from "./components/Navbar.jsx";
import Welcome from "./components/Welcome.jsx";
import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";
import PostPage from "./components/PostPage.jsx";

export default function App() {
  const [page, setPage] = useState("welcome"); // welcome | login | register | post
  const [apiKey, setApiKey] = useState("");
  const [user, setUser] = useState(null);

  const handleRegisterSuccess = () => setPage("login");
  const handleLoginSuccess = (apiKey, user) => {
    setApiKey(apiKey);
    setUser(user);
    setPage("post");
  };
  const handleLogout = () => {
    setApiKey("");
    setUser(null);
    setPage("welcome");
  };

  return (
    <Box sx={{
      minHeight: "100vh",
      bgcolor: "linear-gradient(135deg, #e0e7ff 0%, #fff 100%)",
    }}>
      <Navbar user={user} onLogout={handleLogout} />
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Paper elevation={6} sx={{ p: { xs: 2, sm: 4 }, borderRadius: 4 }}>
          {page === "welcome" && (
            <Welcome onLogin={() => setPage("login")} onRegister={() => setPage("register")} />
          )}
          {page === "register" && (
            <Register onSuccess={handleRegisterSuccess} onBack={() => setPage("welcome")} />
          )}
          {page === "login" && (
            <Login onSuccess={handleLoginSuccess} onBack={() => setPage("welcome")} />
          )}
          {page === "post" && (
            <PostPage apiKey={apiKey} user={user} />
          )}
        </Paper>
      </Container>
    </Box>
  );
}