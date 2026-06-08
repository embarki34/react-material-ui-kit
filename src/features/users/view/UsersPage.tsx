import { useState, useMemo } from "react";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import PersonAddIcon from "@mui/icons-material/PersonAddOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import { DataTable, DataTabs, DataFilters } from "@/core/components";
import type { TabItem, FilterField } from "@/core/components";
import { dummyUsers } from "../model/data";
import { columns } from "./columns";

const tabs: TabItem[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "Active" },
  { label: "Pending", value: "Pending" },
  { label: "Inactive", value: "Inactive" },
];

export default function UsersPage() {
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [selected, setSelected] = useState<(string | number)[]>([]);

  const roleFilterField: FilterField[] = [
    {
      id: "role",
      label: "Role",
      value: roleFilter,
      options: [
        { label: "Admin", value: "Admin" },
        { label: "Editor", value: "Editor" },
        { label: "Viewer", value: "Viewer" },
      ],
    },
  ];

  const filteredData = useMemo(() => {
    let result = dummyUsers;
    if (tab !== "all") result = result.filter((u) => u.status === tab);
    if (roleFilter) result = result.filter((u) => u.role === roleFilter);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      );
    }
    return result;
  }, [tab, roleFilter, search]);

  const tabsWithCounts: TabItem[] = tabs.map((t) => ({
    ...t,
    count: t.value === "all"
      ? dummyUsers.length
      : dummyUsers.filter((u) => u.status === t.value).length,
  }));

  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
        <Box>
          <Typography
            sx={{
              color: "#202124",
              fontSize: "22px",
              fontWeight: 400,
              fontFamily: '"DM Sans", sans-serif',
            }}
          >
            Users
          </Typography>
          <Typography sx={{ color: "#5f6368", fontSize: "14px", fontFamily: '"Roboto", sans-serif' }}>
            Manage your team members and their roles.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<PersonAddIcon />}
          sx={{
            bgcolor: "#1a73e8",
            fontSize: "13px",
            px: 2.5,
            "&:hover": { bgcolor: "#1765cc" },
          }}
        >
          Add user
        </Button>
      </Box>

      <Card>
        <DataTabs tabs={tabsWithCounts} value={tab} onChange={setTab} />
        <DataFilters
          search={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search users..."
          filters={roleFilterField}
          onFilterChange={(_, value) => setRoleFilter(value)}
          actions={
            selected.length > 0 ? (
              <Button
                size="small"
                startIcon={<DeleteOutlineIcon />}
                sx={{ color: "#d93025", fontSize: "13px", textTransform: "none" }}
              >
                Delete ({selected.length})
              </Button>
            ) : undefined
          }
        />
        <DataTable
          columns={columns}
          data={filteredData}
          rowKey={(row) => row.id}
          selectable
          selected={selected}
          onSelectionChange={setSelected}
          pageSize={5}
          pageSizeOptions={[5, 10, 25]}
          emptyMessage="No users match your filters"
        />
      </Card>
    </Box>
  );
}
