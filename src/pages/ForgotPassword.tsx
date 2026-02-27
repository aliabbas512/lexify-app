import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Container,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { tokens } from "../theme";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSent(true);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: tokens.gradient,
        py: 4,
        px: 2,
        boxSizing: "border-box",
      }}
    >
      <Container maxWidth="sm" sx={{ py: 2 }}>
        <Box
          sx={{
            p: 5,
            borderRadius: "20px",
            backgroundColor: tokens.paper,
            boxShadow: tokens.shadowCard,
            transition: "transform 0.3s, box-shadow 0.3s",
            "&:hover": {
              transform: "translateY(-4px)",
              boxShadow: "0 24px 70px rgba(0,0,0,0.3)",
            },
          }}
        >
          <Typography variant="h5" fontWeight="bold" textAlign="center" mb={1} sx={{ color: tokens.primary }}>
            Lexify
          </Typography>
          <Typography variant="h4" fontWeight="bold" textAlign="center" mb={3} sx={{ color: tokens.primary }}>
            Reset Password
          </Typography>

          {sent ? (
            <Box textAlign="center" py={2}>
              <Typography variant="body2" sx={{ color: tokens.textSecondary }} mb={2}>
                We've sent a reset link to <strong>{email}</strong>. Check your inbox.
              </Typography>
              <Button
                component={RouterLink}
                to="/login"
                sx={{
                  height: 52,
                  borderRadius: "10px",
                  backgroundColor: tokens.accent,
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: "16px",
                  textTransform: "none",
                  boxShadow: tokens.shadowButton,
                  "&:hover": { backgroundColor: tokens.accentHover },
                }}
              >
                Back to Login
              </Button>
            </Box>
          ) : (
            <form onSubmit={handleSubmit}>
              <Typography variant="body2" sx={{ color: tokens.textSecondary }} mb={1}>
                Enter your email and we'll send a reset link.
              </Typography>
              <TextField
                fullWidth
                type="email"
                label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
              />
              <Button
                type="submit"
                fullWidth
                disabled={loading}
                sx={{
                  height: "52px",
                  borderRadius: "10px",
                  backgroundColor: tokens.accent,
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: "16px",
                  textTransform: "none",
                  boxShadow: tokens.shadowButton,
                  "&:hover": { backgroundColor: tokens.accentHover },
                }}
              >
                {loading ? "Sending…" : "Send Reset Link"}
              </Button>
            </form>
          )}

          <Box mt={3} textAlign="center">
            <Typography
              component={RouterLink}
              to="/login"
              variant="body2"
              sx={{ color: tokens.accent, fontWeight: "bold", textDecoration: "none" }}
            >
              Back to Login
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
