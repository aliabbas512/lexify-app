import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  IconButton,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import {
  Description as DocIcon,
  Edit as EditIcon,
  CheckCircle as DoneIcon,
  GetApp as DownloadIcon,
  Add as AddIcon,
} from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import { tokens } from "../theme";

const stats = [
  { label: "Total Docs", value: "12", icon: <DocIcon sx={{ fontSize: 28, color: tokens.accent }} /> },
  { label: "Drafts", value: "3", icon: <EditIcon sx={{ fontSize: 28, color: "#F59E0B" }} /> },
  { label: "Completed", value: "9", icon: <DoneIcon sx={{ fontSize: 28, color: "#10B981" }} /> },
  { label: "Downloads", value: "24", icon: <DownloadIcon sx={{ fontSize: 28, color: "#6366F1" }} /> },
];

const recentDocs = [
  { id: "1", name: "Rental Agreement", templateType: "Rental Agreement", status: "draft" as const, lastUpdated: "Jan 15, 2024" },
  { id: "2", name: "NDA - Client XYZ", templateType: "NDA", status: "completed" as const, lastUpdated: "Jan 14, 2024" },
  { id: "3", name: "Employment Contract", templateType: "Employment", status: "draft" as const, lastUpdated: "Jan 12, 2024" },
];

export default function Dashboard() {
  return (
    <AppLayout title="Dashboard">
      <Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
          <Typography variant="h5" fontWeight="bold" sx={{ color: tokens.primary }}>
            Overview
          </Typography>
          <Button
            component={RouterLink}
            to="/templates"
            startIcon={<AddIcon />}
            sx={{
              height: 44,
              px: 2,
              borderRadius: "10px",
              backgroundColor: tokens.accent,
              color: "#fff",
              fontWeight: "bold",
              textTransform: "none",
              boxShadow: tokens.shadowButton,
              "&:hover": { backgroundColor: tokens.accentHover },
            }}
          >
            Create New
          </Button>
        </Box>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat, i) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
              <Card
                sx={{
                  borderRadius: "12px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
                  "&:hover": { boxShadow: "0 12px 28px rgba(0,0,0,0.08)" },
                }}
              >
                <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box sx={{ p: 1.5, borderRadius: "10px", backgroundColor: tokens.background }}>
                    {stat.icon}
                  </Box>
                  <Box>
                    <Typography variant="h4" fontWeight="bold" sx={{ color: tokens.primary }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" sx={{ color: tokens.textSecondary }}>
                      {stat.label}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Typography variant="h6" fontWeight="bold" sx={{ color: tokens.primary, mb: 2 }}>
          Recent Documents
        </Typography>
        <Box
          sx={{
            border: `1px solid ${tokens.border}`,
            borderRadius: "12px",
            overflow: "hidden",
            backgroundColor: tokens.paper,
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 120px 120px 80px",
              gap: 2,
              p: 2,
              backgroundColor: tokens.background,
              fontWeight: 600,
              fontSize: "0.875rem",
              color: tokens.textSecondary,
            }}
          >
            <span>Document Name</span>
            <span>Template Type</span>
            <span>Status</span>
            <span>Last Updated</span>
            <span></span>
          </Box>
          {recentDocs.map((doc) => (
            <Box
              key={doc.id}
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 120px 120px 80px",
                gap: 2,
                p: 2,
                alignItems: "center",
                borderTop: `1px solid ${tokens.border}`,
                "&:hover": { backgroundColor: tokens.background },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <DocIcon sx={{ color: tokens.accent }} />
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
              <Button
                component={RouterLink}
                to={`/builder/${doc.id}`}
                size="small"
                sx={{ color: tokens.accent, textTransform: "none", fontWeight: 600 }}
              >
                Edit
              </Button>
            </Box>
          ))}
        </Box>
      </Box>
    </AppLayout>
  );
}
