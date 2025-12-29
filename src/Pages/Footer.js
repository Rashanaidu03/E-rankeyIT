import {
    Box,
    Container,
    Grid,
    Typography,
    Divider,
    IconButton,
    Link,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";

import aiao from "../images/Erankey-IT-Services-ISO-Certified.png";

const socialLinks = [
    { icon: FacebookIcon, label: "Facebook", url: "https://www.facebook.com/erankeyitservices" },
    { icon: TwitterIcon, label: "Twitter", url: "https://x.com/erankeyit" },
    { icon: LinkedInIcon, label: "LinkedIn", url: "https://www.linkedin.com/company/erankey-it-services/" },
    { icon: InstagramIcon, label: "Instagram", url: "https://www.linkedin.com/company/erankey-it-services/" },

];

export default function Footer() {
    return (
        <Box component="footer" sx={{ bgcolor: "#0b0b0b", color: "#fff", mt: 10 }}>
            {/* ================= TOP FOOTER ================= */}
            <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
                <Grid container spacing={6}>
                    {/* About */}
                    <Grid item xs={12} md={4}>
                        <Typography fontWeight={700} mb={2}>
                            eranKEY IT Services
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{ color: "#cfcfcf", lineHeight: 1.8 }}
                        >
                            We at e-KEY IT follow a new direction where enthusiasm,
                            innovation and experience merge. We leverage the power
                            of digital to connect, convert, and grow businesses.
                        </Typography>
                    </Grid>

                    {/* Services */}
                    <Grid item xs={12} sm={6} md={3}>
                        <Typography fontWeight={700} mb={2}>
                            Our Services
                        </Typography>
                        {[
                            "Software Development",
                            "IT Consulting",
                            "EdTech Solutions",
                            "Staffing & Recruitment",
                            "Digital Marketing",
                        ].map((item, i) => (
                            <Typography
                                key={i}
                                variant="body2"
                                sx={{
                                    mb: 1,
                                    color: "#cfcfcf",
                                    "&:hover": { color: "#ff5722" },
                                    cursor: "pointer",
                                }}
                            >
                                {item}
                            </Typography>
                        ))}
                    </Grid>

                    {/* Contact */}
                    <Grid item xs={12} sm={6} md={3}>
                        <Typography fontWeight={700} mb={2}>
                            Contact Us
                        </Typography>
                        <Typography variant="body2" sx={{ color: "#cfcfcf", mb: 1 }}>
                            D.No: 45-40-43/1, G4, Abid Nagar
                        </Typography>
                        <Typography variant="body2" sx={{ color: "#cfcfcf", mb: 1 }}>
                            Akkayyapalem, Visakhapatnam
                        </Typography>
                        <Typography variant="body2" sx={{ color: "#cfcfcf" }}>
                            📞 99855 77148
                        </Typography>
                    </Grid>

                    {/* Certifications & Social */}
                    <Grid item xs={12} md={2} textAlign={{ xs: "left", md: "right" }}>
                        <Typography fontWeight={700} mb={2}>
                            Certified
                        </Typography>
                        <Box
                            component="img"
                            src={aiao}
                            alt="ISO Certified"
                            sx={{
                                height: 70,
                                mb: 2,
                                filter: "brightness(1.1)",
                            }}
                        />

                        <Box>
                            {socialLinks.map(({ icon: Icon, label, url }, i) => (
                                <IconButton
                                    key={i}
                                    aria-label={label}
                                    href={url}
                                    target="_blank"
                                    sx={{
                                        fontSize: "100px", // controls icon size
                                        color: "#cfcfcf",
                                        "&:hover": {
                                            color: "#ff5722",
                                            transform: "translateY(-2px)",
                                        },
                                    }}
                                >
                                    <Icon /> {/* removed fontSize="small" */}
                                </IconButton>
                            ))}
                        </Box>

                    </Grid>
                </Grid>
            </Container>

            <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />

            {/* ================= BOTTOM BAR ================= */}
            <Box
                sx={{
                    textAlign: "center",
                    py: 2,
                    px: 2,
                    fontSize: 14,
                    color: "#aaa",
                    bgcolor: "#050505",
                }}
            >
                © {new Date().getFullYear()} eranKEY IT Services. All Rights Reserved.
            </Box>
        </Box>
    );
}
