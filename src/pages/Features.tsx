import React from "react";
import {
  Box,
  Typography,
  Button,
  Container,
  Link as MuiLink,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { tokens } from "../theme";

const primaryButtonSx = {
  backgroundColor: tokens.accent,
  color: "#fff",
  px: 3,
  borderRadius: 10,
  textTransform: "none",
  fontWeight: "bold",
  boxShadow: tokens.shadowButton,
  "&:hover": { backgroundColor: tokens.accentHover },
};

export default function Features() {
  return (
    <Box sx={{ backgroundColor: tokens.background, minHeight: "100vh" }}>
      {/* Navbar - same as Home */}
      <Box
        sx={{
          height: "80px",
          display: "flex",
          alignItems: "center",
          borderBottom: `1px solid ${tokens.border}`,
          backgroundColor: tokens.paper,
        }}
      >
        <Container maxWidth="lg" sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <MuiLink component={RouterLink} to="/" underline="none" sx={{ color: tokens.primary, fontWeight: "bold", fontSize: "24px" }}>
            Lexify
          </MuiLink>
          <Box sx={{ display: "flex", gap: 4, alignItems: "center" }}>
            <MuiLink component={RouterLink} to="/features" underline="none" sx={{ color: tokens.accent, fontWeight: 600, fontSize: "16px" }}>
              Features
            </MuiLink>
            <MuiLink component={RouterLink} to="/templates" underline="none" sx={{ color: tokens.textMuted, fontSize: "16px" }}>
              Templates
            </MuiLink>
            <MuiLink component={RouterLink} to="/pricing" underline="none" sx={{ color: tokens.textMuted, fontSize: "16px" }}>
              Pricing
            </MuiLink>
            <Button component={RouterLink} to="/login" sx={{ color: tokens.textSecondary, textTransform: "none", fontWeight: 500 }}>
              Login
            </Button>
            <Button component={RouterLink} to="/signup" sx={{ ...primaryButtonSx, height: 44, px: 3 }}>
              Sign Up
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Main content */}
      <Box sx={{ py: 12 }}>
        <Container maxWidth="md">
          <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ color: tokens.primary }}>
            Features
          </Typography>
          <Typography variant="body1" sx={{ color: tokens.textSecondary, mb: 3 }}>
            Smart templates, document builder, and PDF export. More details coming soon.
          </Typography>
          <Button component={RouterLink} to="/" sx={{ ...primaryButtonSx, height: 52, px: 4 }}>
            Back to Home
          </Button>
        </Container>
      </Box>

      {/* Footer - same as Home */}
      <Box sx={{ borderTop: `1px solid ${tokens.border}`, backgroundColor: tokens.background, py: 4 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 3, alignItems: "center" }}>
            <MuiLink component={RouterLink} to="/" underline="hover" sx={{ color: tokens.textSecondary, fontSize: 14 }}>About</MuiLink>
            <MuiLink href="#" underline="hover" sx={{ color: tokens.textSecondary, fontSize: 14 }}>Contact</MuiLink>
            <MuiLink href="#" underline="hover" sx={{ color: tokens.textSecondary, fontSize: 14 }}>Privacy Policy</MuiLink>
            <MuiLink href="#" underline="hover" sx={{ color: tokens.textSecondary, fontSize: 14 }}>Terms</MuiLink>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
