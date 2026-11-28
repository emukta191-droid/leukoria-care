# Leukoria Care — ল্যান্ডিং পেজ

Next.js 16 · React 19 · Tailwind CSS v4 · Framer Motion · শুধু JavaScript (TypeScript নেই) · সম্পূর্ণ স্ট্যাটিক

## চালানো

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # স্ট্যাটিক সাইট তৈরি হবে `out/` ফোল্ডারে
```

`out/` ফোল্ডারটি যেকোনো হোস্টিংয়ে (cPanel, Netlify, Vercel, GitHub Pages) সরাসরি আপলোড করা যাবে।

## যা এডিট করবেন

| কী বদলাবেন | ফাইল |
|---|---|
| **দাম** (কম্বো / সিরাপ / ট্যাবলেট), ডেলিভারি চার্জ, ফোন নম্বর | `lib/site.js` |
| অর্ডার Google Sheet-এ পাঠানো (ঐচ্ছিক) | `lib/site.js` → `orderWebhook` |
| প্রোডাক্টের ছবি | `public/images/` (একই নামে রিপ্লেস করুন) |
| সেকশনের লেখা | `components/sections/*.jsx` |

> ⚠️ PDF-এ দাম ছিল না, তাই `lib/site.js`-এ উদাহরণ দাম বসানো আছে — অবশ্যই আসল দাম দিন।

## অর্ডার কীভাবে আসে

স্ট্যাটিক সাইট হওয়ায় কোনো সার্ভার নেই। গ্রাহক ফর্ম পূরণ করে "অর্ডার কনফার্ম করুন" চাপলে
নাম, ঠিকানা, ফোন, প্যাকেজ ও মোট দামসহ একটি মেসেজ তৈরি হয়ে **WhatsApp (01880442230)** খুলে যায়।
চাইলে `orderWebhook`-এ একটি Google Apps Script URL দিলে প্রতিটি অর্ডার Google Sheet-এও জমা হবে।

## ফোল্ডার স্ট্রাকচার

```
app/            layout, page, globals.css (Tailwind থিম ও কীফ্রেম)
components/
  sections/     Hero, AboutLeucorrhoea, Symptoms, DoubleAction, Products,
                Dosage, Faq, TrustBox, OrderSection
  ui/           Buttons (ম্যাগনেটিক), Icons, Reveal, Particles, AnimatedNumber …
  Navbar, Footer, MobileOrderBar
lib/site.js     সব কনফিগ এক জায়গায়
```

## এনিমেশনের মূল ভাবনা

- **হিরো:** কম্বো → সিরাপ → ট্যাবলেট দৃশ্য অটো-প্লে হয়; বোতলগুলো স্প্রিং দিয়ে জায়গা বদলায়,
  পেছনের বড় শব্দ (CARE / SYRUP / TABLET) অক্ষর ধরে বদলায়, আলোর রং বদলায়, মাউসে 3D টিল্ট।
- স্ক্রলে সেকশনগুলো ব্লার থেকে স্পষ্ট হয়ে ওঠে, কার্ডগুলো ধাপে ধাপে আসে।
- "ডাবল অ্যাকশন" সেকশনে স্ক্রলের সাথে টাইমলাইন লাইন ভরে ওঠে, বোতলগুলো ভিন্ন গতিতে চলে (depth)।
- প্রোডাক্ট কার্ডে হোভার করলে বোতল উঠে আসে, পাতা ফুটে ওঠে।
- অর্ডার ফর্মে দাম গড়িয়ে বদলায়, ভুল ঘরে হালকা ঝাঁকুনি, সফল হলে চেকমার্ক আঁকা হয়।
- মোবাইলে নিচে স্টিকি অর্ডার বার (ফর্মে পৌঁছালে নিজে থেকে সরে যায়)।
- ডিভাইসে "Reduce motion" চালু থাকলে এনিমেশন আপনাআপনি কমে যায়।
