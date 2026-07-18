# EmailJS Setup Guide

## ✅ What Was Updated

The website now uses **EmailJS** to send real emails to **ahmedissad@hotmail.fr**. The contact form will actually work once you complete the setup below.

## 🚀 Quick Setup Steps (5 minutes)

### Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click **"Sign Up"** (it's free!)
3. Sign up with Google or email
4. Confirm your email address

### Step 2: Add Email Service

1. In your EmailJS dashboard, go to **"Email Services"**
2. Click **"Add New Service"**
3. Choose **Gmail** (or any email service you prefer)
4. Click **"Connect Account"** and sign in with the Gmail account you want to send FROM
5. Note the **Service ID** (e.g., `service_abc123`)

### Step 3: Create Email Template

1. Go to **"Email Templates"**
2. Click **"Create New Template"**
3. Use this template content:

**Subject:**
```
New Contact Form Submission: {{subject}}
```

**Email Body:**
```
You have received a new message from your website contact form:

From: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

---
This email was sent from your website contact form.
```

4. Set **To Email** to: `{{to_email}}` (this allows the code to specify the recipient)
5. Click **"Save"**
6. Note the **Template ID** (e.g., `template_xyz789`)

### Step 4: Get Your Public Key

1. Go to **"Account"** → **"General"**
2. Find your **Public Key** (e.g., `abc123XYZ456`)
3. Copy it

### Step 5: Update Your Code

Open `script.js` and replace these three values:

**Line 60:** Replace `'YOUR_PUBLIC_KEY'` with your actual public key
```javascript
emailjs.init('YOUR_ACTUAL_PUBLIC_KEY_HERE');
```

**Line 108:** Replace `'YOUR_SERVICE_ID'` and `'YOUR_TEMPLATE_ID'`
```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
```

Example after replacement:
```javascript
emailjs.init('abc123XYZ456');
// ...
emailjs.send('service_abc123', 'template_xyz789', templateParams)
```

### Step 6: Test It!

1. Open `contact.html` in your browser
2. Fill out the contact form
3. Submit it
4. Check **ahmedissad@hotmail.fr** inbox for the email!

## 📧 What Happens Now

When someone submits the contact form:
1. ✅ Form validates the input
2. ✅ Sends data to EmailJS
3. ✅ EmailJS sends an email to **ahmedissad@hotmail.fr**
4. ✅ User sees success/error message
5. ✅ Form resets on success

## 🆓 Free Tier Limits

EmailJS free tier includes:
- 200 emails per month
- All features included
- No credit card required

Perfect for a professional website!

## 🐛 Troubleshooting

**"Failed to send" error?**
- Check browser console (F12) for specific error
- Verify all IDs are correct (Public Key, Service ID, Template ID)
- Make sure you connected your Gmail account properly

**Not receiving emails?**
- Check spam folder
- Verify template recipient is set to `{{to_email}}`
- Test with EmailJS dashboard "Send Test Email" first

**CORS errors?**
- Make sure you're accessing the site via a web server, not `file://`
- Use Live Server extension in VS Code or similar

## 🔒 Security Note

The Public Key is safe to expose in client-side code - it's designed for that. No sensitive credentials are in your code.

## 📞 Need Help?

- EmailJS Documentation: https://www.emailjs.com/docs/
- EmailJS Support: https://www.emailjs.com/support/
