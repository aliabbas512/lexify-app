import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { tokens } from "../theme";

export default function NotFound404() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: tokens.background,
        px: 2,
      }}
    >
      <Typography
        variant="h1"
        fontWeight="bold"
        sx={{ color: tokens.primary, fontSize: { xs: 80, sm: 120 } }}
      >
        404
      </Typography>
      <Typography
        variant="h5"
        textAlign="center"
        mt={1}
        mb={3}
        sx={{ color: tokens.textSecondary }}
      >
        Oops! Page not found
      </Typography>
      <Typography
        variant="body1"
        textAlign="center"
        mb={4}
        sx={{ color: tokens.textSecondary }}
      >
        The page you're looking for doesn't exist or has been moved.
      </Typography>
      <Button
        component={RouterLink}
        to="/"
        sx={{
          height: 52,
          px: 4,
          borderRadius: 10,
          backgroundColor: tokens.accent,
          color: "#fff",
          fontWeight: "bold",
          fontSize: "16px",
          textTransform: "none",
          boxShadow: tokens.shadowButton,
          "&:hover": { backgroundColor: tokens.accentHover },
        }}
      >
        Go Back Home
      </Button>
    </Box>
  );
}
