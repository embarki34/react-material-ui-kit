import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import type { Column } from "@/core/components";
import type { User } from "../model/types";

const statusColors: Record<string, { bg: string; color: string }> = {
  Active: { bg: "#e6f4ea", color: "#1e8e3e" },
  Inactive: { bg: "#f1f3f4", color: "#5f6368" },
  Pending: { bg: "#fef7e0", color: "#e37400" },
};

const roleColors: Record<string, string> = {
  Admin: "#1a73e8",
  Editor: "#a142f4",
  Viewer: "#5f6368",
};

const avatarColors = ["#1a73e8", "#ea4335", "#34a853", "#f9ab00", "#a142f4", "#e8710a"];

export const columns: Column<User>[] = [
  {
    id: "name",
    header: "Name",
    sortValue: (row) => row.name,
    accessor: (row) => (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Avatar
          sx={{
            width: 30,
            height: 30,
            fontSize: 13,
            fontWeight: 500,
            bgcolor: avatarColors[row.id % avatarColors.length],
          }}
        >
          {row.name.charAt(0)}
        </Avatar>
        <Box>
          <Typography sx={{ fontSize: "13px", fontWeight: 500, color: "#202124", lineHeight: 1.3 }}>
            {row.name}
          </Typography>
          <Typography sx={{ fontSize: "12px", color: "#80868b", lineHeight: 1.3 }}>
            {row.email}
          </Typography>
        </Box>
      </Box>
    ),
  },
  {
    id: "role",
    header: "Role",
    sortValue: (row) => row.role,
    accessor: (row) => (
      <Typography sx={{ fontSize: "13px", fontWeight: 500, color: roleColors[row.role] }}>
        {row.role}
      </Typography>
    ),
    width: 100,
  },
  {
    id: "status",
    header: "Status",
    sortValue: (row) => row.status,
    accessor: (row) => {
      const { bg, color } = statusColors[row.status];
      return (
        <Chip
          size="small"
          label={row.status}
          sx={{
            height: 22,
            fontSize: "11px",
            fontWeight: 500,
            bgcolor: bg,
            color: color,
            border: "none",
          }}
        />
      );
    },
    width: 110,
  },
  {
    id: "joined",
    header: "Joined",
    sortValue: (row) => row.joined,
    accessor: (row) => (
      <Typography sx={{ fontSize: "13px", color: "#5f6368" }}>
        {new Date(row.joined).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </Typography>
    ),
    width: 130,
  },
  {
    id: "actions",
    header: "",
    sortable: false,
    accessor: () => (
      <Tooltip title="More actions">
        <IconButton size="small" sx={{ color: "#5f6368" }}>
          <MoreVertIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Tooltip>
    ),
    width: 50,
    align: "center",
  },
];
