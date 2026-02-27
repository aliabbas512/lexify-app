import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  FormControlLabel,
  Switch,
  Alert,
} from "@mui/material";
import AppLayout from "../components/AppLayout";
import { tokens } from "../theme";

export default function Settings() {
  const [profile, setProfile] = useState({ name: "Ali", email: "ali@example.com" });
  const [password, setPassword] = useState({ old: "", new: "", confirm: "" });
  const [notifications, setNotifications] = useState({ email: true, updates: true });
  const [saved, setSaved] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPassword({ old: "", new: "", confirm: "" });
  };

  const primaryBtnSx = {
    height: 44,
    px: 3,
    borderRadius: "10px",
    backgroundColor: tokens.accent,
    color: "#fff",
    fontWeight: "bold" as const,
    textTransform: "none" as const,
    boxShadow: tokens.shadowButton,
    "&:hover": { backgroundColor: tokens.accentHover },
  };

  return (
    <AppLayout title="Settings">
      <Box sx={{ maxWidth: 640 }}>
        <Typography variant="h6" fontWeight="bold" sx={{ color: tokens.primary, mb: 2 }}>
          Profile Info
        </Typography>
        <Box component="form" onSubmit={handleSaveProfile} sx={{ p: 3, borderRadius: "12px", backgroundColor: tokens.paper, border: `1px solid ${tokens.border}`, mb: 4 }}>
          <TextField fullWidth label="Name" value={profile.name} onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))} sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }} />
          <TextField fullWidth label="Email" type="email" value={profile.email} onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))} sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }} />
          {saved && <Alert severity="success" sx={{ mb: 2 }}>Profile updated.</Alert>}
          <Button type="submit" sx={primaryBtnSx}>Save Changes</Button>
        </Box>

        <Typography variant="h6" fontWeight="bold" sx={{ color: tokens.primary, mb: 2 }}>
          Change Password
        </Typography>
        <Box component="form" onSubmit={handleUpdatePassword} sx={{ p: 3, borderRadius: "12px", backgroundColor: tokens.paper, border: `1px solid ${tokens.border}`, mb: 4 }}>
          <TextField fullWidth type="password" label="Old Password" value={password.old} onChange={(e) => setPassword((p) => ({ ...p, old: e.target.value }))} sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }} />
          <TextField fullWidth type="password" label="New Password" value={password.new} onChange={(e) => setPassword((p) => ({ ...p, new: e.target.value }))} sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }} />
          <TextField fullWidth type="password" label="Confirm New Password" value={password.confirm} onChange={(e) => setPassword((p) => ({ ...p, confirm: e.target.value }))} sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }} />
          <Button type="submit" sx={primaryBtnSx}>Update Password</Button>
        </Box>

        <Typography variant="h6" fontWeight="bold" sx={{ color: tokens.primary, mb: 2 }}>
          Notification Preferences
        </Typography>
        <Box sx={{ p: 3, borderRadius: "12px", backgroundColor: tokens.paper, border: `1px solid ${tokens.border}`, mb: 4 }}>
          <FormControlLabel control={<Switch checked={notifications.email} onChange={(e) => setNotifications((n) => ({ ...n, email: e.target.checked }))} sx={{ "& .MuiSwitch-switchBase.Mui-checked": { color: tokens.accent } }} />} label="Email notifications" />
          <FormControlLabel control={<Switch checked={notifications.updates} onChange={(e) => setNotifications((n) => ({ ...n, updates: e.target.checked }))} sx={{ "& .MuiSwitch-switchBase.Mui-checked": { color: tokens.accent } }} />} label="Product updates" />
        </Box>

        <Typography variant="h6" fontWeight="bold" color="error" mb={2}>
          Delete Account
        </Typography>
        <Box sx={{ p: 3, borderRadius: "12px", border: "1px solid #FECACA", backgroundColor: "#FEF2F2" }}>
          <Typography variant="body2" sx={{ color: tokens.textSecondary }} mb={2}>
            Once you delete your account, all your documents and data will be permanently removed.
          </Typography>
          <Button variant="outlined" color="error" sx={{ textTransform: "none", borderRadius: "10px" }}>Delete Account</Button>
        </Box>
      </Box>
    </AppLayout>
  );
}
