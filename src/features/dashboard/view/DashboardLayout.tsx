import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Divider from "@mui/material/Divider";
import Tooltip from "@mui/material/Tooltip";
import InputBase from "@mui/material/InputBase";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/DashboardOutlined";
import PeopleIcon from "@mui/icons-material/PeopleOutlined";
import SettingsIcon from "@mui/icons-material/SettingsOutlined";
import BarChartIcon from "@mui/icons-material/InsightsOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import SearchIcon from "@mui/icons-material/Search";
import HelpOutlineIcon from "@mui/icons-material/HelpOutlined";
import AppsIcon from "@mui/icons-material/Apps";
import PointOfSaleOutlinedIcon from "@mui/icons-material/PointOfSaleOutlined";
import useAuthStore from "@/features/auth/model/store";
import authService from "@/features/auth/model/auth-service";

const DRAWER_WIDTH = 256;

const navItems = [
  { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
  { text: "POS", icon: <PointOfSaleOutlinedIcon />, path: "/dashboard/pos" },
  { text: "Analytics", icon: <BarChartIcon />, path: "/dashboard/analytics" },
  { text: "Users", icon: <PeopleIcon />, path: "/dashboard/users" },
  { text: "Settings", icon: <SettingsIcon />, path: "/dashboard/settings" },
];


export default function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAuthStore((s) => s.user);

  const handleLogout = async () => {
    setAnchorEl(null);
    await authService.logout();
    navigate("/login");
  };

  const userInitial = user?.name?.charAt(0)?.toUpperCase()
    || user?.email?.charAt(0)?.toUpperCase()
    || "U";

  const avatarColors = [
    "#1a73e8", "#ea4335", "#34a853", "#fbbc04",
    "#a142f4", "#e8710a", "#f538a0", "#24c1e0",
  ];
  const avatarColor = avatarColors[
    (user?.email || "").charCodeAt(0) % avatarColors.length
  ];

  const drawerContent = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>

      <Toolbar sx={{ px: 2, minHeight: "64px !important" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: "8px",
              background: "linear-gradient(135deg, #4285f4 25%, #34a853 50%, #fbbc04 75%, #ea4335 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              sx={{
                color: "#fff",
                fontSize: "16px",
                fontWeight: 700,
                fontFamily: '"DM Sans", sans-serif',
                lineHeight: 1,
              }}
            >
              A
            </Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                color: "#202124",
                fontSize: "16px",
                fontWeight: 600,
                fontFamily: '"DM Sans", sans-serif',
                lineHeight: 1.2,
              }}
            >
              ArtiFood
            </Typography>
            <Typography
              sx={{
                color: "#5f6368",
                fontSize: "11px",
                fontFamily: '"Roboto", sans-serif',
                lineHeight: 1,
              }}
            >
              Admin Console
            </Typography>
          </Box>
        </Box>
      </Toolbar>

      <List sx={{ flex: 1, pt: 1, px: 0 }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: "2px", px: 1 }}>
              <ListItemButton
                onClick={() => {
                  navigate(item.path);
                  setMobileOpen(false);
                }}
                sx={{
                  borderRadius: "0 24px 24px 0",
                  mr: 0,
                  ml: 0,
                  pl: 2,
                  py: "8px",
                  bgcolor: isActive ? "#e8f0fe" : "transparent",
                  color: isActive ? "#1a73e8" : "#202124",
                  transition: "background-color 0.15s ease, color 0.15s ease",
                  "&:hover": {
                    bgcolor: isActive ? "#d2e3fc" : "#f1f3f4",
                  },
                  "& .MuiListItemIcon-root": {
                    color: isActive ? "#1a73e8" : "#5f6368",
                    transition: "color 0.15s ease",
                  },
                  "& .MuiListItemText-primary": {
                    fontWeight: isActive ? 600 : 400,
                    fontSize: "14px",
                    fontFamily: '"DM Sans", "Roboto", sans-serif',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, "& .MuiSvgIcon-root": { fontSize: 20 } }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} />
                {isActive && (
                  <Box
                    sx={{
                      position: "absolute",
                      left: 0,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 3,
                      height: 24,
                      bgcolor: "#1a73e8",
                      borderRadius: "0 3px 3px 0",
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* Top Bar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          ml: { md: `${DRAWER_WIDTH}px` },
          bgcolor: "#ffffff",
          borderBottom: "1px solid #e0e0e0",
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar sx={{ minHeight: "64px !important", gap: 1 }}>
          <IconButton
            edge="start"
            onClick={() => setMobileOpen(!mobileOpen)}
            sx={{
              display: { md: "none" },
              color: "#5f6368",
              "&:hover": { bgcolor: "rgba(95,99,104,.08)" },
            }}
          >
            <MenuIcon />
          </IconButton>

          {/* Search Bar - Google style */}
          <Box
            sx={{
              flex: 1,
              maxWidth: 720,
              display: "flex",
              alignItems: "center",
              bgcolor: "#f1f3f4",
              borderRadius: "8px",
              px: 1.5,
              py: 0.5,
              transition: "background-color 0.2s, box-shadow 0.2s",
              "&:focus-within": {
                bgcolor: "#ffffff",
                boxShadow: "0 1px 2px 0 rgba(60,64,67,.3), 0 2px 6px 2px rgba(60,64,67,.15)",
              },
            }}
          >
            <SearchIcon sx={{ color: "#5f6368", fontSize: 20, mr: 1 }} />
            <InputBase
              placeholder="Search in admin console"
              sx={{
                flex: 1,
                fontSize: "14px",
                fontFamily: '"Roboto", sans-serif',
                color: "#202124",
                "& input::placeholder": {
                  color: "#5f6368",
                  opacity: 1,
                },
              }}
            />
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Right actions */}
          <Tooltip title="Support">
            <IconButton sx={{ color: "#5f6368", "&:hover": { bgcolor: "rgba(95,99,104,.08)" } }}>
              <HelpOutlineIcon sx={{ fontSize: 22 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Apps">
            <IconButton sx={{ color: "#5f6368", "&:hover": { bgcolor: "rgba(95,99,104,.08)" } }}>
              <AppsIcon sx={{ fontSize: 22 }} />
            </IconButton>
          </Tooltip>

          {/* Avatar */}
          <Tooltip title={user?.email || "Account"}>
            <IconButton
              onClick={(e) => setAnchorEl(e.currentTarget)}
              sx={{ ml: 0.5, p: 0.5 }}
            >
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: avatarColor,
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                {userInitial}
              </Avatar>
            </IconButton>
          </Tooltip>

          {/* Account Menu */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            slotProps={{
              paper: {
                sx: {
                  width: 320,
                  borderRadius: "12px",
                  overflow: "hidden",
                  mt: 1,
                },
              },
            }}
          >
            {/* Account card */}
            <Box sx={{ px: 3, py: 2.5, textAlign: "center" }}>
              <Avatar
                sx={{
                  width: 64,
                  height: 64,
                  bgcolor: avatarColor,
                  fontSize: 28,
                  fontWeight: 500,
                  mx: "auto",
                  mb: 1.5,
                }}
              >
                {userInitial}
              </Avatar>
              <Typography
                sx={{
                  color: "#202124",
                  fontSize: "15px",
                  fontWeight: 500,
                  fontFamily: '"DM Sans", sans-serif',
                }}
              >
                {user?.name || "User"}
              </Typography>
              <Typography
                sx={{
                  color: "#5f6368",
                  fontSize: "13px",
                  fontFamily: '"Roboto", sans-serif',
                }}
              >
                {user?.email}
              </Typography>
            </Box>
            <Divider />
            <MenuItem
              onClick={handleLogout}
              sx={{
                py: 1.5,
                px: 3,
                fontSize: "14px",
                fontFamily: '"Roboto", sans-serif',
                color: "#202124",
                "&:hover": { bgcolor: "#f1f3f4" },
              }}
            >
              <ListItemIcon sx={{ color: "#5f6368" }}>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              Sign out
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Sidebar - Mobile */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            bgcolor: "#ffffff",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Sidebar - Desktop */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          width: DRAWER_WIDTH,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            boxSizing: "border-box",
            bgcolor: "#ffffff",
            borderRight: "1px solid #e0e0e0",
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3 },
          width: { xs: "100%", md: `calc(100% - ${DRAWER_WIDTH}px)` },
          ml: { md: 0 },
          bgcolor: "#f8f9fa",
          minHeight: "100vh",
        }}
      >
        <Toolbar sx={{ minHeight: "64px !important" }} />
        <Outlet />
      </Box>
    </Box>
  );
}
