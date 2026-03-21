/**
 * Hero Component
 *
 * Description:
 * This is the main hero/landing section featuring animated circuit background,
 * typing animation, scroll indicator, social links, and text reveal effects.
 * Includes accessibility features like reduced motion support.
 *
 * COMPLETED TODO:
 * - [x] Add typing animation effect for the tagline
 * - [x] Implement scroll-down indicator/arrow
 * - [x] Include social media quick links
 * - [x] Create animated text reveal effects
 *
 * FUTURE TODO:
 * - [ ] Add particle.js or similar background effects
 * - [ ] Implement video background option
 */

/**
 * Hero Component
 *
 * Description:
 * This is the main hero/landing section featuring animated circuit background,
 * typing animation, scroll indicator, social links, and text reveal effects.
 * Includes accessibility features like reduced motion support.
 */

"use client";
import {
  Box,
  Button,
  Typography,
  useMediaQuery,
  IconButton,
  Stack,
  Link,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import { motion } from "framer-motion";
import CircuitMotion from "@/components/CircuitMotion";
import { useTheme } from "@mui/material/styles";
import { useThemeMode } from "@/components/ThemeRegistry";
import { alpha } from "@mui/material/styles";
import { useLanguage } from "../LanguageRegistry";

export default function HeroPage() {
  const theme = useTheme();
  const { mode } = useThemeMode();
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
  const prefersReduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { t } = useLanguage();

  const tagline = t.hero.title + " | " + t.hero.subtitle;

  const socialLinks = [
    {
      icon: <GitHubIcon />,
      label: "GitHub",
      href: "https://github.com/Alexander-Malpica",
    },
    {
      icon: <LinkedInIcon />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/alexander-malpica",
    },
    {
      icon: <EmailIcon />,
      label: "Email",
      href: "mailto:axmperez18@gmail.com",
    },
  ];

  return (
    <Box
      id="home"
      sx={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        px: { xs: 2, sm: 4, md: 8, lg: 12 },
        py: { xs: 6, md: 8 },
        position: "relative",
        overflow: "hidden",
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
      }}
    >
      {/* Glowing animated circuits background */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          opacity: prefersReduced ? 0.03 : isXs ? 0.05 : 0.07,
          pointerEvents: "none",
          background: `radial-gradient(circle at 30% 30%,
            ${alpha(theme.palette.secondary.main, 0.1)},
            ${alpha(theme.palette.primary.main, 0.06)}
          )`,
          animation: prefersReduced ? "none" : "circuitGlow 20s ease infinite",
          backgroundSize: "400% 400%",
        }}
      />

      {/* Framer Motion circuit paths */}
      {<CircuitMotion />}

      {/* Foreground content */}
      <Box
        sx={{
          zIndex: 1,
          maxWidth: { xs: 640, md: 900, lg: 1024 },
          width: "100%",
          mx: "auto",
        }}
      >
        {/* Name with fade-in animation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Typography
            variant="h1"
            fontWeight="bold"
            color="text.primary"
            sx={{
              fontSize: {
                xs: "clamp(28px, 6vw, 40px)",
                sm: "clamp(36px, 5vw, 54px)",
                md: "clamp(44px, 4vw, 64px)",
              },
              lineHeight: 1.1,
              px: { xs: 1, md: 0 },
              mx: "auto",
              maxWidth: { xs: 560, md: 900 },
            }}
          >
            Alexander X. Malpica Pérez
          </Typography>
        </motion.div>

        {/* Typing animation tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Typography
            variant="h3"
            color="text.primary"
            align="center"
            sx={{
              mt: { xs: 1.5, md: 2 },
              mx: "auto",
              maxWidth: { xs: 520, sm: 620, md: 800 },
              fontSize: { xs: 20, sm: 24, md: 32 },
              lineHeight: { xs: 1.5, md: 1.7 },
              px: { xs: 1, md: 0 },
              textWrap: "balance",
              minHeight: { xs: "60px", sm: "70px" },
            }}
          >
            {tagline}
          </Typography>
        </motion.div>

        {/* Secondary description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Typography
            variant="body1"
            sx={{
              mt: 2,
              mx: "auto",
              maxWidth: { xs: 480, sm: 580, md: 650 },
              fontSize: { xs: 14, sm: 16, md: 20 },
              px: { xs: 1, md: 0 },
              color: "text.primary",
              opacity: 0.85,
            }}
          >
            {t.hero.description}
          </Typography>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          <Button
            variant="contained"
            href="/Alexander-Malpica-CV.pdf"
            download
            aria-label="Download Alexander Malpica resume PDF"
            sx={{
              mt: { xs: 3, md: 4 },
              px: { xs: 3, md: 4 },
              py: { xs: 1.1, md: 1.2 },
              fontSize: { xs: 14, md: 16 },
              width: { xs: "100%", sm: "auto" },
              maxWidth: { xs: 360, sm: "none" },
              mx: "auto",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: 6,
              },
            }}
          >
            📄 {t.hero.downloadCv}
          </Button>
        </motion.div>

        {/* Social Media Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <Stack
            direction="row"
            spacing={2}
            justifyContent="center"
            sx={{ mt: 3 }}
          >
            {socialLinks.map((social, index) => (
              <IconButton
                key={index}
                component={Link}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                sx={{
                  color: "text.primary",
                  bgcolor: alpha(
                    theme.palette.text.primary,
                    mode === "dark" ? 0.08 : 0.04,
                  ),
                  border: `1px solid ${theme.palette.divider}`,
                  transition: "all 0.25s ease",
                  "&:hover": {
                    bgcolor: alpha(
                      theme.palette.text.primary,
                      mode === "dark" ? 0.12 : 0.07,
                    ),
                    transform: "translateY(-3px)",
                  },
                }}
              >
                {social.icon}
              </IconButton>
            ))}
          </Stack>
        </motion.div>
      </Box>
    </Box>
  );
}
