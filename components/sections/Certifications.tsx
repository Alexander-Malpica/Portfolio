"use client";

import { useState } from "react";
import {
  Box,
  Typography,
  Container,
  IconButton,
  Stack,
  Dialog,
  DialogContent,
  DialogTitle,
  Chip,
  useTheme,
  Divider,
  alpha,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import VerifiedIcon from "@mui/icons-material/Verified";
import CloseIcon from "@mui/icons-material/Close";
import type { Certification } from "@/types/portfolio";
import { CERTIFICATIONS } from "@/data";
import { useLanguage } from "../LanguageRegistry";

function isPdf(url?: string) {
  if (!url) return false;
  return url.toLowerCase().endsWith(".pdf");
}

export default function Certifications() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Certification | null>(null);
  const theme = useTheme();
  const { t } = useLanguage();

  const nextSlide = () =>
    setActiveIdx((prev) => (prev + 1) % CERTIFICATIONS.length);

  const prevSlide = () =>
    setActiveIdx(
      (prev) => (prev - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length,
    );

  const handleOpen = (cert: Certification) => {
    setSelected(cert);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelected(null);
  };

  return (
    <Box
      id="certifications"
      sx={{
        py: { xs: 10, md: 12 },
        backgroundColor: "background.paper",
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 6, textAlign: "left" }}>
          <Typography variant="h2" sx={{ fontWeight: 800 }}>
            {t.certifications.title}
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            {t.certifications.description}
          </Typography>
        </Box>

        {/* Carousel */}
        <Box sx={{ position: "relative", py: 4 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
              height: { xs: 320, md: 360 },
              overflow: "hidden",
            }}
          >
            {CERTIFICATIONS.map((cert, index) => {
              let position = index - activeIdx;

              if (activeIdx === 0 && index === CERTIFICATIONS.length - 1)
                position = -1;

              if (activeIdx === CERTIFICATIONS.length - 1 && index === 0)
                position = 1;

              const isActive = index === activeIdx;
              const isVisible = Math.abs(position) <= 1;
              const meta = t.certificationItems[cert.id];

              if (!isVisible) return null;

              return (
                <Box
                  key={cert.id}
                  sx={{
                    position: "absolute",
                    width: { xs: "90%", sm: "70%", md: 500 },
                    transition: "all 0.5s ease",
                    transform: `translateX(${position * 110}%) scale(${
                      isActive ? 1 : 0.9
                    })`,
                    opacity: isActive ? 1 : 0.35,
                    zIndex: isActive ? 10 : 1,
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                >
                  {/* Card */}
                  <Box
                    role="button"
                    tabIndex={0}
                    onClick={() => handleOpen(cert)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") handleOpen(cert);
                    }}
                    sx={{
                      p: 4,
                      borderRadius: 6,
                      border: "1px solid",
                      bgcolor:
                        theme.palette.mode === "dark"
                          ? "#152846"
                          : theme.palette.background.paper,
                      borderColor:
                        theme.palette.mode === "dark"
                          ? alpha(
                              theme.palette.primary.main,
                              isActive ? 0.45 : 0.18,
                            )
                          : isActive
                            ? "primary.main"
                            : "divider",
                      boxShadow: isActive
                        ? theme.palette.mode === "dark"
                          ? "0 24px 70px rgba(0,0,0,0.55)"
                          : "0 20px 50px rgba(37,99,235,0.18)"
                        : theme.palette.mode === "dark"
                          ? "0 12px 30px rgba(0,0,0,0.35)"
                          : "0 4px 12px rgba(0,0,0,0.08)",

                      cursor: "pointer",
                      transition: "transform 0.2s ease",
                      "&:hover": { transform: "translateY(-3px)" },
                      "&:focus-visible": {
                        outline: "none",
                        boxShadow: `0 0 0 3px ${theme.palette.primary.main}33`,
                      },
                    }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      sx={{ mb: 3 }}
                    >
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 3,
                          bgcolor:
                            theme.palette.mode === "dark"
                              ? "rgba(37,99,235,0.18)"
                              : "rgba(37,99,235,0.10)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "primary.main",
                        }}
                      >
                        <VerifiedIcon sx={{ fontSize: 30 }} />
                      </Box>
                    </Stack>

                    <Typography
                      variant="h3"
                      sx={{
                        fontWeight: 900,
                        mb: 1,
                        fontSize: "1.5rem",
                        color: "text.primary",
                      }}
                    >
                      {meta.name}
                    </Typography>

                    <Typography
                      variant="body1"
                      sx={{
                        mb: 3,
                        fontWeight: 600,
                        color: "text.primary",
                        opacity: 0.85,
                      }}
                    >
                      {meta.issuer}
                    </Typography>

                    <Divider sx={{ mb: 2 }} />

                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Chip
                        label={meta.year}
                        sx={{
                          fontWeight: 700,
                          backgroundColor: "#1D4ED8",
                          color: "white",
                          "& .MuiChip-label": {
                            color: "#FFFFFF",
                          },
                        }}
                      />
                      {meta.expiration !== undefined ? (
                        <Chip
                          label={meta.expiration}
                          sx={{
                            fontWeight: 700,
                            backgroundColor: "#1D4ED8",
                            color: "white",
                            "& .MuiChip-label": {
                              color: "#FFFFFF",
                            },
                          }}
                        />
                      ) : (
                        ""
                      )}
                    </Stack>
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* Controls */}
          <IconButton
            onClick={prevSlide}
            sx={{
              position: "absolute",
              left: -50,
              top: "50%",
              transform: "translateY(-50%)",
              bgcolor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
            }}
            aria-label="Previous certification"
          >
            <ChevronLeftIcon />
          </IconButton>

          <IconButton
            onClick={nextSlide}
            sx={{
              position: "absolute",
              right: -50,
              top: "50%",
              transform: "translateY(-50%)",
              bgcolor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
            }}
            aria-label="Next certification"
          >
            <ChevronRightIcon />
          </IconButton>
        </Box>
      </Container>

      {/* Modal */}
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="md"
        disablePortal
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {selected?.name}
          <IconButton
            onClick={handleClose}
            aria-label="Close certification modal"
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          {selected?.doc ? (
            isPdf(selected.doc) ? (
              <Box
                sx={{
                  width: "100%",
                  height: { xs: "60vh", md: "70vh" },
                }}
              >
                <iframe
                  src={selected.doc}
                  title="Certification PDF"
                  style={{ width: "100%", height: "100%", border: 0 }}
                />
              </Box>
            ) : (
              <Box
                component="img"
                src={selected.doc}
                alt={selected?.name}
                sx={{ width: "100%", borderRadius: 2 }}
              />
            )
          ) : (
            <Typography>No preview available.</Typography>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
}
