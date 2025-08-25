import React from 'react';
import {
  Box,
  Grid,
  Typography,
  Link,
  Stack,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CallIcon from '@mui/icons-material/Call';
import EmailIcon from '@mui/icons-material/Email';
import { Link as RouterLink } from 'react-router-dom';
import Calendar from './Calendar';

const Footer = () => {
  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ bgcolor: '#1f3c65', color: '#fff', px: { xs: 2, sm: 4 }, py: { xs: 4, sm: 6 } }}>
        <Grid container spacing={4} justifyContent="center">
          {/* About Section */}
          <Grid item xs={12} sm={6} md={3} textAlign={{ xs: 'center', md: 'left' }}>
            <Box sx={{ mt: 2 }}>
              <img
                src="https://www.travserver.com/iconicyatra/uploads/logo/company/company_logo.png?1751446251815"
                alt="Logo"
                height="70"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
              <Typography variant="h5" sx={{ mt: 2 }}>
                About Iconic yatra.
              </Typography>
              <Typography variant="body1">
                Iconic Yatra is Best and Affordable<br />
                online Travel Platform, offering <br />
                an extensive range of travel<br />
                solutions tailored to meet<br />
                every travelers needs.
              </Typography>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" sx={{ letterSpacing: 0.5, py: 2, textAlign: { xs: 'center', md: 'left' } }}>
              IMPORTANT LINK
            </Typography>
            <Stack spacing={1} alignItems={{ xs: 'center', md: 'flex-start' }}>
              <Link component={RouterLink} to="/gujarat" underline="hover" color="inherit">› Gujarat</Link>
              <Link component={RouterLink} to="/himachal" underline="hover" color="inherit">› Himachal</Link>
              <Link component={RouterLink} to="/kashmir" underline="hover" color="inherit">› Kashmir</Link>
              <Link component={RouterLink} to="/chardham" underline="hover" color="inherit">› Chardham</Link>
              <Link component={RouterLink} to="/kerala" underline="hover" color="inherit">› Kerala</Link>
              <Link component={RouterLink} to="/terms" underline="hover" color="inherit">› Terms & Conditions</Link>
              <Link component={RouterLink} to="/careers" underline="hover" color="inherit">› Careers</Link>
            </Stack>
          </Grid>

          {/* Our Menu */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ letterSpacing: 1.5, py: 2, textAlign: { xs: 'center', md: 'left' } }}>
              OUR MENU
            </Typography>
            <Stack spacing={1} alignItems={{ xs: 'center', md: 'flex-start' }}>
              <Link component={RouterLink} to="/about" underline="hover" color="inherit">› About us</Link>
              <Link component={RouterLink} to="/blogs" underline="hover" color="inherit">› Latest Blogs</Link>
              <Link component={RouterLink} to="/gallary" underline="hover" color="inherit">› Gallary</Link>
              <Link component={RouterLink} to="/honeymoon" underline="hover" color="inherit">› Honeymoon tours</Link>
              <Link component={RouterLink} to="/testimonial" underline="hover" color="inherit">›Testimonials</Link>
              <Link component={RouterLink} to="/contact" underline="hover" color="inherit">› Contact us</Link>
              <Link component={RouterLink} to="https://newscollage.travserver.com/newstoday.html" underline="hover" color="inherit">› Latest News</Link>
            </Stack>
          </Grid>

          {/* Contact Us */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ letterSpacing: 1.5, py: 2, textAlign: { xs: 'center', md: 'left' } }}>
              CONTACT US
            </Typography>
            <Stack spacing={1} alignItems={{ xs: 'center', md: 'flex-start' }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', textAlign: { xs: 'center', md: 'left' } }}>
                <LocationOnIcon sx={{ mr: 1 }} />
                <Typography variant="body2">
                  Rayos Building, Sector 63 Rd, C Block, Sector 63,<br /> Noida, Uttar Pradesh 201301
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <CallIcon sx={{ mr: 1 }} />
                <Typography variant="body2">+91 9958120707 / +91 9990273606</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <EmailIcon sx={{ mr: 1 }} />
                <Typography variant="body2">info@iconicyatra.com</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <EmailIcon sx={{ mr: 1 }} />
                <Typography variant="body2">support@iconicyatra.com</Typography>
              </Box>
            </Stack>
            <Box sx={{ mt: 2, display: 'flex', justifyContent: { xs: 'center', md: 'flex-start' } }}>
              <Calendar />
            </Box>
          </Grid>
        </Grid>

        {/* Footer Bottom */}
        <Box sx={{ borderTop: '1px solid #444', mt: 3, pt: 1.5, textAlign: 'center' }}>
          <Typography variant="body1" sx={{ color: '#ccc' }}>
            Copyright © 2025 <Box component="span" sx={{ color: 'yellow' }}>iconicyatra.com</Box> All rights reserved. 
            <span> © Iconic Pvt. Ltd. Recognized by Ministry of Tourism, Govt of India.</span>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
