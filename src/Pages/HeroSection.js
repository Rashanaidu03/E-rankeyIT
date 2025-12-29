import React from "react";
import { Box, Typography, Button, Grid } from "@mui/material";
import RocketIcon from "@mui/icons-material/RocketLaunch";

export default function HeroSection() {
    return (
        <Box
            sx={{
              marginTop:"30px",
                minHeight: "100vh",
                px: { xs: 2, sm: 4, md: 10 },
                py: { xs: 6, md: 10 },
                background: "linear-gradient(to right, #070707, #e7120a)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
            }}
        >
            <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
                {/* ================= LEFT CONTENT ================= */}
                <Grid item xs={12} md={6}>
                    <Typography
                        fontWeight={900}
                        lineHeight={1.1}
                        sx={{ fontSize: { xs: "2.4rem", md: "3.8rem" } }}
                    >
                        Empowering{" "}
                        <Box component="span" sx={{ color: "#a5b4fc" }}>
                            Growth
                        </Box>{" "}
                        through{" "}
                        <Box component="span" sx={{ color: "#ff9f43" }}>
                            Innovation
                        </Box>
                    </Typography>

                    <Typography
                        sx={{
                            mt: 3,
                            fontSize: "1.1rem",
                            color: "#dbe4ff",
                            maxWidth: 520,
                        }}
                    >
                        Transforming businesses and education with{" "}
                        <Box component="span" sx={{ color: "#67e8f9", fontWeight: 600 }}>
                            cutting-edge technology
                        </Box>
                        ,{" "}
                        <Box component="span" sx={{ color: "#c4b5fd", fontWeight: 600 }}>
                            digital learning
                        </Box>{" "}
                        and{" "}
                        <Box component="span" sx={{ color: "#fda4af", fontWeight: 600 }}>
                            talent solutions
                        </Box>
                        .
                    </Typography>

                    <Typography sx={{ mt: 3, color: "#facc15", fontWeight: 500 }}>
                        ⚡ IT • EdTech • Staffing Solutions
                    </Typography>

                    {/* Buttons */}
                    <Box
                        sx={{
                            mt: 5,
                            display: "flex",
                            gap: 3,
                            flexWrap: "wrap",
                        }}
                    >
                        <Button
                            startIcon={<RocketIcon />}
                            sx={{
                                px: 4,
                                py: 1.6,
                                borderRadius: 999,
                                textTransform: "none",
                                fontWeight: 600,
                                color: "#fff",
                                background:
                                    "linear-gradient(90deg, #8b5cf6, #06b6d4)",
                                "&:hover": {
                                    transform: "translateY(-2px)",
                                },
                            }}
                        >
                            Explore Our Services →
                        </Button>

                        <Button
                            sx={{
                                px: 4,
                                py: 1.6,
                                borderRadius: 999,
                                textTransform: "none",
                                color: "#fff",
                                border: "1px solid rgba(255,255,255,0.4)",
                                "&:hover": {
                                    backgroundColor: "rgba(255,255,255,0.08)",
                                },
                            }}
                        >
                            Get In Touch
                        </Button>
                    </Box>

                    {/* Stats */}
                    <Box
                        sx={{
                            mt: 8,
                            display: "flex",
                            gap: 6,
                            flexWrap: "wrap",
                        }}
                    >
                        {[
                            { value: "25+", label: "Years Experience", color: "#67e8f9" },
                            { value: "100+", label: "Clients Served", color: "#f9a8d4" },
                            { value: "50+", label: "Projects Delivered", color: "#fde047" },
                        ].map((item, i) => (
                            <Box key={i}>
                                <Typography
                                    fontSize="2.2rem"
                                    fontWeight={900}
                                    sx={{ color: item.color }}
                                >
                                    {item.value}
                                </Typography>
                                <Typography sx={{ color: "#dbeafe" }}>
                                    {item.label}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                </Grid>

                {/* ================= RIGHT GLASS PANEL ================= */}
                <Grid item xs={12} md={6}>
                    <Box
                        sx={{
                            p: { xs: 3, md: 5 },
                            borderRadius: 6,
                            background: "rgba(255,255,255,0.12)",
                            backdropFilter: "blur(18px)",
                            border: "1px solid rgba(255,255,255,0.25)",
                        }}
                    >
                        <Typography fontWeight={800} fontSize="1.4rem" mb={1}>
                            🚀 Innovation Hub
                        </Typography>
                        <Typography sx={{ color: "#c7d2fe", mb: 4 }}>
                            Technology at its finest
                        </Typography>

                        <Grid container spacing={3}>
                            {[
                                { title: "IT Solutions", desc: "Custom Development", color: "#60a5fa" },
                                { title: "EdTech", desc: "Digital Learning", color: "#4ade80" },
                                { title: "Staffing", desc: "Talent Solutions", color: "#c084fc" },
                                { title: "Marketing", desc: "Digital Branding", color: "#fb7185" },
                            ].map((card, i) => (
                                <Grid item xs={12} sm={6} key={i}>
                                    <Box
                                        sx={{
                                            p: 3,
                                            borderRadius: 4,
                                            background: "rgba(255,255,255,0.15)",
                                            transition: "0.3s",
                                            "&:hover": {
                                                transform: "translateY(-6px)",
                                                background: "rgba(255,255,255,0.25)",
                                            },
                                        }}
                                    >
                                        <Typography fontWeight={700} sx={{ color: card.color }}>
                                            {card.title}
                                        </Typography>
                                        <Typography sx={{ color: "#e0e7ff", fontSize: "0.95rem" }}>
                                            {card.desc}
                                        </Typography>

                                        <Box
                                            sx={{
                                                mt: 2,
                                                height: 6,
                                                borderRadius: 3,
                                                background: "rgba(255,255,255,0.3)",
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    width: "80%",
                                                    height: "100%",
                                                    borderRadius: 3,
                                                    background: card.color,
                                                }}
                                            />
                                        </Box>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
}
