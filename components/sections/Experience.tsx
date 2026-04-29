"use client";

import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
} from "@mui/lab";
import {
  Box,
  Container,
  Stack,
  Typography,
  Divider,
  Chip,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { EXPERIENCES } from "@/data";
import { useLanguage } from "../LanguageRegistry";

export default function ExperiencePage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const { t } = useLanguage();

  return (
    <Box
      id="experience"
      sx={{
        py: { xs: 10, md: 12 },
        backgroundColor: "background.default",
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
            {t.experience.title}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {t.experience.description}
          </Typography>
        </Box>

        <Timeline
          position="right"
          sx={{
            ml: 0,
            pl: 0,
            [`& .MuiTimelineItem-root:before`]: { flex: 0, p: 0 },
            "& .MuiTimelineItem-root": { alignItems: "stretch" },
            "& .MuiTimelineConnector-root": {
              backgroundColor: isDark
                ? alpha(theme.palette.primary.main, 0.25)
                : theme.palette.divider,
            },
            "& .MuiTimelineDot-root": {
              backgroundColor: theme.palette.primary.main,
            },

            "& .MuiTimelineContent-root": { px: { xs: 0, md: 2 } },
          }}
        >
          {EXPERIENCES.map((item, index) => {
            const meta = t.experienceItems[item.id];
            return (
              <TimelineItem key={`${meta.title}-${index}`}>
                <TimelineSeparator sx={{ ml: { xs: 0, sm: 1 } }}>
                  <TimelineConnector />
                  <TimelineDot color="primary" />

                  <TimelineConnector />
                </TimelineSeparator>

                <TimelineContent>
                  <Box
                    sx={{
                      borderRadius: 3,
                      border: `1px solid ${theme.palette.divider}`,
                      borderColor: isDark
                        ? alpha(theme.palette.primary.main, 0.22)
                        : theme.palette.divider,

                      backgroundColor: isDark
                        ? "#152846"
                        : theme.palette.background.paper,

                      p: { xs: 2, sm: 2.5, md: 3 },
                      ml: { xs: 1, sm: 1.5, md: 2 },
                      transition: "transform 0.2s ease, box-shadow 0.2s ease",
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: isDark ? 10 : 6,
                      },
                    }}
                  >
                    <Stack spacing={0.75}>
                      <Typography
                        variant="h3"
                        sx={{
                          fontWeight: 800,
                          lineHeight: 1.25,
                          fontSize: "1.25rem",
                        }}
                      >
                        {meta.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        fontWeight={650}
                        color="text.secondary"
                      >
                        {meta.subtitle}
                      </Typography>

                      <Typography variant="body2" color="text.secondary">
                        {meta.year}
                      </Typography>
                    </Stack>

                    <Divider
                      sx={{
                        my: 1.75,
                        borderColor: "divider",
                        borderBottomWidth: 3.5,
                      }}
                    />

                    {/* Highlights */}
                    <Box component="ul" sx={{ pl: 2.2, m: 0, mt: 1.5 }}>
                      {meta.highlights.map((h, i) => (
                        <Box key={i} component="li" sx={{ mb: 1 }}>
                          <Typography
                            variant="body2"
                            sx={{
                              color: "text.secondary",
                              lineHeight: 1.7,
                              fontSize: "15px",
                            }}
                          >
                            {h}
                          </Typography>
                        </Box>
                      ))}
                    </Box>

                    {/* Tech chips */}
                    {item.tech?.length ? (
                      <Stack
                        direction="row"
                        gap={1}
                        flexWrap="wrap"
                        sx={{ mt: 2 }}
                      >
                        {item.tech.slice(0, 6).map((t) => (
                          <Chip
                            key={t}
                            label={t}
                            size="small"
                            variant="outlined"
                            sx={{
                              borderColor: theme.palette.divider,
                              bgcolor: isDark
                                ? alpha(theme.palette.common.white, 0.04)
                                : alpha(theme.palette.text.primary, 0.03),
                            }}
                          />
                        ))}
                        {item.tech.length > 6 && (
                          <Chip
                            label={`+${item.tech.length - 6}`}
                            size="small"
                            variant="outlined"
                            sx={{ borderColor: theme.palette.divider }}
                          />
                        )}
                      </Stack>
                    ) : null}
                  </Box>
                </TimelineContent>
              </TimelineItem>
            );
          })}
        </Timeline>
      </Container>
    </Box>
  );
}
