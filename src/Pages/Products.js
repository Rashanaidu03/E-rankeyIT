import * as React from "react";
import { Box, Grid, Card, Typography, LinearProgress, Container } from "@mui/material";
import { styled } from "@mui/material/styles";

// Gradient Card
const GradientCard = styled(Card)(({ bgcolor }) => ({
    borderRadius: 24,
    padding: "24px",
    background: bgcolor,
    color: "#fff",
    boxShadow: "0 16px 40px rgba(0,0,0,0.25)",
    border: "1px solid rgba(255,255,255,0.1)",
}));

// Gradient Linear Progress
const GradientProgress = styled(LinearProgress)(({ barcolor }) => ({
    height: 8,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.15)",
    "& .MuiLinearProgress-bar": {
        borderRadius: 999,
        backgroundImage: `linear-gradient(to right, ${barcolor[0]}, ${barcolor[1]})`,
    },
}));

export default function Products() {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                background: "linear-gradient(to right, #070707, #e7120a)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                // py: 8,
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={4}>
                    {/* IT Solutions */}
                    <Grid item xs={12} sm={6} md={3}>
                        <GradientCard bgcolor="linear-gradient(145deg,#154fbe,#1b8bd6)">
                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                IT Solutions
                            </Typography>
                            <Typography variant="body2" sx={{ opacity: 0.9, mb: 3 }}>
                                Custom Development
                            </Typography>
                            <GradientProgress variant="determinate" value={70} barcolor={["#7dd2ff", "#004dff"]} />
                        </GradientCard>
                    </Grid>

                    {/* EdTech */}
                    <Grid item xs={12} sm={6} md={3}>
                        <GradientCard bgcolor="linear-gradient(145deg,#087f66,#0dbf80)">
                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: "#a5ffcf" }}>
                                EdTech
                            </Typography>
                            <Typography variant="body2" sx={{ opacity: 0.9, mb: 3 }}>
                                Digital Learning
                            </Typography>
                            <GradientProgress variant="determinate" value={80} barcolor={["#74ff9d", "#008f5a"]} />
                        </GradientCard>
                    </Grid>

                    {/* Staffing */}
                    <Grid item xs={12} sm={6} md={3}>
                        <GradientCard bgcolor="linear-gradient(145deg,#5a2e9b,#a44ae4)">
                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                Staffing
                            </Typography>
                            <Typography variant="body2" sx={{ opacity: 0.9, mb: 3 }}>
                                Talent Solutions
                            </Typography>
                            <GradientProgress variant="determinate" value={60} barcolor={["#ff8ad8", "#9121b5"]} />
                        </GradientCard>
                    </Grid>

                    {/* Marketing */}
                    <Grid item xs={12} sm={6} md={3}>
                        <GradientCard bgcolor="linear-gradient(145deg,#a54b26,#ff8b3d)">
                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: "#ffd59f" }}>
                                Marketing
                            </Typography>
                            <Typography variant="body2" sx={{ opacity: 0.9, mb: 3 }}>
                                Digital Branding
                            </Typography>
                            <GradientProgress variant="determinate" value={75} barcolor={["#ffb463", "#b24a1a"]} />
                        </GradientCard>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
