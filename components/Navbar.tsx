"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

import { useThemeMode } from "@/components/ThemeRegistry";
import { useLanguage } from "./LanguageRegistry";

type NavItem = {
  label: string;
  href: string;
  align?: "top" | "center";
};

function useActiveSection(ids: string[], offsetPx = 96) {
  const [active, setActive] = useState<string>(ids[0] ?? "");

  useEffect(() => {
    if (!ids.length) return;

    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0),
          )[0];

        if (visible?.target?.id) setActive(visible.target.id);
      },
      {
        root: null,
        rootMargin: `-${offsetPx}px 0px -55% 0px`,
        threshold: [0.15, 0.25, 0.35, 0.5, 0.7],
      },
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids, offsetPx]);

  return active;
}

function scrollToHash(href: string, align?: "top" | "center") {
  if (!href.startsWith("#")) return;
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (!el) return;

  const NAV_HEIGHT = 84;
  const elRect = el.getBoundingClientRect();
  let top: number;

  if (align === "top") {
    top = elRect.top + window.scrollY - NAV_HEIGHT - 32;
  } else {
    const elCenter = elRect.top + window.scrollY + elRect.height / 2;
    const viewportCenter = window.innerHeight / 2;
    top = elCenter - viewportCenter - NAV_HEIGHT / 2;
  }

  window.scrollTo({ top, behavior: "smooth" });
}

export default function Navbar() {
  const theme = useTheme();
  const { mode, toggleMode } = useThemeMode();
  const [open, setOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  const items: NavItem[] = useMemo(
    () => [
      { label: t.navbar.home, href: "#home" },
      { label: t.navbar.about, href: "#about" },
      { label: t.navbar.tools, href: "#tools" },
      { label: t.navbar.projects, href: "#projects" },
      { label: t.navbar.experience, href: "#experience", align: "top" },
      { label: t.navbar.certifications, href: "#certifications" },
      { label: t.navbar.contact, href: "#contact" },
    ],
    [t],
  );

  const sectionIds = useMemo(
    () => items.map((i) => i.href.replace("#", "")),
    [items],
  );

  const activeId = useActiveSection(sectionIds);

  return (
    <AppBar
      position="fixed"
      elevation={20}
      sx={{
        borderTop: `1px solid ${theme.palette.divider}`,
        borderBottom: `1px solid ${theme.palette.divider}`,
        backgroundColor: alpha(theme.palette.background.paper, 0.72),
        backdropFilter: "blur(12px)",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ height: 72 }}>
          {/* Brand */}
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1.5, flex: 1 }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 900,
                letterSpacing: 0.3,
                color: "text.primary",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              Alexander Malpica
            </Typography>
          </Box>

          {/* Desktop nav */}
          <Stack
            direction="row"
            spacing={0.5}
            sx={{ display: { xs: "none", md: "flex" }, alignItems: "center" }}
          >
            {items.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeId === id;

              return (
                <Button
                  key={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHash(item.href, item.align);
                  }}
                  sx={{
                    px: 1.25,
                    borderRadius: 999,
                    fontWeight: 800,
                    color: isActive ? "text.primary" : "text.secondary",
                    backgroundColor: isActive
                      ? alpha(
                          theme.palette.primary.main,
                          theme.palette.mode === "dark" ? 0.22 : 0.1,
                        )
                      : "transparent",
                    "&:hover": {
                      backgroundColor: alpha(
                        theme.palette.text.primary,
                        theme.palette.mode === "dark" ? 0.08 : 0.06,
                      ),
                    },
                  }}
                >
                  {item.label}
                </Button>
              );
            })}

            <IconButton
              aria-label="Toggle theme"
              onClick={toggleMode}
              sx={{
                ml: 0.75,
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 2,
              }}
            >
              {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>

            <Button
              onClick={toggleLang}
              sx={{
                ml: 0.75,
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 2,
                fontWeight: 900,
                px: 1.25,
              }}
            >
              {lang.toUpperCase()}
            </Button>
          </Stack>

          {/* Mobile controls */}
          <Stack
            direction="row"
            spacing={1}
            sx={{ display: { xs: "flex", md: "none" } }}
          >
            <IconButton
              aria-label="Toggle theme"
              onClick={toggleMode}
              sx={{
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 2,
              }}
            >
              {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
            <Button
              onClick={toggleLang}
              sx={{
                ml: 0.75,
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 2,
                fontWeight: 900,
                px: 1.25,
              }}
            >
              {lang.toUpperCase()}
            </Button>

            <IconButton
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              sx={{
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 2,
              }}
            >
              <MenuIcon />
            </IconButton>
          </Stack>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: {
            width: 320,
            backgroundColor: "background.paper",
            borderLeft: `1px solid ${theme.palette.divider}`,
          },
        }}
      >
        <Box
          sx={{
            p: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography sx={{ fontWeight: 900 }}>Menu</Typography>
          <IconButton aria-label="Close menu" onClick={() => setOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>

        <List sx={{ px: 1 }}>
          {items.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeId === id;

            return (
              <ListItemButton
                key={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  setTimeout(() => scrollToHash(item.href, item.align), 120);
                }}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  fontWeight: 800,
                  backgroundColor: isActive
                    ? alpha(
                        theme.palette.primary.main,
                        theme.palette.mode === "dark" ? 0.22 : 0.1,
                      )
                    : "transparent",
                }}
              >
                <Typography sx={{ fontWeight: 800 }}>{item.label}</Typography>
              </ListItemButton>
            );
          })}
        </List>
      </Drawer>
    </AppBar>
  );
}
