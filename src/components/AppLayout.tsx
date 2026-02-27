import React, { useState } from "react";
import { useNavigate, Link as RouterLink, useLocation } from "react-router-dom";
import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Drawer,
  IconButton,
  TextField,
  InputAdornment,
  Avatar,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Description as DocumentsIcon,
  Article as TemplatesIcon,
  Add as CreateIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Menu as MenuIcon,
  Search as SearchIcon,
} from "@mui/icons-material";
import { useAuth } from "../contexts/AuthContext";
import { tokens } from "../theme";

const DRAWER_WIDTH = 260;
const SIDEBAR_BG = tokens.primary;
const SIDEBAR_TEXT = "#94A3B8";
const SIDEBAR_ACTIVE = tokens.accent;

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: <DashboardIcon /> },
  { to: "/my-documents", label: "My Documents", icon: <DocumentsIcon /> },
  { to: "/templates", label: "Templates", icon: <TemplatesIcon /> },
  { to: "/builder/new", label: "Create New", icon: <CreateIcon /> },
  { to: "/settings", label: "Settings", icon: <SettingsIcon /> },
];

type AppLayoutProps = {
  title?: string;
  children: React.ReactNode;
  builderId?: string;
};

export default function AppLayout({ title, children, builderId }: AppLayoutProps) {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path: string) => {
    if (path === "/builder/new") return location.pathname.startsWith("/builder");
    return location.pathname === path;
  };

  const drawerContent = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column", backgroundColor: SIDEBAR_BG }}>
      <Box sx={{ p: 2, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Typography variant="h6" fontWeight="bold" sx={{ color: "#fff" }}>
          Lexify
        </Typography>
      </Box>
      <List sx={{ flex: 1, pt: 1, px: 1 }}>
        {navItems.map((item) => (
          <ListItemButton
            key={item.to}
            component={RouterLink}
            to={item.to === "/builder/new" ? "/templates" : item.to}
            onClick={() => isMobile && setDrawerOpen(false)}
            sx={{
              borderRadius: "10px",
              mb: 0.5,
              color: isActive(item.to) ? SIDEBAR_ACTIVE : SIDEBAR_TEXT,
              "&:hover": { backgroundColor: "rgba(255,255,255,0.06)", color: "#fff" },
              ...(isActive(item.to) && { backgroundColor: "rgba(20,184,166,0.15)", color: SIDEBAR_ACTIVE }),
              "& .MuiListItemIcon-root": { color: "inherit", minWidth: 40 },
            }}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 500 }} />
          </ListItemButton>
        ))}
      </List>
      <Box sx={{ p: 1, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: "10px",
            color: SIDEBAR_TEXT,
            "&:hover": { backgroundColor: "rgba(239,68,68,0.15)", color: "#F87171" },
            "& .MuiListItemIcon-root": { minWidth: 40 },
          }}
        >
          <ListItemIcon sx={{ color: "inherit" }}><LogoutIcon /></ListItemIcon>
          <ListItemText primary="Logout" primaryTypographyProps={{ fontWeight: 500 }} />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: tokens.background }}>
      {isMobile && (
        <Drawer
          variant="temporary"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            "& .MuiDrawer-paper": { width: DRAWER_WIDTH, boxSizing: "border-box", border: "none" },
          }}
        >
          {drawerContent}
        </Drawer>
      )}

      {!isMobile && (
        <Drawer
          variant="permanent"
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: DRAWER_WIDTH,
              boxSizing: "border-box",
              border: "none",
              backgroundColor: SIDEBAR_BG,
            },
          }}
        >
          {drawerContent}
        </Drawer>
      )}

      <Box component="main" sx={{ flexGrow: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Box
          sx={{
            height: 64,
            px: 3,
            display: "flex",
            alignItems: "center",
            gap: 2,
            backgroundColor: tokens.paper,
            borderBottom: `1px solid ${tokens.border}`,
          }}
        >
          {isMobile && (
            <IconButton onClick={() => setDrawerOpen(true)} edge="start" aria-label="menu">
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h6" fontWeight="600" sx={{ color: tokens.primary }}>
            Hi, Ali 👋
          </Typography>
          <TextField
            size="small"
            placeholder="Search..."
            sx={{
              maxWidth: 320,
              flex: 1,
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
                backgroundColor: tokens.background,
                "& fieldset": { borderColor: tokens.border },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: tokens.textSecondary, fontSize: 20 }} />
                </InputAdornment>
              ),
            }}
          />
          <Avatar sx={{ width: 40, height: 40, backgroundColor: tokens.accent }}>A</Avatar>
        </Box>

        <Box sx={{ p: 3, flex: 1 }}>{children}</Box>
      </Box>
    </Box>
  );
}
