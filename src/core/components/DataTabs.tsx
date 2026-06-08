import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box";

export interface TabItem {
  label: string;
  value: string;
  count?: number;
}

interface DataTabsProps {
  tabs: TabItem[];
  value: string;
  onChange: (value: string) => void;
}

export default function DataTabs({ tabs, value, onChange }: DataTabsProps) {
  return (
    <Box sx={{ borderBottom: "1px solid #e0e0e0" }}>
      <Tabs
        value={value}
        onChange={(_, v) => onChange(v as string)}
        sx={{
          minHeight: 42,
          "& .MuiTabs-indicator": {
            bgcolor: "#1a73e8",
            height: 3,
            borderRadius: "3px 3px 0 0",
          },
        }}
      >
        {tabs.map((tab) => (
          <Tab
            key={tab.value}
            value={tab.value}
            label={
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                {tab.label}
                {tab.count !== undefined && (
                  <Chip
                    size="small"
                    label={tab.count}
                    sx={{
                      height: 18,
                      fontSize: "11px",
                      fontWeight: 500,
                      fontFamily: '"Roboto", sans-serif',
                      bgcolor: value === tab.value ? "#e8f0fe" : "#f1f3f4",
                      color: value === tab.value ? "#1a73e8" : "#5f6368",
                      "& .MuiChip-label": { px: 0.75 },
                    }}
                  />
                )}
              </Box>
            }
            sx={{
              textTransform: "none",
              fontFamily: '"DM Sans", "Roboto", sans-serif',
              fontSize: "13px",
              fontWeight: 500,
              color: "#5f6368",
              minHeight: 42,
              px: 2,
              "&.Mui-selected": {
                color: "#1a73e8",
              },
            }}
          />
        ))}
      </Tabs>
    </Box>
  );
}
