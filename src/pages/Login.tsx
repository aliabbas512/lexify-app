import React, { useState } from "react";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Link as MuiLink,
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";
import { tokens } from "../theme";

const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email required"),
  password: Yup.string().required("Password required"),
});

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);

  const handleLogin = async (values: { email: string; password: string }) => {
    setServerError(null);
    try {
      const res = await api.post<{ token: string }>("/auth/login", values);
      login(res.data.token);
      navigate("/dashboard");
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "response" in err &&
        err.response && typeof err.response === "object" && "data" in err.response &&
        err.response.data && typeof err.response.data === "object" && "message" in err.response.data
          ? String((err.response.data as { message?: string }).message)
          : "Login failed";
      setServerError(message);
    }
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
            overflow: "visible",
            "&:hover": {
              transform: "translateY(-4px)",
              boxShadow: "0 24px 70px rgba(0,0,0,0.3)",
            },
          }}
        >
          {/* Logo */}
          <Typography
            variant="h5"
            fontWeight="bold"
            textAlign="center"
            mb={1}
            sx={{ color: tokens.primary }}
          >
            Lexify
          </Typography>

          {/* Heading */}
          <Typography
            variant="h4"
            fontWeight="bold"
            textAlign="center"
            mb={3}
            sx={{ color: tokens.primary }}
          >
            Welcome Back 👋
          </Typography>

          {serverError && (
            <Typography variant="body2" color="error" textAlign="center" mb={2}>
              {serverError}
            </Typography>
          )}

          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={LoginSchema}
            onSubmit={handleLogin}
          >
            {({ handleChange, values }) => (
              <Form>
                {/* Email */}
                <TextField
                  fullWidth
                  name="email"
                  label="Email"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  margin="normal"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                    },
                    "& .MuiOutlinedInput-root.Mui-focused": {
                      boxShadow: "0 0 0 3px rgba(20,184,166,0.2)",
                    },
                  }}
                />
                <ErrorMessage
                  name="email"
                  render={(msg) => (
                    <Typography variant="caption" color="error">
                      {msg}
                    </Typography>
                  )}
                />

                {/* Password */}
                <TextField
                  fullWidth
                  name="password"
                  label="Password"
                  type="password"
                  autoComplete="current-password"
                  value={values.password}
                  onChange={handleChange}
                  margin="normal"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                    },
                    "& .MuiOutlinedInput-root.Mui-focused": {
                      boxShadow: "0 0 0 3px rgba(20,184,166,0.2)",
                    },
                  }}
                />
                <ErrorMessage
                  name="password"
                  render={(msg) => (
                    <Typography variant="caption" color="error">
                      {msg}
                    </Typography>
                  )}
                />

                {/* Forgot Password */}
                <Box textAlign="right" mt={2}>
                  <MuiLink
                    component={RouterLink}
                    to="/forgot-password"
                    underline="hover"
                    sx={{ fontSize: 14, color: tokens.accent }}
                  >
                    Forgot Password?
                  </MuiLink>
                </Box>

                {/* Login Button */}
                <Button
                  type="submit"
                  fullWidth
                  sx={{
                    mt: 3,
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
                  Log In
                </Button>
              </Form>
            )}
          </Formik>

          {/* Footer */}
          <Box mt={3} textAlign="center" fontSize={14}>
            <Typography variant="body2" sx={{ color: tokens.textSecondary }}>
              Don't have an account?{" "}
              <MuiLink
                component={RouterLink}
                to="/signup"
                underline="hover"
                sx={{ color: tokens.accent, fontWeight: "bold" }}
              >
                Sign Up
              </MuiLink>
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
