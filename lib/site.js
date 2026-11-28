/**
 * ============================================================
 *  সাইটের সব পরিবর্তনযোগ্য তথ্য এক জায়গায়।
 *  দাম, ফোন নম্বর, ডেলিভারি চার্জ — শুধু এই ফাইল এডিট করলেই হবে।
 * ============================================================
 */

export const SITE = {
  name: "Leukoria Care",
  tagline: "Herbal Care for Women",
  phone: "01880442230",
  whatsapp: "8801880442230", // দেশের কোডসহ, + ছাড়া
  address: "ভাটারা, ঢাকা, বাংলাদেশ",
  // অর্ডার Google Sheet / নিজস্ব সার্ভারে পাঠাতে চাইলে এখানে URL দিন (Google Apps Script ইত্যাদি)।
  // খালি থাকলে অর্ডার সরাসরি WhatsApp-এ চলে যাবে।
  orderWebhook: "",
};

/**
 * ⚠️ দাম PDF-এ দেওয়া ছিল না — নিচের সংখ্যাগুলো উদাহরণ মাত্র।
 *    আপনার আসল দাম বসিয়ে নিন।
 */
export const PACKAGES = [
  {
    id: "starter",
    title: "১ মাসের প্রাথমিক কোর্স",
    subtitle: "১টি সিরাপ + ১টি ট্যাবলেট",
    regular: 1350,
    price: 990,
    freeDelivery: false,
    image: "combo",
  },
  {
    id: "complete",
    title: "সম্পূর্ণ স্থায়ী কোর্স",
    subtitle: "২টি সিরাপ + ২টি ট্যাবলেট",
    regular: 2250,
    price: 1850,
    badge: "ফ্রি ডেলিভারি",
    freeDelivery: true,
    image: "combo",
  },
];

export const DELIVERY = [
  { id: "inside", label: "ঢাকার ভিতরে", charge: 60 },
  { id: "outside", label: "ঢাকার বাইরে", charge: 120 },
];

const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/** 1490 -> "১,৪৯০" */
export function toBn(value) {
  return Number(value)
    .toLocaleString("en-IN")
    .replace(/\d/g, (d) => bnDigits[d]);
}

export const taka = (v) => `৳${toBn(v)}`;

export const waLink = (text = "আসসালামু আলাইকুম, আমি Leukoria Care অর্ডার করতে চাই।") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const telLink = `tel:${SITE.phone}`;
