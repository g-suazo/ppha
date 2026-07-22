# Website Forms: IT and cPanel Guide

This document describes how the Contact, Request Demo, and Get Started forms work, how to publish them in cPanel, and which security controls are enabled.

## Overview

The React application does not send email directly. All three forms submit JSON to the same PHP endpoint:

```text
React form
    -> /api/send-form.php
    -> PHP validation and anti-spam controls
    -> PHP mail()
    -> support@payperheadagents.com
```

Email configuration:

```text
From:     Pay Per Head Agents Website <no-reply@payperheadagents.com>
To:       support@payperheadagents.com
Reply-To: Email entered by the visitor
```

Using the visitor's address as `Reply-To` allows Customer Service to reply normally while the message is sent from the authorized company domain.

## Files

- `public/api/send-form.php`: PHP endpoint, validation, email composition, and security controls.
- `src/api/submitForm.js`: initializes protected form sessions and submits form data.
- `src/pages/Contact.jsx`: Contact form.
- `src/pages/Demo.jsx`: Request Demo form.
- `src/pages/GetStarted/SignupWizard.jsx`: Get Started workflow.
- `public/.htaccess`: serves the PHP endpoint directly and sends frontend routes to React Router.

Vite copies everything in `public` into the root of `dist`, so a production build contains:

```text
dist/
|-- .htaccess
|-- index.html
|-- api/
|   `-- send-form.php
`-- assets/
```

## Forms and email contents

### Contact

Email subject: `Website - New contact request`

Fields: name, email, phone, subject, and message.

### Request Demo

Email subject: `Website - New demo request`

Fields: name, email, and phone.

### Get Started

Email subject: `Website - New registration request`

Fields: username, email, phone, requested password, website option, active players, and consent confirmations.

The confirmation-password field is used only in the browser to verify the requested password and is not sent twice. The requested password is included because Customer Service manually creates the account. It is sensitive information; access to the Customer Service mailbox should be restricted, and the customer should be required to change this initial password after account creation.

## Request flow

1. When a form page opens, React sends `GET /api/send-form.php?formType=...`.
2. PHP starts or resumes a session and returns:
   - A cryptographically random CSRF token.
   - A random honeypot field name.
3. PHP records the initialization time and a hash of the browser User-Agent in the session.
4. React keeps the CSRF token and honeypot name in memory only.
5. On submission, React sends JSON to `POST /api/send-form.php`.
6. PHP runs every validation and anti-spam check before calling `mail()`.
7. After a successful submission, PHP invalidates the CSRF token, timer, User-Agent binding, and honeypot name.
8. React requests fresh security values if the visitor needs to submit again.

## Security controls

### CSRF protection

Each form type receives a separate 256-bit random token stored in the PHP session. PHP compares tokens with `hash_equals()`. Tokens cannot be reused after a successful submission.

### Minimum completion time

At least three seconds must pass between form initialization and submission. Form sessions older than two hours are also rejected. This blocks instant submissions but is not intended to replace CAPTCHA protection.

### Dynamic honeypot

The hidden field name is generated randomly for each form session. PHP requires that exact field to exist and remain empty. A filled honeypot produces a fake success response without sending email.

### Rate limiting

An IP address can generate a maximum of five valid email attempts per rolling hour across all three forms combined.

- PHP uses `REMOTE_ADDR` and does not trust visitor-supplied forwarding headers.
- The IP is stored only as a SHA-256 hash.
- Only timestamps are stored; form data and passwords are never placed in rate-limit files.
- Files are stored under PHP's private temporary directory, outside `public_html`.
- `flock()` prevents concurrent requests from bypassing the limit.
- Timestamps older than one hour are discarded when the next request for that IP is processed.

A request that passes validation and reserves a sending attempt counts toward the limit even if the local mail service later reports an error.

### User-Agent validation

PHP requires a nonempty User-Agent no longer than 512 characters, rejects control characters and obvious command-line automation clients, and requires the User-Agent to remain unchanged between initialization and submission. User-Agent values can be forged, so this is an additional signal rather than a primary security boundary.

### Field and payload validation

- Entire JSON request: maximum 20 KB.
- Name: maximum 100 characters.
- Username: maximum 50 characters.
- Email: maximum 254 characters and valid email format.
- Phone: maximum 30 characters.
- Subject: maximum 150 characters.
- Message: maximum 2,000 characters.
- Password: minimum 8 and maximum 128 characters in the UI; PHP enforces the maximum.
- Active players: integer from 1 through 1,000,000.
- Website option: must match one of the three server-approved values.
- Contact message: maximum two URLs.

The server strips HTML tags and control characters before building the plain-text email. Invalid or excessive values are rejected rather than silently truncated.

## Hosting requirements

The hosting environment needs:

- Apache/cPanel capable of executing PHP 7.4 or newer.
- PHP sessions enabled and writable.
- A writable PHP temporary directory for rate-limit files.
- PHP `mail()` configured to send as `no-reply@payperheadagents.com`.
- Apache `mod_rewrite` for React Router routes.
- HTTPS enabled for the production domain.
- Session cookies permitted for the production domain. The endpoint marks them `HttpOnly`, `SameSite=Lax`, and `Secure` over HTTPS.
- ModSecurity enabled for the domain when available.

No SMTP password is stored in React, JavaScript, `dist`, or the PHP source. If cPanel's local mail transport is already configured, no SMTP credentials are required by this implementation.

If `mail()` is disabled or outbound mail is not configured, IT must configure the server's local mail transport or replace `mail()` with an authenticated server-side mailer such as PHPMailer. SMTP credentials must remain server-side and must never be added to Vite environment variables.

## Build and FTP deployment

From the project directory:

```bash
npm install
npm run lint
npm run build
```

Before replacing the production site, download a backup of the existing `public_html` contents.

Upload the **contents inside `dist`** to `public_html` via FTP. Do not upload `dist` as an extra nested directory. Ensure the FTP client is configured to show and upload hidden files so `.htaccess` is included.

Expected server paths:

```text
public_html/index.html
public_html/.htaccess
public_html/api/send-form.php
public_html/assets/...
```

## Production test checklist

Test from the real HTTPS domain, because the Vite development server does not execute PHP.

1. Open each form page and wait at least three seconds.
2. Submit Contact and verify the email subject and all fields.
3. Submit Request Demo and verify the email.
4. Submit Get Started and verify the requested password reaches Customer Service.
5. Use Reply in the mailbox and confirm it addresses the visitor.
6. Check inbox, junk, and spam folders.
7. Confirm a Contact message containing three URLs is rejected.
8. Confirm normal React routes still work after refreshing the browser.
9. For a controlled rate-limit test, make five valid submissions from one IP and confirm the sixth returns the limit message. This test consumes the IP allowance for one hour.

The form reports that PHP accepted the message for sending. A `true` result from `mail()` does not guarantee final inbox delivery; server mail logs are the authoritative source for delivery troubleshooting.

## HTTP responses and troubleshooting

| Status | Meaning | Recommended action |
|---|---|---|
| 200 | Accepted, or honeypot fake success | Verify inbox and mail logs for real submissions. |
| 400 | Invalid JSON or unknown form | Confirm frontend and PHP are from the same build. |
| 403 | CSRF, session, honeypot, or User-Agent verification failed | Refresh the page; confirm PHP session cookies work. |
| 405 | Unsupported HTTP method | Endpoint accepts only GET and POST. |
| 413 | Request exceeds 20 KB | Reduce the submitted content. |
| 422 | Invalid fields, excessive length, invalid option, or more than two URLs | Correct the submitted values. |
| 429 | Submitted too quickly or rate limit exceeded | Wait as indicated; check for automated traffic. |
| 500 | PHP `mail()` returned failure | IT should inspect PHP and mail server logs. |
| 503 | PHP temporary rate-limit storage is unavailable | Confirm the PHP temporary directory exists and is writable. |

If the endpoint URL returns the React application instead of JSON, confirm that `public_html/api/send-form.php` exists and that `.htaccess` serves existing files before applying the React Router fallback.

## Recommended future protection

For stronger protection against distributed attacks, add Cloudflare Turnstile with mandatory server-side token validation. Rate limiting by IP, CSRF, honeypots, timing, and User-Agent checks help against basic automation but cannot stop a botnet using many IP addresses and realistic browser headers.
