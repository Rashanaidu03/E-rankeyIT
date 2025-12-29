import React from "react";
import {
    Box,
    Typography,
    Grid,
    Button,
} from "@mui/material";

import CodeIcon from "@mui/icons-material/Code";
import PeopleIcon from "@mui/icons-material/People";
import SchoolIcon from "@mui/icons-material/School";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const cards = [
    {
        title: "IT Consulting & Software Development",
        subtitle: "Custom solutions, AI/ML, Cloud, DevOps",
        icon: <CodeIcon />,
        color: "#4dd0ff",
        items: [
            "Custom Software Development",
            "AI/ML Solutions",
            "Cloud Migration",
            "DevOps Implementation",
        ],
    },
    {
        title: "Staffing & Recruitment",
        subtitle: "RPO, Contract Staffing, Executive Search, Payroll",
        icon: <PeopleIcon />,
        color: "#f48fb1",
        items: [
            "RPO Solutions",
            "Contract Staffing",
            "Executive Search",
            "Payroll Management",
        ],
    },
    {
        title: "Education Technology",
        subtitle: "LMS, CMS, 3D AR/VR Learning, Smart Classrooms",
        icon: <SchoolIcon />,
        color: "#66bb6a",
        items: [
            "Learning Management Systems",
            "3D AR/VR Content",
            "Smart Classrooms",
            "Remote Proctoring",
        ],
    },
    {
        title: "Web & Mobile Development",
        subtitle: "Android, iOS, Flutter, React Native",
        icon: <PhoneIphoneIcon />,
        color: "#ff8a65",
        items: [
            "Native Android Apps",
            "iOS Development",
            "Cross-platform Solutions",
            "Progressive Web Apps",
        ],
    },
    {
        title: "Digital Marketing & Branding",
        subtitle: "SEO, PPC, SMM, Brand Identity",
        icon: <TrendingUpIcon />,
        color: "#ffca28",
        items: [
            "Search Engine Optimization",
            "Pay-Per-Click Advertising",
            "Social Media Marketing",
            "Brand Strategy",
        ],
    },
];

export default function CuttingEdgeSolutions() {
    return (
        <Box
            sx={{

                py: 10,
                px: { xs: 3, md: 10 },
                marginTop: "20px",
                background: "linear-gradient(to right, #070707ff, rgb(231, 18, 10))",
                color: "#fff",
            }}
        >
            {/* ================= HEADER ================= */}
            <Box textAlign="center" mb={8}>
                <Typography variant="h3" fontWeight={800}>
                    eranKEY IT {" "}
                    <Box component="span" sx={{ color: "#ce93ff" }}>
                        Services
                    </Box>
                </Typography>

                <Typography sx={{ mt: 2, color: "#dcd6ff", maxWidth: 600, mx: "auto" }}>
                    Transforming businesses with innovative technology solutions that
                    drive growth and success
                </Typography>
            </Box>

            {/* ================= CARDS ================= */}
            <Grid container spacing={4} justifyContent="center" >
                {cards.map((card, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                        <Box
                            sx={{
                                p: 4,
                                // height: "100%",
                                borderRadius: 4,
                                background: "rgba(255,255,255,0.12)",
                                backdropFilter: "blur(12px)",
                                border: "1px solid rgba(255,255,255,0.15)",
                                transition: "0.3s",
                                "&:hover": {
                                    transform: "translateY(-6px)",
                                    background: "rgba(255,255,255,0.18)",
                                },
                            }}
                        >
                            <Box
                                sx={{
                                    width: 44,
                                    height: 44,
                                    borderRadius: 2,
                                    mb: 2,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background: card.color,
                                    color: "#000",
                                }}
                            >
                                {card.icon}
                            </Box>

                            <Typography fontWeight={700} mb={0.5}>
                                {card.title}
                            </Typography>

                            <Typography sx={{ fontSize: "0.9rem", color: "#dcd6ff", mb: 2 }}>
                                {card.subtitle}
                            </Typography>

                            {card.items.map((item, i) => (
                                <Typography
                                    key={i}
                                    sx={{
                                        fontSize: "0.85rem",
                                        mb: 0.8,
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1,
                                        color: "#e6e1ff",
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 6,
                                            height: 6,
                                            borderRadius: "50%",
                                            background: card.color,
                                            mb: 0.8,
                                        }}
                                    />
                                    {item}
                                </Typography>
                            ))}
                        </Box>
                    </Grid>
                ))}
            </Grid>

            {/* ================= BUTTONS ================= */}
            <Box
                sx={{
                    mt: 8,
                    display: "flex",
                    justifyContent: "center",
                    gap: 3,
                    flexWrap: "wrap",
                }}
            >
                <Button
                    variant="contained"
                    sx={{
                        px: 4,
                        py: 1.5,
                        borderRadius: 6,
                        background: "linear-gradient(90deg,#8e2de2,#4a00e0)",
                        textTransform: "none",
                    }}
                >
                    Explore All Services
                </Button>

                <Button
                    variant="outlined"
                    sx={{
                        px: 4,
                        py: 1.5,
                        borderRadius: 6,
                        textTransform: "none",
                        color: "#fff",
                        borderColor: "rgba(255,255,255,0.4)",
                    }}
                >
                    Get Custom Quote
                </Button>
            </Box>
        </Box>
    );
}
