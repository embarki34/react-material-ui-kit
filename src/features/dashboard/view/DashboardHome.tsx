import { useEffect, useState } from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Button from "@mui/material/Button";
import useAuthStore from "@/features/auth/model/store";

interface Stat {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  color: string;
  accentBg: string;
}

const stats: Stat[] = [
  {
    title: "Total Revenue",
    value: "$12,450",
    change: "+14.2%",
    trend: "up",
    color: "#1a73e8",
    accentBg: "#e8f0fe",
  },
  {
    title: "Orders",
    value: "356",
    change: "+8.1%",
    trend: "up",
    color: "#1e8e3e",
    accentBg: "#e6f4ea",
  },
  {
    title: "Customers",
    value: "1,204",
    change: "-2.4%",
    trend: "down",
    color: "#ea4335",
    accentBg: "#fce8e6",
  },
  {
    title: "Growth",
    value: "12.5%",
    change: "+3.2%",
    trend: "up",
    color: "#f9ab00",
    accentBg: "#fef7e0",
  },
];

const recentItems = [
  { label: "New order #1042 received", time: "2 min ago", color: "#1a73e8" },
  { label: "User john@example.com registered", time: "15 min ago", color: "#1e8e3e" },
  { label: "Payment processed - $84.50", time: "1 hour ago", color: "#f9ab00" },
  { label: "Menu item 'Margherita' updated", time: "3 hours ago", color: "#5f6368" },
];

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 80 * index);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <Card
      sx={{
        height: "100%",
        borderTop: `3px solid ${stat.color}`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(8px)",
        transition: "opacity 0.35s ease, transform 0.35s ease",
      }}
    >
      <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Typography
          sx={{
            color: "#5f6368",
            fontSize: "12px",
            fontWeight: 500,
            fontFamily: '"Roboto", sans-serif',
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            mb: 1.5,
          }}
        >
          {stat.title}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "flex-end", gap: 1.5 }}>
          <Typography
            sx={{
              color: "#202124",
              fontSize: "28px",
              fontWeight: 400,
              fontFamily: '"DM Sans", sans-serif',
              lineHeight: 1,
            }}
          >
            {stat.value}
          </Typography>
          <Chip
            size="small"
            icon={
              stat.trend === "up" ? (
                <TrendingUpIcon sx={{ fontSize: "14px !important" }} />
              ) : (
                <TrendingDownIcon sx={{ fontSize: "14px !important" }} />
              )
            }
            label={stat.change}
            sx={{
              height: 22,
              fontSize: "11px",
              fontWeight: 500,
              fontFamily: '"Roboto", sans-serif',
              bgcolor: stat.accentBg,
              color: stat.color,
              border: "none",
              "& .MuiChip-icon": { color: stat.color },
              mb: "2px",
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
}

export default function DashboardHome() {
  const user = useAuthStore((s) => s.user);

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography
          sx={{
            color: "#202124",
            fontSize: "22px",
            fontWeight: 400,
            fontFamily: '"DM Sans", sans-serif',
            mb: 0.5,
          }}
        >
          Welcome back{user?.name ? `, ${user.name}` : ""}
        </Typography>
        <Typography
          sx={{
            color: "#5f6368",
            fontSize: "14px",
            fontFamily: '"Roboto", sans-serif',
          }}
        >
          Here's an overview of your business today.
        </Typography>
      </Box>

      {/* Stat Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {stats.map((stat, i) => (
          <Grid key={stat.title} size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard stat={stat} index={i} />
          </Grid>
        ))}
      </Grid>

      {/* Content Row */}
      <Grid container spacing={2}>
        {/* Recent Activity */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card>
            <CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  px: 2.5,
                  py: 2,
                  borderBottom: "1px solid #e0e0e0",
                }}
              >
                <Typography
                  sx={{
                    color: "#202124",
                    fontSize: "14px",
                    fontWeight: 500,
                    fontFamily: '"DM Sans", sans-serif',
                  }}
                >
                  Recent Activity
                </Typography>
                <Button
                  size="small"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: "16px !important" }} />}
                  sx={{
                    color: "#1a73e8",
                    fontSize: "13px",
                    fontWeight: 500,
                    textTransform: "none",
                    "&:hover": { bgcolor: "rgba(26,115,232,.04)" },
                  }}
                >
                  View all
                </Button>
              </Box>

              {recentItems.map((item, i) => (
                <Box
                  key={i}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    px: 2.5,
                    py: 1.5,
                    borderBottom: i < recentItems.length - 1 ? "1px solid #f1f3f4" : "none",
                    transition: "background-color 0.15s",
                    "&:hover": { bgcolor: "#f8f9fa" },
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: item.color,
                      flexShrink: 0,
                    }}
                  />
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      sx={{
                        color: "#202124",
                        fontSize: "13px",
                        fontFamily: '"Roboto", sans-serif',
                        lineHeight: 1.4,
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Box>
                  <Typography
                    sx={{
                      color: "#80868b",
                      fontSize: "12px",
                      fontFamily: '"Roboto", sans-serif',
                      flexShrink: 0,
                    }}
                  >
                    {item.time}
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Actions */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
              <Typography
                sx={{
                  color: "#202124",
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: '"DM Sans", sans-serif',
                  mb: 2,
                }}
              >
                Quick Actions
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {[
                  { label: "Add new menu item", color: "#1a73e8" },
                  { label: "View pending orders", color: "#ea4335" },
                  { label: "Generate report", color: "#1e8e3e" },
                  { label: "Manage users", color: "#f9ab00" },
                ].map((action) => (
                  <Button
                    key={action.label}
                    variant="outlined"
                    fullWidth
                    sx={{
                      justifyContent: "flex-start",
                      color: "#202124",
                      borderColor: "#dadce0",
                      fontSize: "13px",
                      fontWeight: 400,
                      fontFamily: '"Roboto", sans-serif',
                      py: 1,
                      px: 2,
                      textTransform: "none",
                      borderRadius: "4px",
                      "&:hover": {
                        bgcolor: "#f8f9fa",
                        borderColor: "#dadce0",
                      },
                      "&::before": {
                        content: '""',
                        width: 4,
                        height: 4,
                        borderRadius: "50%",
                        bgcolor: action.color,
                        mr: 1.5,
                        flexShrink: 0,
                      },
                    }}
                  >
                    {action.label}
                  </Button>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
