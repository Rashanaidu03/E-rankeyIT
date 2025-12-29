import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";

const industries = [
    {
        title: "Information Technology",
        description:
            "Company that offers design and build services for you from initial sketches to the final production.",
    },
    {
        title: "Banking",
        description:
            "We consider all the drivers of change – from the ground up and we’ll motivate and support you to make the change.",
    },
    {
        title: "Oil & Gas",
        description:
            "Design repeatable growth models and innovation pipelines that generate new products with higher potential and lower risks of failure.",
    },
    {
        title: "Retail",
        description:
            "We work buy-side and sell-side and give our clients hard-hitting and objective answers and focus hard on the best opportunities.",
    },
    {
        title: "Healthcare",
        description:
            "We work across all the major geographies, meaning we understand the underlying drivers in construction markets.",
    },
    {
        title: "Telecom",
        description:
            "Scheduled transport operations, from broad market trends and strategy to the development of integrated commercial strategies.",
    },
];

const Industries = () => {
    return (
        <Box sx={{ py: 8, backgroundColor: "#fff" }}>
            <Container maxWidth="lg">
                {/* Section Title */}
                <Box textAlign="center" mb={6}>
                    <Typography
                        variant="h4"
                        fontWeight="bold"
                        sx={{
                            display: "inline-block",
                            px: 4,
                            py: 1,
                            // backgroundColor: "#daebecff",
                            borderRadius: 1,
                            // sx={{ bgcolor: "rgb(231, 18, 10)" }}

                            bgcolor: "rgb(231, 18, 10)"
                        }}
                    >
                        Industries we serve
                    </Typography>
                </Box>

                {/* Grid */}
                <Grid container spacing={6}>
                    {industries.map((item, index) => (

                        <Grid item xs={12} sm={6} md={4} key={index} sx={{ display: "flex", width: "30%" }} >
                            <Box

                                sx={{
                                    textAlign: "center",
                                    px: 3,
                                    py: 4,
                                    height: "100%",
                                    borderRadius: 2,

                                    transition: "all 0.3s ease",

                                    "&:hover": {
                                        // backgroundColor: "#2c9e15ff",
                                        bgcolor: "rgb(231, 18, 10)",
                                        boxShadow: "0 8px 24px rgba(0,0,0,0.08)",

                                    },
                                }}
                            >
                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                    sx={{ color: "#1a3c6e", mb: 2 }}
                                >
                                    {item.title}
                                </Typography>

                                <Typography
                                    variant="body1"
                                    sx={{ color: "#4a4a4a", lineHeight: 1.7 }}
                                >
                                    {item.description}
                                </Typography>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Container >
        </Box >

    );
};

export default Industries;
