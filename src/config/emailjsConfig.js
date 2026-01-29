// EmailJS Configuration
// Get your credentials from https://dashboard.emailjs.com/
// This file contains the credentials needed to send emails from your contact form

export const emailjsConfig = {
  SERVICE_ID: 'service_n90ckvk', // Get from EmailJS dashboard - Step 3
  TEMPLATE_ID: 'template_fqdzu4h', // Get from EmailJS dashboard - Step 4
  PUBLIC_KEY: 'L08YN6iNpkGwqRIex', // Get from EmailJS dashboard - Step 5
  TO_EMAIL: 'jake.musico@urios.edu.ph', // Your email address to receive messages
};

// ============================================
// SETUP INSTRUCTIONS - Follow these steps:
// ============================================
// 
// Step 1: Create EmailJS Account
//   - Go to https://www.emailjs.com/
//   - Click "Sign up" and create a free account
//   - Verify your email address
//
// Step 2: Create Email Service
//   - Go to Dashboard > Email Services
//   - Click "Add Service"
//   - Choose your email provider (Gmail, Outlook, Yahoo, etc.)
//   - For Gmail: Enable "Less secure app access" in your Google Account
//   - Connect and authorize
//   - Copy your SERVICE_ID (looks like: service_xxxxxxxxxxxx)
//   - Paste into emailjsConfig.SERVICE_ID above
//
// Step 3: Create Email Template
//   - Go to Dashboard > Email Templates
//   - Click "Create New Template"
//   - Name: "Contact Form Template" (or any name)
//   - Subject: "New Contact from {{from_name}}"
//   - Email Content (Template Variables):
//     Name: {{from_name}}
//     Email: {{from_email}}
//     Message: {{message}}
//   - Set "To Email": {{to_email}} (or your email address)
//   - Save template
//   - Copy your TEMPLATE_ID (looks like: template_xxxxxxxxxxxx)
//   - Paste into emailjsConfig.TEMPLATE_ID above
//
// Step 4: Get API Credentials
//   - Go to Dashboard > Account
//   - Copy your PUBLIC_KEY (looks like: xxxxxxxxxxxx)
//   - Paste into emailjsConfig.PUBLIC_KEY above
//
// Step 5: Update Your Email Address
//   - Go to Contact.js component
//   - Find the emailjs.send() call in handleSubmit function
//   - Make sure your email address is in the to_email field
//
// Step 6: Test
//   - Fill out the contact form on your portfolio
//   - Click "Send Message"
//   - You should receive an email at your address
//
// ============================================
// TEMPLATE VARIABLES (Used in Contact.js):
// ============================================

export const emailTemplate = {
  from_name: 'from_name', // Template variable for sender name
  from_email: 'from_email', // Template variable for sender email
  message: 'message', // Template variable for message body
  to_email: 'to_email', // Template variable for recipient email
};
