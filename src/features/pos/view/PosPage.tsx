import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import InputBase from "@mui/material/InputBase";
import Badge from "@mui/material/Badge";
import Drawer from "@mui/material/Drawer";
import { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import CloseIcon from "@mui/icons-material/Close";
import { usePosViewModel } from "../viewmodel/usePosViewModel";
import type { CartItem } from "../model/types";

function CartPanel({
  cart,
  updateQty,
  removeFromCart,
  clearCart,
  subtotal,
  tax,
  total,
  totalItems,
}: {
  cart: CartItem[];
  updateQty: (id: number, qty: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  subtotal: number;
  tax: number;
  total: number;
  totalItems: number;
}) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Cart Header */}
      <Box sx={{ px: 2.5, py: 2, borderBottom: "1px solid #e0e0e0" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ReceiptLongOutlinedIcon sx={{ color: "#5f6368", fontSize: 20 }} />
            <Typography sx={{ fontSize: "14px", fontWeight: 600, color: "#202124", fontFamily: '"DM Sans", sans-serif' }}>
              Current Order
            </Typography>
          </Box>
          {cart.length > 0 && (
            <Button
              size="small"
              onClick={clearCart}
              sx={{ color: "#d93025", fontSize: "12px", textTransform: "none", minWidth: 0, px: 1 }}
            >
              Clear
            </Button>
          )}
        </Box>
        {totalItems > 0 && (
          <Typography sx={{ fontSize: "12px", color: "#5f6368", mt: 0.5 }}>
            {totalItems} item{totalItems !== 1 ? "s" : ""}
          </Typography>
        )}
      </Box>

      {/* Cart Items */}
      <Box sx={{ flex: 1, overflow: "auto", px: 2, py: 1 }}>
        {cart.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 6 }}>
            <ShoppingCartOutlinedIcon sx={{ fontSize: 40, color: "#dadce0", mb: 1 }} />
            <Typography sx={{ color: "#80868b", fontSize: "13px" }}>
              No items yet
            </Typography>
          </Box>
        ) : (
          cart.map((item) => (
            <Box
              key={item.id}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                py: 1.5,
                borderBottom: "1px solid #f1f3f4",
              }}
            >
              <Typography sx={{ fontSize: "20px", lineHeight: 1 }}>{item.image}</Typography>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#202124",
                    lineHeight: 1.3,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.name}
                </Typography>
                <Typography sx={{ fontSize: "12px", color: "#1a73e8", fontWeight: 500 }}>
                  ${(item.price * item.qty).toFixed(2)}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <IconButton
                  size="small"
                  onClick={() => updateQty(item.id, item.qty - 1)}
                  sx={{
                    width: 26,
                    height: 26,
                    border: "1px solid #dadce0",
                    borderRadius: "6px",
                    color: "#5f6368",
                    "&:hover": { bgcolor: "#f1f3f4" },
                  }}
                >
                  <RemoveIcon sx={{ fontSize: 14 }} />
                </IconButton>
                <Typography
                  sx={{
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#202124",
                    minWidth: 20,
                    textAlign: "center",
                  }}
                >
                  {item.qty}
                </Typography>
                <IconButton
                  size="small"
                  onClick={() => updateQty(item.id, item.qty + 1)}
                  sx={{
                    width: 26,
                    height: 26,
                    border: "1px solid #dadce0",
                    borderRadius: "6px",
                    color: "#5f6368",
                    "&:hover": { bgcolor: "#f1f3f4" },
                  }}
                >
                  <AddIcon sx={{ fontSize: 14 }} />
                </IconButton>
              </Box>
              <IconButton
                size="small"
                onClick={() => removeFromCart(item.id)}
                sx={{ color: "#80868b", "&:hover": { color: "#d93025" } }}
              >
                <DeleteOutlinedIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          ))
        )}
      </Box>

      {/* Cart Footer */}
      {cart.length > 0 && (
        <Box sx={{ borderTop: "1px solid #e0e0e0", px: 2.5, py: 2 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
            <Typography sx={{ fontSize: "13px", color: "#5f6368" }}>Subtotal</Typography>
            <Typography sx={{ fontSize: "13px", color: "#202124" }}>${subtotal.toFixed(2)}</Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
            <Typography sx={{ fontSize: "13px", color: "#5f6368" }}>Tax (10%)</Typography>
            <Typography sx={{ fontSize: "13px", color: "#202124" }}>${tax.toFixed(2)}</Typography>
          </Box>
          <Divider sx={{ mb: 1.5 }} />
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography sx={{ fontSize: "15px", fontWeight: 600, color: "#202124", fontFamily: '"DM Sans", sans-serif' }}>
              Total
            </Typography>
            <Typography sx={{ fontSize: "15px", fontWeight: 600, color: "#1a73e8", fontFamily: '"DM Sans", sans-serif' }}>
              ${total.toFixed(2)}
            </Typography>
          </Box>
          <Button
            fullWidth
            variant="contained"
            sx={{
              bgcolor: "#1a73e8",
              fontSize: "14px",
              fontWeight: 500,
              py: 1.25,
              borderRadius: "8px",
              boxShadow: "none",
              "&:hover": { bgcolor: "#1765cc", boxShadow: "0 1px 3px rgba(60,64,67,.3)" },
            }}
          >
            Place Order
          </Button>
        </Box>
      )}
    </Box>
  );
}

const CART_WIDTH = 340;

export default function PosPage() {
  const vm = usePosViewModel();
  const [mobileCartOpen, setMobileCartOpen] = useState(false);

  return (
    <Box sx={{ display: "flex", gap: 2, height: "calc(100vh - 88px)" }}>
      {/* Left: Menu */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Search + Mobile cart button */}
        <Box sx={{ display: "flex", gap: 1.5, mb: 2, alignItems: "center" }}>
          <Box
            sx={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              bgcolor: "#f1f3f4",
              borderRadius: "8px",
              px: 1.5,
              py: 0.5,
              transition: "background-color 0.2s, box-shadow 0.2s",
              "&:focus-within": {
                bgcolor: "#ffffff",
                boxShadow: "0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)",
              },
            }}
          >
            <SearchIcon sx={{ color: "#5f6368", fontSize: 18, mr: 1 }} />
            <InputBase
              placeholder="Search menu..."
              value={vm.search}
              onChange={(e) => vm.setSearch(e.target.value)}
              sx={{
                flex: 1,
                fontSize: "13px",
                fontFamily: '"Roboto", sans-serif',
                color: "#202124",
                "& input::placeholder": { color: "#5f6368", opacity: 1 },
              }}
            />
          </Box>
          {/* Mobile cart toggle */}
          <IconButton
            onClick={() => setMobileCartOpen(true)}
            sx={{
              display: { xs: "flex", lg: "none" },
              border: "1px solid #dadce0",
              borderRadius: "8px",
              p: 1,
            }}
          >
            <Badge badgeContent={vm.totalItems} color="primary" sx={{ "& .MuiBadge-badge": { fontSize: 10 } }}>
              <ShoppingCartOutlinedIcon sx={{ fontSize: 20, color: "#5f6368" }} />
            </Badge>
          </IconButton>
        </Box>

        {/* Category chips */}
        <Box sx={{ display: "flex", gap: 0.75, mb: 2, flexWrap: "wrap" }}>
          {vm.categories.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              onClick={() => vm.setCategory(cat)}
              sx={{
                height: 30,
                fontSize: "12px",
                fontWeight: 500,
                fontFamily: '"DM Sans", sans-serif',
                borderRadius: "8px",
                border: "1px solid",
                borderColor: vm.category === cat ? "#1a73e8" : "#dadce0",
                bgcolor: vm.category === cat ? "#e8f0fe" : "#ffffff",
                color: vm.category === cat ? "#1a73e8" : "#202124",
                "&:hover": {
                  bgcolor: vm.category === cat ? "#d2e3fc" : "#f1f3f4",
                },
              }}
            />
          ))}
        </Box>

        {/* Item grid */}
        <Box
          sx={{
            flex: 1,
            overflow: "auto",
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              sm: "repeat(3, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 1.5,
            alignContent: "start",
            pb: 1,
          }}
        >
          {vm.filteredItems.map((item) => {
            const inCart = vm.cart.find((c) => c.id === item.id);
            return (
              <ButtonBase
                key={item.id}
                onClick={() => vm.addToCart(item)}
                sx={{
                  display: "block",
                  textAlign: "left",
                  borderRadius: "12px",
                  overflow: "hidden",
                  width: "100%",
                }}
              >
                <Card
                  sx={{
                    border: inCart ? "2px solid #1a73e8" : "1px solid #e0e0e0",
                    borderRadius: "12px",
                    transition: "border-color 0.15s, box-shadow 0.15s",
                    "&:hover": {
                      borderColor: "#1a73e8",
                      boxShadow: "0 1px 3px rgba(60,64,67,.2)",
                    },
                    position: "relative",
                    height: "100%",
                  }}
                >
                  {/* Emoji placeholder */}
                  <Box
                    sx={{
                      height: 80,
                      bgcolor: "#f8f9fa",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "36px",
                    }}
                  >
                    {item.image}
                  </Box>
                  <Box sx={{ px: 1.5, py: 1.25 }}>
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 500,
                        color: "#202124",
                        lineHeight: 1.3,
                        mb: 0.25,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#1a73e8",
                        fontFamily: '"DM Sans", sans-serif',
                      }}
                    >
                      ${item.price.toFixed(2)}
                    </Typography>
                  </Box>
                  {inCart && (
                    <Chip
                      size="small"
                      label={inCart.qty}
                      sx={{
                        position: "absolute",
                        top: 6,
                        right: 6,
                        height: 22,
                        minWidth: 22,
                        fontSize: "11px",
                        fontWeight: 600,
                        bgcolor: "#1a73e8",
                        color: "#fff",
                        "& .MuiChip-label": { px: 0.5 },
                      }}
                    />
                  )}
                </Card>
              </ButtonBase>
            );
          })}
        </Box>
      </Box>

      {/* Right: Cart - Desktop */}
      <Card
        sx={{
          width: CART_WIDTH,
          flexShrink: 0,
          display: { xs: "none", lg: "flex" },
          flexDirection: "column",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <CartPanel {...vm} />
      </Card>

      {/* Cart - Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileCartOpen}
        onClose={() => setMobileCartOpen(false)}
        sx={{
          display: { xs: "block", lg: "none" },
          "& .MuiDrawer-paper": { width: CART_WIDTH, maxWidth: "85vw" },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end", p: 1 }}>
          <IconButton onClick={() => setMobileCartOpen(false)} sx={{ color: "#5f6368" }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <CartPanel {...vm} />
      </Drawer>
    </Box>
  );
}
