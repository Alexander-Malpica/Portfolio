"use client";

import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Stack,
  Card,
  CardContent,
  Snackbar,
  Alert,
  useTheme,
} from "@mui/material";
import Grid from "@mui/material/GridLegacy";
import { useLanguage } from "../LanguageRegistry";

export default function ContactMe() {
  const theme = useTheme();
  const [name, setName] = useState("");
  const [fromEmail, setFromEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [website, setWebsite] = useState("");
  const [toast, setToast] = useState<{
    open: boolean;
    type: "success" | "error";
    text: string;
  }>({
    open: false,
    type: "success",
    text: "",
  });
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    if (!name.trim() || !fromEmail.trim() || !message.trim()) {
      setToast({
        open: true,
        type: "error",
        text: t.contact.incomplete,
      });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, fromEmail, message, website }),
      });

      if (!res.ok) throw new Error("Request failed");

      setToast({ open: true, type: "success", text: t.contact.success });
      setName("");
      setFromEmail("");
      setMessage("");
    } catch {
      setToast({ open: true, type: "error", text: t.contact.error });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      id="contact"
      sx={{
        py: { xs: 10, md: 12 },
        backgroundColor: "background.default",
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 6 }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "2.5rem", sm: "3rem", md: "3.75rem" },
            }}
          >
            {t.contact.title}
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mt: 1, maxWidth: 720 }}
          >
            {t.contact.description}
          </Typography>
        </Box>

        <Box sx={{ maxWidth: 950, justifySelf: "center" }}>
          <Card
            elevation={0}
            sx={{
              borderRadius: 3,
              border: `1px solid ${theme.palette.divider}`,
              backgroundColor:
                theme.palette.mode === "dark"
                  ? "#152846"
                  : theme.palette.background.paper,
              boxShadow:
                theme.palette.mode === "dark"
                  ? "0 20px 50px rgba(0,0,0,0.45)"
                  : "0 10px 30px rgba(0,0,0,0.08)",
            }}
          >
            <CardContent>
              <Typography
                variant="h3"
                sx={{ fontWeight: 900, mb: 5, fontSize: "1.5rem" }}
              >
                {t.contact.sendMessage}
              </Typography>

              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label={t.contact.name}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      fullWidth
                      required
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          backgroundColor:
                            theme.palette.mode === "dark"
                              ? "rgba(255,255,255,0.03)"
                              : "rgba(0,0,0,0.02)",
                        },
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      label={t.contact.email}
                      type="email"
                      value={fromEmail}
                      onChange={(e) => setFromEmail(e.target.value)}
                      fullWidth
                      required
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          backgroundColor:
                            theme.palette.mode === "dark"
                              ? "rgba(255,255,255,0.03)"
                              : "rgba(0,0,0,0.02)",
                        },
                      }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      label="Website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      sx={{ display: "none" }}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                    <TextField
                      label={t.contact.message}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      fullWidth
                      required
                      multiline
                      minRows={5}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          backgroundColor:
                            theme.palette.mode === "dark"
                              ? "rgba(255,255,255,0.03)"
                              : "rgba(0,0,0,0.02)",
                        },
                      }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      spacing={1.5}
                      justifyContent="flex-end"
                    >
                      <Button
                        variant="outlined"
                        onClick={() => {
                          setName("");
                          setFromEmail("");
                          setMessage("");
                          setToast({
                            open: true,
                            type: "success",
                            text: t.contact.cleared,
                          });
                        }}
                      >
                        {t.contact.clear}
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        disabled={loading}
                        sx={{
                          fontWeight: 900,
                          px: 3,
                          boxShadow:
                            theme.palette.mode === "dark"
                              ? "0 10px 30px rgba(37,99,235,0.45)"
                              : "0 10px 30px rgba(37,99,235,0.25)",
                        }}
                      >
                        {loading ? t.contact.sending : t.contact.send}
                      </Button>
                    </Stack>
                  </Grid>
                </Grid>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Container>

      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={toast.type}
          variant="filled"
          onClose={() => setToast((t) => ({ ...t, open: false }))}
        >
          {toast.text}
        </Alert>
      </Snackbar>
    </Box>
  );
}
