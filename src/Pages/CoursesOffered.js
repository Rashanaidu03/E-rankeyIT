import React from "react";
import { Box, Typography, Container, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const CoursesOffered = () => {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                py: { xs: 6, md: 8 },
                mt: 4,
                background:
                    "linear-gradient(135deg, #b31217 0%, #070707 100%)",
                color: "#fff",
            }}
        >
            <Container maxWidth="md">
                <Typography
                    component="h2"
                    textAlign="center"
                    fontWeight={800}
                    sx={{
                        fontSize: { xs: "1.8rem", md: "2.4rem" },
                        mb: 3,
                    }}
                >
                    Courses{" "}
                    <Box component="span" sx={{ color: "#ffccbc" }}>
                        Offered by Us
                    </Box>
                </Typography>

                <Typography
                    textAlign="center"
                    sx={{
                        fontSize: "1rem",
                        lineHeight: 1.8,
                        mb: 4,
                        color: "#f5f5f5",
                        maxWidth: 700,
                        mx: "auto",
                    }}
                >
                    Ready to take the next step towards enhancing your skills and
                    knowledge? Click the{" "}
                    <strong>Register Now</strong> button below to secure your
                    spot in our upcoming courses. Our course registration form
                    is just a click away and opens the door to a world of
                    learning opportunities. Don’t miss this chance to grow and
                    succeed.
                </Typography>

                <Box textAlign="center">
                    <Button
                        size="large"
                        sx={{
                            px: 5,
                            py: 1.6,
                            fontWeight: 700,
                            borderRadius: "999px",
                            textTransform: "none",
                            color: "#fff",
                            background:
                                "linear-gradient(90deg, #ff512f, #dd2476)",
                            "&:hover": {
                                transform: "translateY(-2px)",
                                background:
                                    "linear-gradient(90deg, #dd2476, #ff512f)",
                            },
                        }}
                        onClick={() => navigate("/Contactform")}
                    >
                        Register Now
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

export default CoursesOffered;
