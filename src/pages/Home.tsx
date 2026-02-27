import React from "react";
import {
  Box,
  Typography,
  Button,
  Container,
  Card,
  CardContent,
  Link as MuiLink,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import {
  Description as DescriptionIcon,
  Article as ArticleIcon,
  AutoFixHigh as AutoFixHighIcon,
  PictureAsPdf as PictureAsPdfIcon,
  Assignment as Step1Icon,
  Edit as Step2Icon,
  GetApp as Step3Icon,
} from "@mui/icons-material";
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

export default function Home() {
  return (
    <Box sx={{ backgroundColor: tokens.background }}>
      {/* Navbar */}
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
            <MuiLink component={RouterLink} to="/features" underline="none" sx={{ color: tokens.textMuted, fontSize: "16px" }}>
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

      {/* Hero Section */}
      <Box sx={{ py: 12 }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h3" fontWeight="bold" sx={{ color: tokens.primary, fontSize: { xs: 36, md: 56 }, lineHeight: 1.15, mb: 3 }}>
                Legal Documents.
                <br />
                Simplified.
              </Typography>
              <Typography variant="body1" sx={{ color: tokens.textSecondary, fontSize: 18, lineHeight: 1.6, mb: 4 }}>
                Create professional legal documents in minutes.
              </Typography>
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Button component={RouterLink} to="/signup" sx={{ ...primaryButtonSx, px: 4, py: 1.5, height: 52 }}>
                  Start Creating
                </Button>
                <Button
                  component={RouterLink}
                  to="/templates"
                  sx={{
                    border: `1px solid ${tokens.borderLight}`,
                    px: 4,
                    py: 1.5,
                    height: 52,
                    borderRadius: 10,
                    textTransform: "none",
                    color: tokens.textMuted,
                    "&:hover": { borderColor: tokens.accent, backgroundColor: "rgba(20,184,166,0.06)" },
                  }}
                >
                  View Templates
                </Button>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  backgroundColor: tokens.paper,
                  borderRadius: "16px",
                  minHeight: 420,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                <DescriptionIcon sx={{ fontSize: 80, color: tokens.accent }} />
                <Typography sx={{ color: tokens.textSecondary }}>Document Builder Preview</Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ backgroundColor: tokens.paper, py: 10 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {[
              { title: "Smart Legal Templates", desc: "Create professional legal documents in minutes.", icon: <ArticleIcon sx={{ fontSize: 48, color: tokens.accent, mb: 2 }} /> },
              { title: "Easy Document Builder", desc: "Build your document with guided form inputs.", icon: <AutoFixHighIcon sx={{ fontSize: 48, color: tokens.accent, mb: 2 }} /> },
              { title: "Instant PDF Export", desc: "Download signed documents instantly as PDF.", icon: <PictureAsPdfIcon sx={{ fontSize: 48, color: tokens.accent, mb: 2 }} /> },
            ].map((feature, index) => (
              <Grid size={{ xs: 12, md: 4 }} key={index}>
                <Card sx={{ borderRadius: "16px", boxShadow: "0 8px 24px rgba(0,0,0,0.06)", p: 3, height: "100%" }}>
                  <CardContent sx={{ p: 0 }}>
                    {feature.icon}
                    <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: tokens.primary }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: tokens.textSecondary }}>{feature.desc}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* How It Works */}
      <Box sx={{ backgroundColor: tokens.background, py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" fontWeight="bold" textAlign="center" sx={{ color: tokens.primary, mb: 6 }}>
            How It Works
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {[
              { step: "1", title: "Choose Template", desc: "Pick from agreements, NDAs, contracts & more.", icon: <Step1Icon sx={{ fontSize: 48, color: tokens.accent }} /> },
              { step: "2", title: "Fill Details", desc: "Complete the form with your information.", icon: <Step2Icon sx={{ fontSize: 48, color: tokens.accent }} /> },
              { step: "3", title: "Download PDF", desc: "Get your document ready to sign & share.", icon: <Step3Icon sx={{ fontSize: 48, color: tokens.accent }} /> },
            ].map((item) => (
              <Grid size={{ xs: 12, md: 4 }} key={item.step}>
                <Box textAlign="center" sx={{ p: 3 }}>
                  <Box sx={{ mb: 2 }}>{item.icon}</Box>
                  <Typography variant="h6" fontWeight="bold" sx={{ color: tokens.primary, mb: 1 }}>{item.title}</Typography>
                  <Typography variant="body2" sx={{ color: tokens.textSecondary }}>{item.desc}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ backgroundColor: tokens.paper, py: 10 }}>
        <Container maxWidth="md">
          <Box textAlign="center">
            <Typography variant="h4" fontWeight="bold" sx={{ color: tokens.primary, mb: 2 }}>
              Ready to simplify your legal paperwork?
            </Typography>
            <Typography variant="body1" sx={{ color: tokens.textSecondary }} mb={3}>
              Start creating legal documents in minutes.
            </Typography>
            <Button component={RouterLink} to="/signup" sx={{ ...primaryButtonSx, height: 52, px: 4, fontSize: "16px" }}>
              Get Started Free
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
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
