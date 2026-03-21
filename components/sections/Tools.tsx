"use client";

import { Box, Container, Paper, Stack, Typography } from "@mui/material";
import Grid from "@mui/material/GridLegacy";
import { alpha, useTheme } from "@mui/material/styles";
import type { TechItem } from "@/types/portfolio";
import { TECH_STACK } from "@/data";
import { useLanguage } from "../LanguageRegistry";
import Image from "next/image";

function TechBadge({ item }: { item: TechItem }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        px: 1.25,
        py: 0.75,
        borderRadius: 999,
        backgroundColor: alpha(
          theme.palette.common.white,
          isDark ? 0.06 : 0.02,
        ),
        border: `1px solid ${alpha(theme.palette.common.white, isDark ? 0.1 : 0.08)}`,
        transition: "transform 0.2s ease, background-color 0.2s ease",
        "&:hover": {
          transform: "translateY(-2px)",
          backgroundColor: alpha(
            theme.palette.common.white,
            isDark ? 0.1 : 0.05,
          ),
        },
      }}
    >
      {item.logo && (
        <Box
          sx={{ width: 18, height: 18, position: "relative", flexShrink: 0 }}
        >
          <Image
            src={item.logo}
            alt={`${item.name} logo`}
            fill
            sizes="18px"
            style={{ objectFit: "contain", opacity: isDark ? 0.95 : 1 }}
          />
        </Box>
      )}

      <Typography variant="body2" sx={{ fontWeight: 600 }}>
        {item.name}
      </Typography>
    </Box>
  );
}

export default function ToolsTechnologies() {
  const theme = useTheme();
  const { t } = useLanguage();

  return (
    <Box
      id="tools"
      sx={{
        py: { xs: 10, md: 12 },
        backgroundColor: "background.default", // ✅ alterna con otras secciones
        borderTop: `1px solid ${theme.palette.divider}`,
        borderBottom: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: { xs: 3, md: 4 } }}>
          <Typography
            variant="h2"
            sx={{
              mb: 1,
              fontWeight: 800,
              fontSize: { xs: "2.5rem", sm: "3rem", md: "3.75rem" },
            }}
          >
            {t.techStack.title}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {t.techStack.description}
          </Typography>
        </Box>

        {/* Categories */}
        <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
          {TECH_STACK.map((cat) => {
            const meta = t.techStack.categories[cat.id];

            return (
              <Grid item xs={12} sm={6} md={4} key={cat.id}>
                <Paper
                  elevation={0}
                  sx={{
                    height: "100%",
                    p: 2.5,
                    borderRadius: 3,
                    border: `1px solid ${theme.palette.divider}`,
                    backgroundColor:
                      theme.palette.mode === "dark"
                        ? "#152846"
                        : theme.palette.background.paper,
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{ fontWeight: 800, fontSize: "1.25rem", mb: 0.5 }}
                  >
                    {meta.title}
                  </Typography>

                  {meta.description && (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 2 }}
                    >
                      {meta.description}
                    </Typography>
                  )}

                  <Stack direction="row" gap={1} flexWrap="wrap">
                    {cat.items.map((item) => (
                      <TechBadge key={item.id} item={item} />
                    ))}
                  </Stack>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
