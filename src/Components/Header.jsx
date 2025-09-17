import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Link,
  IconButton,
  Stack,
  Container,
  useMediaQuery,
  useTheme,
  Box,
  Divider,
} from "@mui/material";
import { Email, Facebook, Instagram, WhatsApp } from "@mui/icons-material";

const Header = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ width: "100%" }}>
      <AppBar
        position="static"
        sx={{
          bgcolor: "#1f3c65",
          py: 0.5,
          boxShadow: "none",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              justifyContent: isMobile ? "center" : "space-between",
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "center" : "center",
              gap: isMobile ? 1 : 0,
            }}
          >
            {/* LEFT SECTION (Contacts) */}
            <Stack
              direction={isMobile ? "row" : "row"}
              spacing={isMobile ? 2 : 2}
              alignItems="center"
              justifyContent="center"
              flexWrap="wrap"
              sx={{ color: "#fff", fontSize: 14 }}
            >
              {/* Email */}
              <Stack direction="row" alignItems="center" spacing={0.5}>
                <Email fontSize="small" />
                <Typography
                  variant="body2"
                  component="a"
                  href="mailto:info@iconicyatra.com"
                  sx={{
                    color: "#fff",
                    textDecoration: "none",
                    fontWeight: 500,
                    "&:hover": { color: "#ffcc00" },
                  }}
                >
                  info@iconicyatra.com
                </Typography>
              </Stack>

              <Divider
                orientation="vertical"
                flexItem
                sx={{
                  bgcolor: "rgba(255,255,255,0.3)",
                  display: { xs: "none", sm: "block" },
                }}
              />

              {/* WhatsApp */}
              <Typography
                variant="body2"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  fontWeight: 500,
                }}
              >
                <WhatsApp fontSize="small" sx={{ mr: 0.5 }} /> +91 70539 00957
              </Typography>

            </Stack>

            {/* Divider between sections for XS only */}
            {isMobile && (
              <Divider
                sx={{
                  my: 1,
                  borderColor: "rgba(255,255,255,0.3)",
                  width: "100%",
                }}
              />
            )}

            {/* RIGHT SECTION (Social + Links) */}
            <Stack
              direction="row"
              spacing={2}
              alignItems="center"
              justifyContent="center"
              flexWrap="wrap"
              sx={{ color: "#fff", fontSize: 14 }}
            >

              {/* Payment */}
              <Link
                href="/payment"
                color="inherit"
                underline="none"
                sx={{
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  "&:hover": { color: "#ffcc00" },
                }}
              >
                Payment Now
              </Link>

              <Divider
                orientation="vertical"
                flexItem
                sx={{
                  bgcolor: "rgba(255,255,255,0.3)",
                  display: { xs: "none", sm: "block" },
                }}
              />

              {/* Admin */}
              <Link
                href="https://iconicyatra.travserver.com/crm/login"
                color="inherit"
                underline="none"
                sx={{
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  "&:hover": { color: "#ffcc00" },
                }}
              >
                Admin
              </Link>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
};

export default Header;
