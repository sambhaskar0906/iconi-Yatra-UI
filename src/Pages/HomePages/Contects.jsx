import React from 'react';
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Stack,
  useMediaQuery,
  Paper,
  Divider,
} from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import bannerImg from '../../assets/Banner/banner4.jpg';

const ContactUs = () => {
  const isMobile = useMediaQuery('(max-width:600px)');

  return (
    <>
      {/* Hero Banner */}
      <Box
        sx={{
          position: 'relative',
          height: { xs: 220, md: 300 },
          backgroundImage: `url(${bannerImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          textAlign: 'center',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.5)', // <-- overlay color
            zIndex: 1,
          },
        }}
      >
        <Box
          sx={{
            position: 'relative',
            zIndex: 2, // <-- text overlay ke upar dikhe
            p: { xs: 2, md: 4 },
            borderRadius: 3,
          }}
        >
          <Typography variant="h3" fontWeight="bold" sx={{
            fontSize: { xs: '1.8rem', md: '2rem' },
          }}>
            CONTACT US
          </Typography>
          <Typography variant="subtitle1" sx={{ fontSize: { xs: '1rem', md: '1rem' }, }}>
            We’re here to assist you anytime, anywhere
          </Typography>
        </Box>
      </Box>


      {/* Main Section */}
      <Box sx={{ py: 6, backgroundColor: '#f9f9f9' }}>
        <Grid container spacing={4} sx={{ px: { xs: 2, md: 8 } }}>
          {/* Left Side - Contact Info */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Paper
              elevation={4}
              sx={{
                background: 'linear-gradient(135deg, #2a5298 0%, #1e3c72 100%)',
                borderRadius: 4,
                color: 'white',
                height: '100%',
                p: { xs: 3, md: 4 },
                boxShadow: '0px 6px 18px rgba(0,0,0,0.3)',
              }}
            >
              <Typography variant="h6" color="orange" fontWeight="bold" gutterBottom>
                Contact Info
              </Typography>
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                Let's Connect With Us
              </Typography>
              <Typography variant="body2" gutterBottom>
                We will help you regarding your query 24/7
              </Typography>

              <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.3)' }} />

              <Stack direction="row" spacing={2} alignItems="flex-start" mt={2}>
                <PhoneIcon />
                <Box>
                  <Typography fontWeight="bold">Phone Numbers</Typography>
                  <Typography>+91 1204099066</Typography>
                  <Typography>+91 9696974038</Typography>
                </Box>
              </Stack>

              <Stack direction="row" spacing={2} alignItems="flex-start" mt={3}>
                <LocationOnIcon />
                <Box mt={3}>
                  <Typography fontWeight="bold">Office Address</Typography>
                  <Typography>B-25 Sector-64, Noida (201307), Uttar Pradesh</Typography>
                </Box>
              </Stack>

              <Stack direction="row" spacing={2} alignItems="center" mt={3}>
                <MailOutlineIcon />
                <Box>
                  <Typography fontWeight="bold">Email</Typography>
                  <Typography>info@iconicyatra.in</Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>

          {/* Right Side - Contact Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper
              elevation={3}
              sx={{
                p: { xs: 3, md: 5 },
                borderRadius: 4,
                background: '#fff',
                boxShadow: '0px 6px 18px rgba(0,0,0,0.1)',
              }}
            >
              <Typography
                variant="h5"
                fontWeight="bold"
                gutterBottom
                textAlign="center"
                mb={4}
              >
                Send Us a Message
              </Typography>

              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    label="Your Name*"
                    fullWidth
                    required
                    variant="outlined"
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    label="Your Email*"
                    type="email"
                    fullWidth
                    required
                    variant="outlined"
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    label="Your Message*"
                    multiline
                    rows={5}
                    fullWidth
                    required
                    variant="outlined"
                  />
                </Grid>

                <Grid size={{ xs: 12 }} textAlign="center">
                  <Button
                    variant="contained"
                    sx={{
                      background: 'linear-gradient(90deg, #1a237e 0%, #3949ab 100%)',
                      px: 6,
                      py: 1.5,
                      borderRadius: '30px',
                      fontWeight: 'bold',
                      letterSpacing: 1,
                      transition: '0.3s',
                      '&:hover': {
                        background: 'linear-gradient(90deg, #3949ab 0%, #1a237e 100%)',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    SEND MESSAGE
                  </Button>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Box>

      {/* Full-width Google Map */}
      <Box sx={{ mt: 4 }}>
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.92404625914!2d77.06889969468788!3d28.527582010802037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce43c46e2de13%3A0xf07f63f8cc8c0b9a!2sSector%2018%2C%20Noida%2C%20Uttar%20Pradesh%20201301!5e0!3m2!1sen!2sin!4v1720519366677!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </Box>
    </>
  );
};

export default ContactUs;
