import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import InputBase from "@mui/material/InputBase";
import IconButton from "@mui/material/IconButton";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterField {
  id: string;
  label: string;
  options: FilterOption[];
  value: string;
}

interface DataFiltersProps {
  search?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  filters?: FilterField[];
  onFilterChange?: (filterId: string, value: string) => void;
  actions?: ReactNode;
}

export default function DataFilters({
  search,
  onSearchChange,
  searchPlaceholder = "Search...",
  filters = [],
  onFilterChange,
  actions,
}: DataFiltersProps) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        px: 2,
        py: 1.5,
        flexWrap: "wrap",
      }}
    >
      {/* Search */}
      {onSearchChange && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            bgcolor: "#f1f3f4",
            borderRadius: "8px",
            px: 1.5,
            py: 0.25,
            flex: "1 1 220px",
            maxWidth: 360,
            transition: "background-color 0.2s, box-shadow 0.2s",
            "&:focus-within": {
              bgcolor: "#ffffff",
              boxShadow: "0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)",
            },
          }}
        >
          <SearchIcon sx={{ color: "#5f6368", fontSize: 18, mr: 1 }} />
          <InputBase
            placeholder={searchPlaceholder}
            value={search ?? ""}
            onChange={(e) => onSearchChange(e.target.value)}
            sx={{
              flex: 1,
              fontSize: "13px",
              fontFamily: '"Roboto", sans-serif',
              color: "#202124",
              "& input::placeholder": { color: "#5f6368", opacity: 1 },
            }}
          />
          {search && (
            <IconButton
              size="small"
              onClick={() => onSearchChange("")}
              sx={{ color: "#5f6368", p: 0.5 }}
            >
              <ClearIcon sx={{ fontSize: 16 }} />
            </IconButton>
          )}
        </Box>
      )}

      {/* Filter Dropdowns */}
      {filters.map((filter) => (
        <FormControl
          key={filter.id}
          size="small"
          sx={{
            minWidth: 130,
            "& .MuiOutlinedInput-root": {
              borderRadius: "8px",
              fontSize: "13px",
              fontFamily: '"Roboto", sans-serif',
              bgcolor: "#ffffff",
              "& fieldset": { borderColor: "#dadce0" },
              "&:hover fieldset": { borderColor: "#80868b" },
            },
            "& .MuiInputLabel-root": {
              fontSize: "13px",
              color: "#5f6368",
            },
          }}
        >
          <InputLabel>{filter.label}</InputLabel>
          <Select
            value={filter.value}
            label={filter.label}
            onChange={(e) => onFilterChange?.(filter.id, e.target.value)}
          >
            <MenuItem value="">
              <em>All</em>
            </MenuItem>
            {filter.options.map((opt) => (
              <MenuItem key={opt.value} value={opt.value} sx={{ fontSize: "13px" }}>
                {opt.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      ))}

      {/* Spacer + Actions */}
      {actions && (
        <>
          <Box sx={{ flex: 1 }} />
          {actions}
        </>
      )}
    </Box>
  );
}
