"use client";

import { useMemo, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  Button,
  Chip,
  MenuItem,
  FormControl,
  Select,
  InputLabel,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import Grid from "@mui/material/GridLegacy";
import { useTheme } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useRouter } from "next/navigation";

import ProjectCard from "@/components/ProjectCard";
import { useLanguage } from "@/components/LanguageRegistry";
import { PROJECTS } from "@/data";
import type { ProjectStatus } from "@/types/portfolio";

// ─── Types ────────────────────────────────────────────────────────────────────
type StatusFilter = "All" | ProjectStatus;
type CategoryFilter =
  | "All"
  | "Frontend"
  | "Backend"
  | "Fullstack"
  | "Mobile"
  | "DevOps";

// ─── Category → tech keyword map ─────────────────────────────────────────────
const CATEGORY_TECH_MAP: Record<Exclude<CategoryFilter, "All">, string[]> = {
  Frontend: [
    "React",
    "Next.js",
    "Vue",
    "Angular",
    "TypeScript",
    "JavaScript",
    "CSS",
    "Tailwind",
    "MUI",
    "HTML",
    "SASS",
    "Redux",
    "Svelte",
  ],
  Backend: [
    "Node.js",
    "Express",
    "NestJS",
    "Python",
    "Django",
    "FastAPI",
    "Go",
    "Rust",
    "Java",
    "Spring",
    "PHP",
    "Laravel",
    "GraphQL",
    "REST",
  ],
  Fullstack: ["Next.js", "Nuxt", "Remix", "SvelteKit", "T3"],
  Mobile: ["React Native", "Flutter", "Expo", "Swift", "Kotlin", "Ionic"],
  DevOps: [
    "Docker",
    "Kubernetes",
    "AWS",
    "GCP",
    "Azure",
    "CI/CD",
    "GitHub Actions",
    "Terraform",
    "Linux",
    "Nginx",
  ],
};

const CATEGORY_OPTIONS: CategoryFilter[] = [
  "All",
  "Frontend",
  "Backend",
  "Fullstack",
  "Mobile",
  "DevOps",
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function normalize(s: string) {
  return s.toLowerCase().trim();
}

function matchesCategory(techStack: string[], cat: CategoryFilter): boolean {
  if (cat === "All") return true;
  const keywords = CATEGORY_TECH_MAP[cat];
  return techStack.some((t) =>
    keywords.some((kw) => normalize(t).includes(normalize(kw))),
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AllProjectsPage() {
  const theme = useTheme();
  const { t } = useLanguage();
  const router = useRouter();

  const [status, setStatus] = useState<StatusFilter>("All");
  const [category, setCategory] = useState<CategoryFilter>("All");

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      return (
        (status === "All" || p.status === status) &&
        matchesCategory(p.techStack, category)
      );
    });
  }, [status, category]);

  const clearAll = () => {
    setStatus("All");
    setCategory("All");
  };

  const handleBack = () => {
    router.push("/"); // URL queda como "/"
    setTimeout(() => {
      const el = document.getElementById("projects");
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: "smooth" });
    }, 300); // espera a que la navegación termine
  };

  return (
    <Box
      sx={{
        py: { xs: 10, md: 12 },
        backgroundColor: "background.paper",
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        {/* ── Header ── */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
          spacing={2}
          sx={{ mb: { xs: 3, md: 4 } }}
        >
          <Box>
            <Typography
              variant="h1"
              sx={{
                mb: 1,
                fontWeight: 800,
                fontSize: { xs: "2rem", md: "2.5rem" },
              }}
            >
              {t.projects.allProjectsTitle}
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ maxWidth: 820 }}
            >
              {t.projects.allProjectsDescription}
            </Typography>
          </Box>

          <Button
            onClick={handleBack}
            variant="contained"
            startIcon={<ArrowBackIcon />}
            sx={{
              borderRadius: 3,
              fontWeight: 700,
              px: 3,
              flexShrink: 0,
              boxShadow: "none",
            }}
          >
            {t.projects.backToHome}
          </Button>
        </Stack>

        {/* ── Category chips + Status filter (unified panel) ── */}
        <Box
          sx={{
            mb: 4,
            p: 2.5,
            borderRadius: 3,
            border: `1px solid ${theme.palette.divider}`,
            backgroundColor:
              theme.palette.mode === "dark"
                ? "#152846"
                : theme.palette.background.paper,
          }}
        >
          {/* Top row: category chips (left) + status (right) */}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            flexWrap="wrap"
            gap={1.5}
          >
            <ToggleButtonGroup
              value={category}
              exclusive
              onChange={(_, val) => {
                if (val !== null) setCategory(val);
              }}
              sx={{
                flexWrap: "wrap",
                gap: 1,
                "& .MuiToggleButtonGroup-grouped": {
                  border: `1px solid ${theme.palette.divider} !important`,
                  borderRadius: "20px !important",
                  px: 2.5,
                  py: 0.75,
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  textTransform: "none",
                  transition: "all 0.15s ease",
                },
                "& .Mui-selected": {
                  backgroundColor: `${theme.palette.primary.main} !important`,
                  color: "#fff !important",
                  borderColor: `${theme.palette.primary.main} !important`,
                },
              }}
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <ToggleButton key={cat} value={cat}>
                  {cat}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>

            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel id="status-filter-label">Status</InputLabel>
              <Select
                labelId="status-filter-label"
                label="Status"
                value={status}
                onChange={(e) => setStatus(e.target.value as StatusFilter)}
              >
                <MenuItem value="All">{t.projectStatus.all}</MenuItem>
                <MenuItem value="Completed">
                  {t.projectStatus.completed}
                </MenuItem>
                <MenuItem value="In Development">
                  {t.projectStatus.development}
                </MenuItem>
                <MenuItem value="Archived">{t.projectStatus.archived}</MenuItem>
              </Select>
            </FormControl>
          </Stack>

          {/* Bottom row: results + active filter chips */}
          <Stack
            direction="row"
            spacing={1}
            flexWrap="wrap"
            useFlexGap
            alignItems="center"
            sx={{ mt: 2 }}
          >
            <Chip
              label={`${filtered.length} ${t.projects.results}${filtered.length !== 1 ? "s" : ""}`}
              size="small"
            />
          </Stack>
        </Box>

        {/* ── All / Filtered results ── */}

        {filtered.length === 0 ? (
          <Box
            sx={{
              p: 4,
              borderRadius: 3,
              border: `1px solid ${theme.palette.divider}`,
              textAlign: "center",
              backgroundColor:
                theme.palette.mode === "dark"
                  ? "#152846"
                  : theme.palette.background.paper,
            }}
          >
            <Typography sx={{ fontWeight: 800, mb: 0.5 }}>
              {t.projects.resultsFound}
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              {t.projects.clearing}
            </Typography>
            <Button
              variant="outlined"
              size="small"
              onClick={clearAll}
              sx={{ borderRadius: 3, fontWeight: 700 }}
            >
              {t.projects.clearFilter}
            </Button>
          </Box>
        ) : (
          <Grid container spacing={2.5} alignItems="stretch">
            {filtered.map((item) => {
              const text = t.projectItems[item.id];
              return (
                <Grid
                  key={item.id}
                  item
                  xs={12}
                  sm={6}
                  md={4}
                  sx={{ display: "flex" }}
                >
                  <Box sx={{ width: "100%", display: "flex" }}>
                    <ProjectCard
                      title={text.title}
                      tagline={text.tagline}
                      description={text.description}
                      liveDemoUrl={item.liveDemoUrl}
                      codeUrl={item.codeUrl}
                      techStack={item.techStack}
                      status={item.status}
                      images={item.images}
                      featured={item.featured}
                    />
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Container>
    </Box>
  );
}
