import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  IconButton,
  Chip,
  InputAdornment,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import {
  Search as SearchIcon,
  Description as DescriptionIcon,
  Edit as EditIcon,
  GetApp as DownloadIcon,
  Delete as DeleteIcon,
  ViewList as ViewListIcon,
  ViewModule as ViewModuleIcon,
} from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import { tokens } from "../theme";

type DocStatus = "all" | "draft" | "completed";
type ViewMode = "table" | "grid";

const mockDocuments = [
  { id: "1", name: "Rental Agreement", templateType: "Rental Agreement", status: "draft" as const, lastUpdated: "2024-01-15" },
  { id: "2", name: "NDA - Client XYZ", templateType: "NDA", status: "completed" as const, lastUpdated: "2024-01-14" },
  { id: "3", name: "Employment Contract", templateType: "Employment", status: "draft" as const, lastUpdated: "2024-01-12" },
];

export default function MyDocuments() {
  const [filter, setFilter] = useState<DocStatus>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("table");
  const [search, setSearch] = useState("");

  const filtered = mockDocuments.filter((doc) => {
    const matchStatus = filter === "all" || doc.status === filter;
    const matchSearch = !search || doc.name.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <AppLayout title="My Documents">
      <Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center", mb: 3 }}>
          <TextField
            placeholder="Search documents..."
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ minWidth: 260, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "text.secondary" }} />
                </InputAdornment>
              ),
            }}
          />
          <Box sx={{ display: "flex", gap: 0.5 }}>
            {(["all", "draft", "completed"] as const).map((opt) => (
              <Button
                key={opt}
                onClick={() => setFilter(opt)}
                size="small"
                sx={{
                  textTransform: "none",
                  backgroundColor: filter === opt ? tokens.accent : "transparent",
                  color: filter === opt ? "#fff" : tokens.textSecondary,
                  "&:hover": { backgroundColor: filter === opt ? tokens.accentHover : tokens.border },
                }}
              >
                {opt === "all" ? "All" : opt === "draft" ? "Draft" : "Completed"}
              </Button>
            ))}
          </Box>
          <Box sx={{ ml: "auto" }}>
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={(_, v) => v && setViewMode(v)}
              size="small"
              sx={{ "& .MuiToggleButton-root": { border: `1px solid ${tokens.border}`, borderRadius: "8px" } }}
            >
              <ToggleButton value="table"><ViewListIcon /></ToggleButton>
              <ToggleButton value="grid"><ViewModuleIcon /></ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </Box>

        {viewMode === "table" ? (
          <Box sx={{ border: `1px solid ${tokens.border}`, borderRadius: "12px", overflow: "hidden", backgroundColor: tokens.paper }}>
            <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 120px 120px 100px", gap: 2, p: 2, backgroundColor: tokens.background, fontWeight: 600, fontSize: "0.875rem", color: tokens.textSecondary }}>
              <span>Document Name</span>
              <span>Template Type</span>
              <span>Status</span>
              <span>Last Updated</span>
              <span>Actions</span>
            </Box>
            {filtered.map((doc) => (
              <Box
                key={doc.id}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 120px 120px 100px",
                  gap: 2,
                  p: 2,
                  alignItems: "center",
                  borderTop: `1px solid ${tokens.border}`,
                  "&:hover": { backgroundColor: tokens.background },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <DescriptionIcon sx={{ color: tokens.accent }} />
                  <Typography fontWeight={500} sx={{ color: tokens.primary }}>{doc.name}</Typography>
                </Box>
                <Typography variant="body2" sx={{ color: tokens.textSecondary }}>{doc.templateType}</Typography>
                <Chip
                  label={doc.status === "draft" ? "Draft" : "Completed"}
                  size="small"
                  sx={{
                    backgroundColor: doc.status === "draft" ? "#FEF3C7" : "#D1FAE5",
                    color: doc.status === "draft" ? "#92400E" : "#065F46",
                    fontWeight: 500,
                  }}
                />
                <Typography variant="body2" sx={{ color: tokens.textSecondary }}>{doc.lastUpdated}</Typography>
                <Box>
                  <IconButton component={RouterLink} to={`/builder/${doc.id}`} size="small" title="Edit">
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" title="Download"><DownloadIcon fontSize="small" /></IconButton>
                  <IconButton size="small" color="error" title="Delete"><DeleteIcon fontSize="small" /></IconButton>
                </Box>
              </Box>
            ))}
          </Box>
        ) : (
          <Grid container spacing={3}>
            {filtered.map((doc) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={doc.id}>
                <Card sx={{ borderRadius: "12px", boxShadow: "0 8px 24px rgba(0,0,0,0.06)", "&:hover": { boxShadow: "0 12px 28px rgba(0,0,0,0.1)" } }}>
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 1 }}>
                      <DescriptionIcon sx={{ color: tokens.accent, fontSize: 32 }} />
                      <Chip label={doc.status} size="small" sx={{ backgroundColor: doc.status === "draft" ? "#FEF3C7" : "#D1FAE5", color: doc.status === "draft" ? "#92400E" : "#065F46" }} />
                    </Box>
                    <Typography fontWeight="bold" gutterBottom sx={{ color: tokens.primary }}>{doc.name}</Typography>
                    <Typography variant="body2" sx={{ color: tokens.textSecondary }} mb={2}>{doc.templateType} · {doc.lastUpdated}</Typography>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <Button component={RouterLink} to={`/builder/${doc.id}`} size="small" startIcon={<EditIcon />} sx={{ color: tokens.accent, textTransform: "none" }}>Edit</Button>
                      <Button size="small" startIcon={<DownloadIcon />} sx={{ color: tokens.textSecondary, textTransform: "none" }}>Download</Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {filtered.length === 0 && (
          <Box py={8} textAlign="center">
            <DescriptionIcon sx={{ fontSize: 64, color: tokens.borderLight }} />
            <Typography sx={{ color: tokens.textSecondary }} mt={1}>No documents found</Typography>
          </Box>
        )}
      </Box>
    </AppLayout>
  );
}
