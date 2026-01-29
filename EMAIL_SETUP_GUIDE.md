# Email Setup Guide for Contact Form

Your contact form is now configured to send emails using **EmailJS**. Follow these steps to get it working:

## Quick Setup (5 minutes)

### 1. Create EmailJS Account
- Go to [emailjs.com](https://www.emailjs.com/)
- Click "Sign Up" and create a free account
- Verify your email address

### 2. Connect Your Email Service
- In the dashboard, go to **Email Services**
- Click **"Add Service"**
- Select your email provider (Gmail, Outlook, Yahoo, etc.)
- **For Gmail users**: 
  - Go to your Google Account settings
  - Enable "Less secure app access" 
  - Return to EmailJS and authorize
- Copy the **SERVICE_ID** it generates (looks like: `service_xxxxxxxxxxxx`)

### 3. Create Email Template
- Go to **Email Templates** in the dashboard
- Click **"Create New Template"**
- Set the template name: "Portfolio Contact Form"
- Add this to the email content:
  ```
  Name: {{from_name}}
  Email: {{from_email}}
  
  Message:
  {{message}}
  ```
- Set "To Email" field to: `{{to_email}}`
- Save and copy the **TEMPLATE_ID** (looks like: `template_xxxxxxxxxxxx`)

### 4. Get Your Public Key
- Go to **Account** settings in the dashboard
- Copy your **PUBLIC_KEY** (looks like: `xxxxxxxxxxxx`)

### 5. Update Configuration File
Open `src/config/emailjsConfig.js` and replace the placeholders:

```javascript
export const emailjsConfig = {
  SERVICE_ID: 'service_xxxxxxxxxxxx',      // Your actual Service ID
  TEMPLATE_ID: 'template_xxxxxxxxxxxx',    // Your actual Template ID
  PUBLIC_KEY: 'xxxxxxxxxxxx',               // Your actual Public Key
};
```

### 6. Test It Out!
- Go to your portfolio website
- Fill out the contact form
- Click "Send Message"
- Check your email inbox for the message!

## Features Included

✅ **Form Validation**
- Checks that all fields are filled
- Validates email format
- Shows error messages if validation fails

✅ **User Feedback**
- "Sending..." state while email is processing
- Success message displayed for 5 seconds
- Error message if something goes wrong
- Button disabled during sending to prevent double-submission

✅ **Professional Error Handling**
- Graceful error messages
- Console logging for debugging
- Automatic retry capability

## Troubleshooting

### Email not being sent?
1. Check that SERVICE_ID, TEMPLATE_ID, and PUBLIC_KEY are correctly pasted
2. Verify your email service is connected in EmailJS dashboard
3. Check browser console (F12) for specific error messages
4. Make sure your email service (Gmail) hasn't blocked the connection

### Template not matching?
Make sure the variable names in your EmailJS template match:
- `{{from_name}}` - Visitor's name
- `{{from_email}}` - Visitor's email
- `{{message}}` - Visitor's message

### Still having issues?
- Check the [EmailJS documentation](https://www.emailjs.com/docs/)
- Look at the browser console (F12 → Console tab) for error messages
- Visit the EmailJS dashboard to verify your setup

## What's Already Done

✅ EmailJS library installed (`@emailjs/browser`)
✅ Contact form component updated with email sending
✅ Configuration file with setup instructions
✅ Form validation and error handling
✅ Loading states and user feedback
✅ Success/error message display

## File Changes

- **src/components/Contact/Contact.js** - Updated with EmailJS integration
- **src/config/emailjsConfig.js** - Configuration file with detailed instructions
- **src/components/Contact/Contact.css** - Added disabled button styling

That's it! Your portfolio's email functionality is ready to go. 🎉
