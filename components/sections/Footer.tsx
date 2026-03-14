"use client";

import {
  Box,
  Container,
  Stack,
  Typography,
  Link,
  IconButton,
  useTheme,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import { useLanguage } from "../LanguageRegistry";

export default function Footer() {
  const theme = useTheme();
  const { t } = useLanguage();

  const email = "axmperez18@gmail.com";
  const linkedin = "https://www.linkedin.com/in/alexander-malpica";
  const github = "https://github.com/Alexander-Malpica";

  return (
    <Box
      component="footer"
      sx={{
        py: 4,
        backgroundColor: "background.paper",
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
        >
          <Box>
            <Typography sx={{ fontWeight: 900 }}>
              Alexander X. Malpica Pérez
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t.footer.subtitle}
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: "block", mt: 0.5 }}
            >
              {t.footer.reserved}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1}>
            <IconButton
              component={Link}
              href={`mailto:${email}`}
              aria-label="Email"
              target="_blank"
            >
              <EmailIcon />
            </IconButton>
            <IconButton
              component={Link}
              href={linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
            </IconButton>
            <IconButton
              component={Link}
              href={github}
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
            </IconButton>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
