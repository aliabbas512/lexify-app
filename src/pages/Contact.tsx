import React, { useRef } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Container,
  Link as MuiLink,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import EmailIcon from "@mui/icons-material/Email";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import FacebookIcon from "@mui/icons-material/Facebook";
import { motion } from "framer-motion";
import { Link as RouterLink } from "react-router-dom";
import { tokens } from "../theme";

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  message: Yup.string().required("Message is required"),
});

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const primaryButtonSx = {
  backgroundColor: tokens.accent,
  color: "#fff",
  px: 3,
  borderRadius: 10,
  textTransform: "none",
  fontWeight: "bold",
  boxShadow: tokens.shadowButton,
  "&:hover": { backgroundColor: tokens.accentHover },
};

export default function ContactUs() {
  const formRef = useRef<HTMLFormElement>(null);

  const formik = useFormik({
    initialValues: { name: "", email: "", message: "" },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      if (formRef.current) {
        formRef.current.submit();
        resetForm();
      }
    },
  });

  return (
    <Box sx={{ backgroundColor: tokens.background, minHeight: "100vh" }}>
      {/* Page Header */}
      <Box sx={{ py: 12, textAlign: "center" }}>
        <Container maxWidth="md">
          <Typography
            variant="h3"
            fontWeight="bold"
            sx={{ color: tokens.primary, mb: 3 }}
          >
            Contact Us
          </Typography>
          <Typography variant="body1" sx={{ color: tokens.textSecondary }}>
            Let’s build something great together. Reach out to us!
          </Typography>
        </Container>
      </Box>

      {/* Contact Form */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <Container maxWidth="sm">
          <Box
            component="form"
            onSubmit={formik.handleSubmit}
            sx={{
              backgroundColor: tokens.paper,
              p: 5,
              borderRadius: 4,
              boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <TextField
              fullWidth
              label="Name"
              name="name"
              variant="filled"
              InputProps={{
                style: { backgroundColor: tokens.paper },
              }}
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
            />
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              variant="filled"
              InputProps={{
                style: { backgroundColor: tokens.paper },
              }}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
            />
            <TextField
              fullWidth
              label="Message"
              name="message"
              variant="filled"
              multiline
              rows={4}
              InputProps={{
                style: { backgroundColor: tokens.paper },
              }}
              value={formik.values.message}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.message && Boolean(formik.errors.message)}
              helperText={formik.touched.message && formik.errors.message}
            />
            <Button type="submit" sx={{ ...primaryButtonSx }}>
              Send Message
            </Button>
          </Box>

          {/* Hidden form for FormSubmit */}
          <form
            ref={formRef}
            action="https://formsubmit.co/aliabbasshah72@gmail.com"
            method="POST"
            style={{ display: "none" }}
          >
            <input
              type="text"
              name="name"
              value={formik.values.name}
              readOnly
            />
            <input
              type="email"
              name="email"
              value={formik.values.email}
              readOnly
            />
            <input
              type="text"
              name="message"
              value={formik.values.message}
              readOnly
            />
            <input type="hidden" name="_captcha" value="false" />
            <input
              type="hidden"
              name="_next"
              value="https://lexify.com/thank-you"
            />
          </form>
        </Container>
      </motion.div>

      {/* Footer */}
      <Box sx={{ borderTop: `1px solid ${tokens.border}`, py: 4, mt: 10 }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 3,
              alignItems: "center",
            }}
          >
            <MuiLink
              component={RouterLink}
              to="/"
              underline="hover"
              sx={{ color: tokens.textSecondary, fontSize: 14 }}
            >
              Home
            </MuiLink>
            <MuiLink
              component={RouterLink}
              to="/contact"
              underline="hover"
              sx={{ color: tokens.textSecondary, fontSize: 14 }}
            >
              Contact
            </MuiLink>
            <MuiLink
              href="#"
              underline="hover"
              sx={{ color: tokens.textSecondary, fontSize: 14 }}
            >
              Privacy Policy
            </MuiLink>
            <MuiLink
              href="#"
              underline="hover"
              sx={{ color: tokens.textSecondary, fontSize: 14 }}
            >
              Terms
            </MuiLink>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
