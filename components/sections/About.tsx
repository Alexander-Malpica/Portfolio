"use client";

import { Box, Container, Typography, Stack, Paper } from "@mui/material";
import Grid from "@mui/material/GridLegacy";
import { alpha, useTheme } from "@mui/material/styles";
import { useLanguage } from "../LanguageRegistry";
import ArchitectureIcon from "@mui/icons-material/Architecture";
import SecurityIcon from "@mui/icons-material/Security";
import StorageIcon from "@mui/icons-material/Storage";
import SchoolIcon from "@mui/icons-material/School";

export default function AboutSection() {
  const theme = useTheme();
  const { t } = useLanguage();

  const pillars = [
    {
      title: t.about.pillars.systemsThinking.title,
      desc: t.about.pillars.systemsThinking.description,
      icon: <ArchitectureIcon />,
    },
    {
      title: t.about.pillars.secureArchitecture.title,
      desc: t.about.pillars.secureArchitecture.description,
      icon: <SecurityIcon />,
    },
    {
      title: t.about.pillars.dataModeling.title,
      desc: t.about.pillars.dataModeling.description,
      icon: <StorageIcon />,
    },
  ];

  return (
    <Box
      id="about"
      sx={{
        py: { xs: 10, md: 12 },
        backgroundColor: "background.paper",
        borderTop: `1px solid ${theme.palette.divider}`,
        borderBottom: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          sx={{
            mb: 1,
            fontWeight: 800,
            fontSize: { xs: "2.5rem", sm: "3rem", md: "3.75rem" },
          }}
        >
          {t.about.title}
        </Typography>
        <Grid container spacing={{ xs: 1, md: 6 }} alignItems="center">
          {/* LEFT SIDE – Bio + Education */}
          <Grid item xs={12} md={6}>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              {t.about.intro1}
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              {t.about.intro2}
            </Typography>

            {/* Education Block */}
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                mb: { xs: 1, md: 3 },
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
                backgroundColor:
                  theme.palette.mode === "dark"
                    ? "#152846"
                    : theme.palette.background.paper,
                transition: "all 0.25s ease",
                "&:hover": {
                  backgroundColor:
                    theme.palette.mode === "dark"
                      ? "#193154"
                      : theme.palette.background.paper,
                  borderColor: alpha(theme.palette.primary.main, 0.25),
                  transform: "translateY(-2px)",
                },
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <SchoolIcon color="secondary" />
                <Box>
                  <Typography fontWeight={600}>{t.about.degree}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t.about.university + " | " + t.about.graduation}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t.about.gpa}
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>

          {/* RIGHT SIDE – Engineering Pillars */}
          <Grid item xs={12} md={6}>
            <Stack spacing={2}>
              {pillars.map((p) => (
                <Paper
                  key={p.title}
                  elevation={0}
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    border: `1px solid ${theme.palette.divider}`,
                    backgroundColor:
                      theme.palette.mode === "dark"
                        ? "#152846"
                        : theme.palette.background.paper,
                    transition: "all 0.25s ease",
                    "&:hover": {
                      backgroundColor:
                        theme.palette.mode === "dark"
                          ? "#193154"
                          : theme.palette.background.paper,
                      borderColor: alpha(theme.palette.primary.main, 0.25),
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={1.5}
                    alignItems="center"
                    sx={{ mb: 1 }}
                  >
                    <Box sx={{ color: "secondary.main", display: "flex" }}>
                      {p.icon}
                    </Box>
                    <Typography
                      variant="h3"
                      sx={{
                        fontWeight: 800,
                        fontSize: "1rem",
                        lineHeight: 1.25,
                      }}
                    >
                      {p.title}
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    {p.desc}
                  </Typography>
                </Paper>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
