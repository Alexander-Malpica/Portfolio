"use client";

import { Box, Container, Typography, Stack, Button } from "@mui/material";
import Grid from "@mui/material/GridLegacy";
import { useTheme } from "@mui/material/styles";
import Link from "next/link";
import ProjectCard from "../ProjectCard";
import { PROJECTS } from "@/data";
import { useLanguage } from "../LanguageRegistry";

export default function ProjectsPage() {
  const theme = useTheme();
  const { t } = useLanguage();

  const projects = PROJECTS.slice(0, 3);
  const hasMore = PROJECTS.length > 3;

  return (
    <Box
      id="projects"
      sx={{
        py: { xs: 10, md: 12 },
        backgroundColor: "background.paper",
        borderTop: `1px solid ${theme.palette.divider}`,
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
            {t.projects.title}
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 760 }}
          >
            {t.projects.description}
          </Typography>
        </Box>

        {/* Exactly 3 projects */}
        <Grid container spacing={2.5} alignItems="stretch">
          {projects.map((project) => {
            const meta = t.projectItems[project.id];

            return (
              <Grid
                key={project.id}
                item
                xs={12}
                sm={6}
                md={4}
                sx={{ display: "flex" }}
              >
                <Box sx={{ width: "100%", display: "flex" }}>
                  <ProjectCard
                    key={project.id}
                    title={meta.title}
                    tagline={meta.tagline}
                    description={meta.description}
                    {...project}
                  />
                </Box>
              </Grid>
            );
          })}
        </Grid>

        {/* CTA */}
        {hasMore && (
          <Stack sx={{ mt: 4 }} alignItems="center">
            <Button
              component={Link}
              href="/projects"
              variant="outlined"
              size="large"
              sx={{ fontWeight: 700, px: 4, borderRadius: 3 }}
            >
              {t.projects.viewAll}
            </Button>
          </Stack>
        )}
      </Container>
    </Box>
  );
}
