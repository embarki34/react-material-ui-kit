import { useState, useMemo, type ReactNode } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import TablePagination from "@mui/material/TablePagination";
import Checkbox from "@mui/material/Checkbox";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export interface Column<T> {
  id: string;
  header: string;
  accessor: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
  sortable?: boolean;
  width?: number | string;
  align?: "left" | "center" | "right";
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  rowKey: (row: T) => string | number;
  selectable?: boolean;
  selected?: (string | number)[];
  onSelectionChange?: (selected: (string | number)[]) => void;
  pageSize?: number;
  pageSizeOptions?: number[];
  emptyMessage?: string;
  dense?: boolean;
  stickyHeader?: boolean;
  toolbar?: (selectedCount: number) => ReactNode;
}

type SortDirection = "asc" | "desc";

export default function DataTable<T>({
  columns,
  data,
  rowKey,
  selectable = false,
  selected: controlledSelected,
  onSelectionChange,
  pageSize = 10,
  pageSizeOptions = [5, 10, 25, 50],
  emptyMessage = "No data to display",
  dense = false,
  stickyHeader = false,
  toolbar,
}: DataTableProps<T>) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(pageSize);
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDirection>("asc");
  const [internalSelected, setInternalSelected] = useState<(string | number)[]>([]);

  const selected = controlledSelected ?? internalSelected;
  const setSelected = onSelectionChange ?? setInternalSelected;

  const handleSort = (columnId: string) => {
    if (sortBy === columnId) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(columnId);
      setSortDir("asc");
    }
    setPage(0);
  };

  const sortedData = useMemo(() => {
    if (!sortBy) return data;
    const col = columns.find((c) => c.id === sortBy);
    if (!col?.sortValue) return data;
    const getValue = col.sortValue;
    return [...data].sort((a, b) => {
      const aVal = getValue(a);
      const bVal = getValue(b);
      const cmp = typeof aVal === "number" && typeof bVal === "number"
        ? aVal - bVal
        : String(aVal).localeCompare(String(bVal));
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [data, sortBy, sortDir, columns]);

  const paginatedData = useMemo(
    () => sortedData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [sortedData, page, rowsPerPage]
  );

  const allPageKeys = paginatedData.map(rowKey);
  const allSelected = allPageKeys.length > 0 && allPageKeys.every((k) => selected.includes(k));
  const someSelected = allPageKeys.some((k) => selected.includes(k)) && !allSelected;

  const handleSelectAll = () => {
    if (allSelected) {
      setSelected(selected.filter((k) => !allPageKeys.includes(k)));
    } else {
      setSelected([...new Set([...selected, ...allPageKeys])]);
    }
  };

  const handleSelectRow = (key: string | number) => {
    if (selected.includes(key)) {
      setSelected(selected.filter((k) => k !== key));
    } else {
      setSelected([...selected, key]);
    }
  };

  const cellSx = {
    fontFamily: '"Roboto", sans-serif',
    fontSize: "13px",
    color: "#202124",
    borderBottom: "1px solid #f1f3f4",
    py: dense ? 0.75 : 1.25,
  };

  const headerSx = {
    fontFamily: '"DM Sans", "Roboto", sans-serif',
    fontSize: "12px",
    fontWeight: 500,
    color: "#5f6368",
    textTransform: "uppercase" as const,
    letterSpacing: "0.5px",
    borderBottom: "2px solid #e0e0e0",
    bgcolor: "#fafafa",
    py: 1.5,
  };

  return (
    <Box>
      {toolbar && selected.length > 0 && toolbar(selected.length)}

      <TableContainer>
        <Table size={dense ? "small" : "medium"} stickyHeader={stickyHeader}>
          <TableHead>
            <TableRow>
              {selectable && (
                <TableCell padding="checkbox" sx={headerSx}>
                  <Checkbox
                    indeterminate={someSelected}
                    checked={allSelected}
                    onChange={handleSelectAll}
                    size="small"
                    sx={{
                      color: "#80868b",
                      "&.Mui-checked, &.MuiCheckbox-indeterminate": {
                        color: "#1a73e8",
                      },
                    }}
                  />
                </TableCell>
              )}
              {columns.map((col) => (
                <TableCell
                  key={col.id}
                  align={col.align || "left"}
                  sx={{ ...headerSx, width: col.width }}
                >
                  {col.sortable !== false && col.sortValue ? (
                    <TableSortLabel
                      active={sortBy === col.id}
                      direction={sortBy === col.id ? sortDir : "asc"}
                      onClick={() => handleSort(col.id)}
                      sx={{
                        "&.Mui-active": { color: "#202124" },
                        "& .MuiTableSortLabel-icon": { color: "#5f6368 !important" },
                      }}
                    >
                      {col.header}
                    </TableSortLabel>
                  ) : (
                    col.header
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  sx={{ textAlign: "center", py: 6 }}
                >
                  <Typography sx={{ color: "#80868b", fontSize: "14px" }}>
                    {emptyMessage}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((row) => {
                const key = rowKey(row);
                const isSelected = selected.includes(key);
                return (
                  <TableRow
                    key={key}
                    hover
                    selected={isSelected}
                    sx={{
                      transition: "background-color 0.1s",
                      "&:hover": { bgcolor: "#f8f9fa" },
                      "&.Mui-selected": {
                        bgcolor: "#e8f0fe",
                        "&:hover": { bgcolor: "#d2e3fc" },
                      },
                    }}
                  >
                    {selectable && (
                      <TableCell padding="checkbox" sx={cellSx}>
                        <Checkbox
                          checked={isSelected}
                          onChange={() => handleSelectRow(key)}
                          size="small"
                          sx={{
                            color: "#80868b",
                            "&.Mui-checked": { color: "#1a73e8" },
                          }}
                        />
                      </TableCell>
                    )}
                    {columns.map((col) => (
                      <TableCell key={col.id} align={col.align || "left"} sx={cellSx}>
                        {col.accessor(row)}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {data.length > 0 && (
        <TablePagination
          component="div"
          count={data.length}
          page={page}
          onPageChange={(_, p) => setPage(p)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={pageSizeOptions}
          sx={{
            borderTop: "1px solid #e0e0e0",
            "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
              fontSize: "13px",
              color: "#5f6368",
              fontFamily: '"Roboto", sans-serif',
            },
          }}
        />
      )}
    </Box>
  );
}
