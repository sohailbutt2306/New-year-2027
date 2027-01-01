# Revised New Year 2027 location-sharing website

This version uses the revised greeting:
- No champagne glasses (the webpage is text-based and contains no glasses).
- Updated New Year wishes.
- Signature: Rehaan.
- Email recipient: Sohail.butt2306@gmail.com.

Visitors see the greeting first. Location sharing is optional and happens only
after they press the button and approve the browser permission prompt.

## Deploy without GitHub
1. Create a Resend account at https://resend.com and verify a sender domain/address.
2. Create an account at https://render.com.
3. Create a new Web Service and upload/deploy this project using Render's supported
   direct deploy workflow, or use a supported Git provider if required by your plan.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables `RESEND_API_KEY` and `FROM_EMAIL`.
7. Deploy and use the HTTPS URL provided by the host.

Never put your Resend API key in public files. Browser GPS requires HTTPS
(outside localhost). Email sending won't work until the sender is verified and
the environment variables are set.
