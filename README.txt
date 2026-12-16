THE CROWN TASTE WEBSITE — MENU EDITOR VERSION

FILES
- index.html: Customer-facing website
- style.css: Website design and responsive layout
- script.js: Cart, search, theme and WhatsApp ordering
- menu-data.js: All food names, prices, categories, descriptions and photo URLs
- admin.html: Visual menu editor

EDIT FOOD DETAILS AND PHOTOS
1. Open the website folder in VS Code.
2. Open index.html in your browser to view the customer website.
3. Open admin.html in your browser to manage the menu.
4. Change a food name, price, category, description or photo URL.
5. To upload a photo from your computer, use "Upload a different photo".
   Images must be under 1.2 MB each.
6. Click "Download updated menu".
7. Replace the old menu-data.js in your website folder with the downloaded menu-data.js.
8. Preview index.html, then upload the whole folder to Netlify again.

ADD A NEW FOOD
In admin.html, click "+ Add food", edit its details and upload a photo if needed.

WHATSAPP ORDERING
Open script.js and replace:
  whatsappNumber: "947XXXXXXXX"
with the restaurant WhatsApp number, Sri Lankan international format, no + or spaces.
Example format: 94771234567

PUBLISH FREE
1. Open https://app.netlify.com/drop
2. Sign in.
3. Drag the whole extracted website folder onto Netlify Drop.
4. Use the public link Netlify provides.
To publish future changes, drag the updated folder again.

IMPORTANT
- The visual menu editor creates a new menu-data.js file. It does not directly change the public website by itself. Replace menu-data.js and republish to make edits visible to all visitors.
- This is a static website with WhatsApp order submission. No online card payment, live delivery tracking or cloud admin database is included.
- Check all menu prices, photos, contact information and delivery details before publishing.
