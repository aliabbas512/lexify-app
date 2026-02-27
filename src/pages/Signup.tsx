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
import { tokens } from "../theme";

const SignupSchema = Yup.object().shape({
  fullName: Yup.string().required("Full Name is required"),
  email: Yup.string().email("Invalid email").required("Email required"),
  password: Yup.string()
    .min(8, "Password must be 8 characters minimum")
    .required("Password required"),
  confirmPassword: Yup.string()
    .required("Confirm your password")
    .oneOf([Yup.ref("password")], "Passwords must match"),
});

export default function Signup() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const handleSignup = async (values: {
    fullName: string;
    email: string;
    password: string;
  }) => {
    setServerError(null);
    try {
      await api.post("/auth/signup", {
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      });
      navigate("/login");
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "response" in err &&
        err.response && typeof err.response === "object" && "data" in err.response &&
        err.response.data && typeof err.response.data === "object" && "message" in err.response.data
          ? String((err.response.data as { message?: string }).message)
          : "Sign up failed";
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
            Create Account
          </Typography>

          {serverError && (
            <Typography variant="body2" color="error" textAlign="center" mb={2}>
              {serverError}
            </Typography>
          )}

          <Formik
            initialValues={{
              fullName: "",
              email: "",
              password: "",
              confirmPassword: "",
            }}
            validationSchema={SignupSchema}
            onSubmit={(values) => handleSignup(values)}
          >
            {({ handleChange, values }) => (
              <Form>
                <TextField
                  fullWidth
                  name="fullName"
                  label="Full Name"
                  value={values.fullName}
                  onChange={handleChange}
                  margin="normal"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                    },
                  }}
                />
                <ErrorMessage
                  name="fullName"
                  render={(msg) => (
                    <Typography variant="caption" color="error">
                      {msg}
                    </Typography>
                  )}
                />

                <TextField
                  fullWidth
                  name="email"
                  label="Email"
                  value={values.email}
                  onChange={handleChange}
                  margin="normal"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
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

                <TextField
                  fullWidth
                  name="password"
                  label="Password"
                  type="password"
                  value={values.password}
                  onChange={handleChange}
                  margin="normal"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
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

                <TextField
                  fullWidth
                  name="confirmPassword"
                  label="Confirm Password"
                  type="password"
                  value={values.confirmPassword}
                  onChange={handleChange}
                  margin="normal"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                    },
                  }}
                />
                <ErrorMessage
                  name="confirmPassword"
                  render={(msg) => (
                    <Typography variant="caption" color="error">
                      {msg}
                    </Typography>
                  )}
                />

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
                  Create Account
                </Button>
              </Form>
            )}
          </Formik>

          {/* Footer */}
          <Box mt={3} textAlign="center" fontSize={14}>
            <Typography variant="body2" sx={{ color: tokens.textSecondary }}>
              Already have an account?{" "}
              <MuiLink
                component={RouterLink}
                to="/login"
                underline="hover"
                sx={{ color: tokens.accent, fontWeight: "bold" }}
              >
                Sign In
              </MuiLink>
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
