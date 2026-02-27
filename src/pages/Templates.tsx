import React, { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import Grid from "@mui/material/Grid";
import {
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  InputAdornment,
  Box,
} from "@mui/material";
import { Search as SearchIcon, Description as DocIcon } from "@mui/icons-material";
import AppLayout from "../components/AppLayout";
import { tokens } from "../theme";

const categories = ["All", "Agreements", "Business", "Personal", "Legal Notices"];

const templates = [
  { id: "rent", title: "Rental Agreement", desc: "Standard rental/lease agreement for residential property.", category: "Agreements" },
  { id: "nda", title: "Non-Disclosure Agreement", desc: "Protect confidential information between parties.", category: "Business" },
  { id: "employment", title: "Employment Contract", desc: "Full-time or contract employment terms.", category: "Business" },
  { id: "affidavit", title: "Affidavit", desc: "Sworn statement for legal proceedings.", category: "Legal Notices" },
  { id: "lease", title: "Commercial Lease", desc: "Lease agreement for commercial property.", category: "Agreements" },
  { id: "partnership", title: "Partnership Agreement", desc: "Terms between business partners.", category: "Business" },
];

export default function Templates() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = templates.filter((t) => {
    const matchSearch = !search || t.title.toLowerCase().includes(search.toLowerCase()) || t.desc.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || t.category === category;
    return matchSearch && matchCat;
  });

  return (
    <AppLayout title="Templates">
      <Box>
        <Typography variant="h5" fontWeight="bold" sx={{ color: tokens.primary, mb: 2 }}>
          Templates
        </Typography>
        <TextField
          placeholder="Search templates..."
          size="medium"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            mb: 3,
            maxWidth: 400,
            "& .MuiOutlinedInput-root": { borderRadius: "10px", backgroundColor: tokens.paper },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: tokens.textSecondary }} />
              </InputAdornment>
            ),
          }}
        />
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
          {categories.map((cat) => (
            <Button
              key={cat}
              size="small"
              onClick={() => setCategory(cat)}
              sx={{
                textTransform: "none",
                borderRadius: "8px",
                backgroundColor: category === cat ? tokens.accent : tokens.border,
                color: category === cat ? "#fff" : tokens.textMuted,
                "&:hover": {
                  backgroundColor: category === cat ? tokens.accentHover : tokens.borderLight,
                },
              }}
            >
              {cat}
            </Button>
          ))}
        </Box>

        <Grid container spacing={3}>
          {filtered.map((t) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={t.id}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: "16px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
                  display: "flex",
                  flexDirection: "column",
                  "&:hover": { boxShadow: "0 12px 28px rgba(0,0,0,0.1)" },
                }}
              >
                <CardContent sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
                  <Box sx={{ mb: 2 }}>
                    <DocIcon sx={{ fontSize: 48, color: tokens.accent, mb: 1 }} />
                    <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: tokens.primary }}>
                      {t.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: tokens.textSecondary }}>
                      {t.desc}
                    </Typography>
                  </Box>
                  <Button
                    component={RouterLink}
                    to={`/builder/${t.id}`}
                    fullWidth
                    sx={{
                      mt: "auto",
                      height: 44,
                      borderRadius: "10px",
                      backgroundColor: tokens.accent,
                      color: "#fff",
                      fontWeight: "bold",
                      textTransform: "none",
                      boxShadow: tokens.shadowButton,
                      "&:hover": { backgroundColor: tokens.accentHover },
                    }}
                  >
                    Use Template
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {filtered.length === 0 && (
          <Box py={8} textAlign="center">
            <DocIcon sx={{ fontSize: 64, color: tokens.borderLight }} />
            <Typography sx={{ color: tokens.textSecondary }} mt={1}>No templates match your search.</Typography>
          </Box>
        )}
      </Box>
    </AppLayout>
  );
}
