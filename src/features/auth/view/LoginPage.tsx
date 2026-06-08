import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import CircularProgress from "@mui/material/CircularProgress";
import Link from "@mui/material/Link";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useLoginViewModel } from "../viewmodel/useLoginViewModel";

function GoogleLogo() {
  return (
    <svg viewBox="0 0 75 24" width="75" height="24" aria-hidden="true">
      <g>
        <path fill="#4285F4" d="M10.5 13.5v-3h9.28c.09.5.14 1.08.14 1.72 0 2.13-.58 4.76-2.46 6.64C15.7 20.6 13.34 21.5 10.5 21.5 5.25 21.5 1 17.38 1 12.12S5.25 2.75 10.5 2.75c2.93 0 5.01 1.15 6.58 2.64l-2.12 2.12c-1.13-1.06-2.63-1.88-4.46-1.88-3.64 0-6.49 2.93-6.49 6.5s2.85 6.5 6.49 6.5c2.37 0 3.71-.95 4.58-1.82.7-.7 1.16-1.71 1.34-3.08H10.5z"/>
        <path fill="#EA4335" d="M26.25 12.13c0 3.42-2.68 5.95-5.97 5.95s-5.97-2.53-5.97-5.95 2.68-5.95 5.97-5.95 5.97 2.53 5.97 5.95zm-2.61 0c0-2.13-1.55-3.59-3.36-3.59s-3.36 1.46-3.36 3.59c0 2.11 1.55 3.59 3.36 3.59s3.36-1.48 3.36-3.59z"/>
        <path fill="#FBBC05" d="M37.7 12.13c0 3.42-2.68 5.95-5.97 5.95s-5.97-2.53-5.97-5.95 2.68-5.95 5.97-5.95 5.97 2.53 5.97 5.95zm-2.61 0c0-2.13-1.55-3.59-3.36-3.59s-3.36 1.46-3.36 3.59c0 2.11 1.55 3.59 3.36 3.59s3.36-1.48 3.36-3.59z"/>
        <path fill="#4285F4" d="M48.9 6.55v10.43c0 4.3-2.53 6.05-5.52 6.05-2.82 0-4.5-1.88-5.14-3.42l2.27-.95c.4.95 1.37 2.07 2.87 2.07 1.88 0 3.04-1.16 3.04-3.34v-.82h-.09c-.56.69-1.64 1.29-3 1.29-2.85 0-5.46-2.49-5.46-5.68 0-3.22 2.61-5.75 5.46-5.75 1.35 0 2.44.6 3 1.27h.09v-.89h2.48v-.26zm-2.3 5.71c0-2.07-1.38-3.59-3.14-3.59-1.78 0-3.27 1.52-3.27 3.59 0 2.05 1.49 3.53 3.27 3.53 1.76 0 3.14-1.48 3.14-3.53z"/>
        <path fill="#34A853" d="M52.68 1.5v16.23h-2.55V1.5h2.55z"/>
        <path fill="#EA4335" d="M62.64 14.13l2.02 1.34c-.65.97-2.22 2.62-4.94 2.62-3.37 0-5.89-2.6-5.89-5.95 0-3.54 2.54-5.95 5.6-5.95 3.08 0 4.59 2.45 5.08 3.78l.27.67-7.93 3.28c.61 1.19 1.55 1.8 2.88 1.8 1.34 0 2.27-.66 2.91-1.59zm-6.22-2.14l5.3-2.2c-.29-.74-1.17-1.26-2.21-1.26-1.33 0-3.18 1.17-3.09 3.46z"/>
      </g>
    </svg>
  );
}

export default function LoginPage() {
  const vm = useLoginViewModel();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#ffffff",
        p: 2,
      }}
    >
      <Card
        sx={{
          maxWidth: 450,
          width: "100%",
          border: "1px solid #dadce0",
          borderRadius: "8px",
          boxShadow: "none",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(12px)",
          transition: "opacity 0.4s ease, transform 0.4s ease",
        }}
      >
        <CardContent sx={{ px: { xs: 3, sm: 5 }, py: 4 }}>
          {/* Google Logo */}
          <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
            <GoogleLogo />
          </Box>

          {/* Title */}
          <Typography
            variant="h5"
            sx={{
              textAlign: "center",
              color: "#202124",
              fontWeight: 400,
              fontSize: "24px",
              mb: 0.5,
            }}
          >
            Sign in
          </Typography>
          <Typography
            variant="body2"
            sx={{
              textAlign: "center",
              color: "#202124",
              fontSize: "16px",
              mb: 3,
            }}
          >
            to continue to ArtiFood
          </Typography>

          {/* Error */}
          {vm.error && (
            <Alert
              severity="error"
              sx={{
                mb: 2,
                bgcolor: "#fce8e6",
                color: "#d93025",
                "& .MuiAlert-icon": { color: "#d93025" },
                border: "none",
                borderRadius: "4px",
                fontSize: "13px",
              }}
            >
              {vm.error}
            </Alert>
          )}

          {/* Form */}
          <Box component="form" onSubmit={vm.handleLogin} noValidate>
            <TextField
              label="Email"
              type="email"
              fullWidth
              required
              value={vm.email}
              onChange={(e) => vm.setEmail(e.target.value)}
              autoComplete="email"
              autoFocus
              sx={{ mb: 2 }}
            />
            <TextField
              label="Password"
              type={vm.showPassword ? "text" : "password"}
              fullWidth
              required
              value={vm.password}
              onChange={(e) => vm.setPassword(e.target.value)}
              autoComplete="current-password"
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => vm.setShowPassword(!vm.showPassword)}
                        edge="end"
                        aria-label="toggle password visibility"
                        sx={{
                          color: "#5f6368",
                          "&:hover": { bgcolor: "rgba(95,99,104,.08)" },
                        }}
                      >
                        {vm.showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Box sx={{ mt: 1, mb: 3 }}>
              <Link
                href="#"
                underline="none"
                sx={{
                  color: "#1a73e8",
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: '"DM Sans", "Roboto", sans-serif',
                  "&:hover": { textDecoration: "none", bgcolor: "transparent" },
                }}
              >
                Forgot password?
              </Link>
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: "#5f6368",
                fontSize: "14px",
                lineHeight: 1.6,
                mb: 4,
              }}
            >
              Not your computer? Use a Private browsing window to sign in.{" "}
              <Link
                href="#"
                underline="none"
                sx={{
                  color: "#1a73e8",
                  fontWeight: 500,
                  "&:hover": { textDecoration: "none" },
                }}
              >
                Learn more about using Guest mode
              </Link>
            </Typography>

            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Button
                variant="text"
                sx={{
                  color: "#1a73e8",
                  fontWeight: 500,
                  fontSize: "14px",
                  px: 1,
                  "&:hover": { bgcolor: "rgba(26,115,232,.04)" },
                }}
              >
                Create account
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={vm.isLoading}
                sx={{
                  bgcolor: "#1a73e8",
                  color: "#fff",
                  fontWeight: 500,
                  fontSize: "14px",
                  px: 3,
                  py: 1,
                  borderRadius: "4px",
                  boxShadow: "none",
                  "&:hover": {
                    bgcolor: "#1765cc",
                    boxShadow: "0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)",
                  },
                  "&:disabled": {
                    bgcolor: "#e8eaed",
                    color: "#9aa0a6",
                  },
                }}
              >
                {vm.isLoading ? (
                  <CircularProgress size={20} sx={{ color: "#fff" }} />
                ) : (
                  "Sign in"
                )}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Footer */}
      <Box
        sx={{
          mt: 3,
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          maxWidth: 450,
          px: 1,
        }}
      >
        <Typography variant="caption" sx={{ color: "#5f6368", fontSize: "12px" }}>
          English (United States)
        </Typography>
        <Box sx={{ display: "flex", gap: 2 }}>
          <Link href="#" underline="none" sx={{ color: "#5f6368", fontSize: "12px" }}>
            Help
          </Link>
          <Link href="#" underline="none" sx={{ color: "#5f6368", fontSize: "12px" }}>
            Privacy
          </Link>
          <Link href="#" underline="none" sx={{ color: "#5f6368", fontSize: "12px" }}>
            Terms
          </Link>
        </Box>
      </Box>
    </Box>
  );
}
