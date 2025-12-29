import React, { useState } from "react";
import axios from "axios";
import {
  Box,
  Container,
  TextField,
  Button,
  Grid,
  Paper,
  Snackbar,
  Alert,
  MenuItem,
} from "@mui/material";

const Contactform = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Snackbar state
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  /* ------------------ HANDLERS ------------------ */
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  /* ------------------ VALIDATION ------------------ */
  const validate = () => {
    let tempErrors = {};

    if (!formData.fullName.trim())
      tempErrors.fullName = "Full name is required";

    if (!formData.email)
      tempErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      tempErrors.email = "Enter a valid email";

    if (!formData.phone)
      tempErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phone))
      tempErrors.phone = "Enter a valid 10-digit phone number";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  /* ------------------ SUBMIT ------------------ */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/contact",
        formData
      );

      // Success Toast
      setToast({
        open: true,
        message: response.data.message || "Submitted successfully!",
        severity: "success",
      });

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error(error);

      // Error Toast
      setToast({
        open: true,
        message: "Something went wrong. Please try again.",
        severity: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ------------------ UI ------------------ */
  return (
    <>
      <Box
        sx={{
          py: { xs: 10, md: 12 },
          background: "linear-gradient(to right, #070707, #e7120a)",
        }}
      >
        <Container maxWidth="sm">
          <Paper elevation={12} sx={{ p: { xs: 4, md: 5 }, borderRadius: 4 }}>
            <Box component="form" onSubmit={handleSubmit}>
              <Grid spacing={3}>
                <Grid item xs={12} sx={{marginBottom:"30px"}}>
                  <TextField
                    name="fullName"
                    label="Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    error={!!errors.fullName}
                    helperText={errors.fullName}
                    fullWidth
                    required
                  />
                </Grid>

                <Grid item xs={12} sx={{marginBottom:"30px"}}>
                  <TextField
                    name="email"
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={errors.email}
                    fullWidth
                    required
                  />
                </Grid>

                <Grid item xs={12} sx={{marginBottom:"30px"}}>
                  <TextField
                    name="phone"
                    label="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    error={!!errors.phone}
                    helperText={errors.phone}
                    fullWidth
                    required
                  />
                </Grid>

                <Grid item xs={12}>
                <TextField
                  select
                  name="course"
                  label="Select a Course"
                  value={formData.course}
                  onChange={handleChange}
                  error={!!errors.course}
                  helperText={errors.course}
                  fullWidth
                  required
                   sx={{marginBottom:"20px"}}
                >
                  <MenuItem value="US Recruitment">US Recruitment</MenuItem>
                  <MenuItem value="US Bookkeeping & Accounting">
                    US Bookkeeping & Accounting
                  </MenuItem>
                  <MenuItem value="Digital Marketing">
                    Digital Marketing
                  </MenuItem>
                  <MenuItem value="Web Development">
                    Web Development
                  </MenuItem>
                  <MenuItem value="English For Beginners (EFB)">
                    English For Beginners (EFB)
                  </MenuItem>
                </TextField>
              </Grid>

                <Grid item xs={12} sx={{marginBottom:"30px"}}>
                  <TextField
                    name="message"
                    label="Additional Information"
                    value={formData.message}
                    onChange={handleChange}
                    multiline
                    rows={4}
                    fullWidth
                  />
                </Grid>

                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={isSubmitting}
                    sx={{
                      width: "100%",
                      py: 1.5,
                      fontWeight: "bold",
                      borderRadius: "30px",
                    }}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Registration"}
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Paper>
        </Container>
      </Box>

      {/* ------------------ TOAST ------------------ */}
      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={() => setToast({ ...toast, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          severity={toast.severity}
          onClose={() => setToast({ ...toast, open: false })}
          variant="filled"
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default Contactform;












{/* <Grid item xs={12}>
                <TextField
                  name="location"
                  label="Location"
                  value={formData.location}
                  onChange={handleChange}
                  error={!!errors.location}
                  helperText={errors.location}
                  fullWidth
                  required
                   sx={{marginBottom:"20px"}}
                />
              </Grid> */}



