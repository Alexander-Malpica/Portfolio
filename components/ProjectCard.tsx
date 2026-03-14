"use client";

import { useState } from "react";

import {
  Box,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Button,
  IconButton,
  Stack,
  Typography,
  Dialog, // ✅ añadido para el lightbox
  DialogContent, // ✅ añadido
} from "@mui/material";
import {
  alpha,
  type SxProps,
  type Theme,
  useTheme,
} from "@mui/material/styles";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import GitHubIcon from "@mui/icons-material/GitHub";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close"; // ✅ añadido para cerrar el modal
import ZoomInIcon from "@mui/icons-material/ZoomIn"; // ✅ hint visual al hacer hover en la imagen

import type { Project, ProjectStatus } from "@/types/portfolio";

type ProjectCardTextProps = {
  title: string;
  tagline?: string;
  description: string;
};

export type ProjectCardProps = Pick<
  Project,
  "images" | "liveDemoUrl" | "codeUrl" | "techStack" | "status" | "featured"
> &
  ProjectCardTextProps & {
    sx?: SxProps<Theme>;
  };

export default function ProjectCard({
  title,
  tagline,
  description,
  images,
  liveDemoUrl,
  codeUrl,
  techStack,
  status = "In Development",
  featured = false,
  sx,
}: ProjectCardProps) {
  const theme = useTheme();

  // índice activo — compartido entre carousel y lightbox
  const [imgIdx, setImgIdx] = useState(0);

  // ✅ estado del lightbox
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const hasImages = !!images?.length;

  // navegación carousel
  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIdx((p) => (p - 1 + images!.length) % images!.length);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIdx((p) => (p + 1) % images!.length);
  };

  // ✅ abrir lightbox en la imagen actual
  const openLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const statusColor: Record<ProjectStatus, "success" | "warning" | "default"> =
    {
      Completed: "success",
      "In Development": "warning",
      Archived: "default",
    };

  return (
    <>
      <Card
        elevation={0}
        sx={{
          height: "100%",
          minHeight: { xs: 560, sm: 560, md: 560 },
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          borderRadius: 3,
          border: `1px solid ${theme.palette.divider}`,
          backgroundColor:
            theme.palette.mode === "dark"
              ? "#152846"
              : theme.palette.background.paper,
          transition:
            "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: theme.palette.mode === "dark" ? 10 : 6,
            borderColor: alpha(theme.palette.primary.main, 0.5),
          },
          ...sx,
        }}
      >
        {hasImages && (
          <Box sx={{ position: "relative" }}>
            {/* ✅ Imagen clickeable — abre el lightbox */}
            <Box
              onClick={openLightbox}
              sx={{
                cursor: "zoom-in",
                position: "relative",
                "&:hover .zoom-hint": { opacity: 1 }, // ✅ muestra hint al hacer hover
              }}
            >
              <CardMedia
                component="img"
                image={images![imgIdx]}
                alt={`${title} preview ${imgIdx + 1}`}
                sx={{
                  height: 200,
                  objectFit: "cover",
                  borderBottom: `1px solid ${theme.palette.divider}`,
                  transition: "opacity 0.3s ease",
                }}
              />

              {/* ✅ Overlay con icono de zoom — visible solo en hover */}
              <Box
                className="zoom-hint"
                sx={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "rgba(0,0,0,0.25)",
                  opacity: 0,
                  transition: "opacity 0.2s ease",
                }}
              >
                <ZoomInIcon sx={{ color: "white", fontSize: 36 }} />
              </Box>
            </Box>

            {/* Controles carousel — solo si hay más de 1 imagen */}
            {images!.length > 1 && (
              <>
                <IconButton
                  onClick={prevImage}
                  size="small"
                  sx={{
                    position: "absolute",
                    left: 6,
                    top: "50%",
                    transform: "translateY(-50%)",
                    bgcolor: "rgba(0,0,0,0.45)",
                    color: "white",
                    "&:hover": { bgcolor: "rgba(0,0,0,0.65)" },
                  }}
                >
                  <ChevronLeftIcon fontSize="small" />
                </IconButton>

                <IconButton
                  onClick={nextImage}
                  size="small"
                  sx={{
                    position: "absolute",
                    right: 6,
                    top: "50%",
                    transform: "translateY(-50%)",
                    bgcolor: "rgba(0,0,0,0.45)",
                    color: "white",
                    "&:hover": { bgcolor: "rgba(0,0,0,0.65)" },
                  }}
                >
                  <ChevronRightIcon fontSize="small" />
                </IconButton>

                {/* Dots indicadores */}
                <Stack
                  direction="row"
                  spacing={0.5}
                  sx={{
                    position: "absolute",
                    bottom: 8,
                    left: "50%",
                    transform: "translateX(-50%)",
                  }}
                >
                  {images!.map((_, i) => (
                    <Box
                      key={i}
                      onClick={(e) => {
                        e.stopPropagation();
                        setImgIdx(i);
                      }}
                      sx={{
                        width: i === imgIdx ? 16 : 6,
                        height: 6,
                        borderRadius: 999,
                        bgcolor:
                          i === imgIdx ? "white" : "rgba(255,255,255,0.45)",
                        cursor: "pointer",
                        transition: "all 0.25s ease",
                      }}
                    />
                  ))}
                </Stack>
              </>
            )}
          </Box>
        )}

        <CardContent
          sx={{
            flex: "1 1 auto",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Stack
            direction="row"
            alignItems="flex-start"
            justifyContent="space-between"
            spacing={2}
          >
            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="h6"
                sx={{ fontWeight: 700, lineHeight: 1.1 }}
              >
                {title}
              </Typography>

              {tagline ? (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  {tagline}
                </Typography>
              ) : (
                <Box sx={{ height: 20 }} />
              )}
            </Box>

            <Stack alignItems="flex-end" spacing={1} sx={{ minHeight: 64 }}>
              {featured && (
                <Chip
                  label="Featured"
                  size="small"
                  color="secondary"
                  sx={{ fontWeight: 700 }}
                />
              )}

              <Chip
                label={status}
                size="small"
                color={statusColor[status]}
                variant="outlined"
                sx={{ fontWeight: 700 }}
                aria-label={`Project status: ${status}`}
              />
            </Stack>
          </Stack>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 2,
              lineHeight: 1.7,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {description}
          </Typography>

          <Stack
            direction="row"
            mt="auto"
            pt={2}
            gap={1}
            flexWrap="wrap"
            sx={{ minHeight: 72 }}
          >
            {techStack.slice(0, 10).map((tech) => (
              <Chip
                key={tech}
                label={tech}
                size="small"
                variant="outlined"
                sx={{
                  borderColor: theme.palette.divider,
                  bgcolor: alpha(
                    theme.palette.text.primary,
                    theme.palette.mode === "dark" ? 0.04 : 0.02,
                  ),
                }}
              />
            ))}

            {techStack.length > 10 && (
              <Chip
                label={`+${techStack.length - 10}`}
                size="small"
                variant="outlined"
                sx={{ borderColor: theme.palette.divider }}
              />
            )}
          </Stack>
        </CardContent>

        <CardActions sx={{ px: 2, pb: 2, pt: 0, gap: 1, minHeight: 56 }}>
          {liveDemoUrl && (
            <Button
              size="small"
              variant="contained"
              href={liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<OpenInNewIcon />}
            >
              Live
            </Button>
          )}

          {codeUrl && (
            <Button
              size="small"
              variant="outlined"
              href={codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<GitHubIcon />}
            >
              Code
            </Button>
          )}

          <Box sx={{ flexGrow: 1 }} />
        </CardActions>
      </Card>

      {/* ✅ Lightbox — fondo oscuro con blur, imagen completa, navegación y contador */}
      {hasImages && (
        <Dialog
          open={lightboxOpen}
          onClose={closeLightbox}
          maxWidth="lg"
          fullWidth
          slotProps={{
            paper: {
              sx: {
                bgcolor: "rgba(0,0,0,0.92)",
                boxShadow: "none",
                overflow: "visible",
              },
            },
            backdrop: {
              sx: { backdropFilter: "blur(6px)" },
            },
          }}
        >
          {/* ✅ Botón cerrar — flotante encima del modal */}
          <IconButton
            onClick={closeLightbox}
            sx={{
              position: "absolute",
              top: -44,
              right: 0,
              color: "white",
              bgcolor: "rgba(255,255,255,0.1)",
              "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
            }}
          >
            <CloseIcon />
          </IconButton>

          <DialogContent sx={{ p: 0, position: "relative", lineHeight: 0 }}>
            {/* Imagen a tamaño completo */}
            <Box
              component="img"
              src={images![imgIdx]}
              alt={`${title} ${imgIdx + 1}`}
              sx={{
                width: "100%",
                maxHeight: "85vh",
                objectFit: "contain",
                display: "block",
              }}
            />

            {/* ✅ Navegación dentro del lightbox — solo si hay más de 1 imagen */}
            {images!.length > 1 && (
              <>
                <IconButton
                  onClick={prevImage}
                  sx={{
                    position: "absolute",
                    left: 8,
                    top: "50%",
                    transform: "translateY(-50%)",
                    bgcolor: "rgba(0,0,0,0.55)",
                    color: "white",
                    "&:hover": { bgcolor: "rgba(0,0,0,0.8)" },
                  }}
                >
                  <ChevronLeftIcon />
                </IconButton>

                <IconButton
                  onClick={nextImage}
                  sx={{
                    position: "absolute",
                    right: 8,
                    top: "50%",
                    transform: "translateY(-50%)",
                    bgcolor: "rgba(0,0,0,0.55)",
                    color: "white",
                    "&:hover": { bgcolor: "rgba(0,0,0,0.8)" },
                  }}
                >
                  <ChevronRightIcon />
                </IconButton>

                {/* ✅ Contador "2 / 4" */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 12,
                    left: "50%",
                    transform: "translateX(-50%)",
                    bgcolor: "rgba(0,0,0,0.55)",
                    color: "white",
                    px: 2,
                    py: 0.5,
                    borderRadius: 999,
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: 1,
                  }}
                >
                  {imgIdx + 1} / {images!.length}
                </Box>
              </>
            )}
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
