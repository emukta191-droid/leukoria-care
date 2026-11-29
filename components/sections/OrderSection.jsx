"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import AnimatedNumber from "../ui/AnimatedNumber";
import { CheckIcon, MinusIcon, PlusIcon, UserIcon, PinIcon, PhoneIcon, WhatsAppIcon, TruckIcon, ShieldIcon } from "../ui/Icons";
import { PACKAGES, DELIVERY, SITE, taka, toBn, waLink, telLink } from "@/lib/site";
import { EASE } from "../ui/motion";

const toEnDigits = (s) => s.replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d));

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = "আপনার নাম লিখুন";
  if (f.address.trim().length < 10) e.address = "বাসা/গ্রাম, থানা ও জেলাসহ সম্পূর্ণ ঠিকানা লিখুন";
  const phone = toEnDigits(f.phone).replace(/[\s-]/g, "").replace(/^\+?88/, "");
  if (!/^01[3-9]\d{8}$/.test(phone)) e.phone = "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন 017XXXXXXXX)";
  return { e, phone };
}

export default function OrderSection() {
  const [pkgId, setPkgId] = useState(PACKAGES[0].id);
  const [qty, setQty] = useState(1);
  const [zone, setZone] = useState(DELIVERY[0].id);
  const [form, setForm] = useState({ name: "", address: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);

  const pkg = PACKAGES.find((p) => p.id === pkgId);
  const delivery = DELIVERY.find((d) => d.id === zone);
  const deliveryCharge = pkg.freeDelivery ? 0 : delivery.charge;
  const totals = useMemo(() => {
    const subtotal = pkg.price * qty;
    const saved = (pkg.regular - pkg.price) * qty;
    return { subtotal, saved, total: subtotal + deliveryCharge };
  }, [pkg, qty, deliveryCharge]);

  const update = (k) => (ev) => {
    setForm((f) => ({ ...f, [k]: ev.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const { e, phone } = validate(form);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = document.getElementById(`f-${Object.keys(e)[0]}`);
      first?.focus({ preventScroll: false });
      return;
    }

    const orderId = `LC-${Date.now().toString().slice(-6)}`;
    const msg = [
      `🛒 নতুন অর্ডার — ${orderId}`,
      `প্যাকেজ: ${pkg.title} (${pkg.subtitle}) × ${toBn(qty)}`,
      `নাম: ${form.name.trim()}`,
      `মোবাইল: ${phone}`,
      `ঠিকানা: ${form.address.trim()}`,
      `ডেলিভারি: ${pkg.freeDelivery ? "সম্পূর্ণ ফ্রি (৳০)" : `${delivery.label} (${taka(deliveryCharge)})`}`,
      `মোট: ${taka(totals.total)} — ক্যাশ অন ডেলিভারি`,
    ].join("\n");
    const link = waLink(msg);

    // ইউজার-অ্যাকশনের ভেতরেই খোলা হচ্ছে, তাই পপআপ ব্লক হবে না
    window.open(link, "_blank", "noopener,noreferrer");

    if (SITE.orderWebhook) {
      fetch(SITE.orderWebhook, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ orderId, package: pkg.id, qty, ...form, phone, zone, total: totals.total, at: new Date().toISOString() }),
      }).catch(() => {});
    }
    setDone({ orderId, link });
  };

  return (
    <section id="order" className="relative overflow-hidden bg-leaf-50/70 py-20 md:py-28">
      <div aria-hidden className="absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-berry-100/50 blur-[120px]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="অর্ডার করুন"
          title="তাই আর দেরি না করে আজই অর্ডার করুন!"
          intro={
            <>
              অর্ডার কনফার্ম করতে নিচের ফর্মটি পূরণ করুন অথবা সরাসরি কল/WhatsApp করুন:{" "}
              <a href={telLink} className="font-bold text-berry-600 underline decoration-berry-300 underline-offset-4">
                {SITE.phone}
              </a>
            </>
          }
        />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1, ease: EASE }}
          className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-[36px] bg-white shadow-[0_50px_100px_-50px_rgba(10,51,32,0.55)] ring-1 ring-leaf-100"
        >
          <form onSubmit={onSubmit} noValidate className="grid lg:grid-cols-[1.25fr_1fr]">
            {/* ------- বাম: প্যাকেজ + তথ্য ------- */}
            <div className="p-6 md:p-10">
              <StepTitle n="১" title="প্যাকেজ বেছে নিন" />
              <div role="radiogroup" className="mt-4 space-y-3">
                {PACKAGES.map((p) => {
                  const active = p.id === pkgId;
                  return (
                    <label
                      key={p.id}
                      className={`relative flex cursor-pointer items-center gap-4 rounded-2xl p-3.5 pr-4 ring-1 transition-all duration-300 ${
                        active ? "bg-berry-50/60 ring-2 ring-berry-500" : "bg-cream/60 ring-leaf-100 hover:ring-leaf-300"
                      }`}
                    >
                      <input type="radio" name="package" value={p.id} checked={active} onChange={() => setPkgId(p.id)} className="sr-only" />
                      <span className="relative flex size-16 shrink-0 items-end justify-center overflow-hidden rounded-xl bg-white ring-1 ring-leaf-100">
                        {p.image === "combo" ? (
                          <>
                            <Image src="/images/tablet.webp" alt="" width={376} height={679} className="absolute bottom-1 left-1.5 z-10 h-[52%] w-auto" />
                            <Image src="/images/syrup.webp" alt="" width={367} height={1000} className="absolute bottom-1 right-2.5 h-[88%] w-auto" />
                          </>
                        ) : (
                          <Image src={p.image} alt="" width={380} height={1000} className="mb-1 h-[82%] w-auto" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="font-display font-bold text-leaf-900">{p.title}</span>
                          {p.badge && <span className="rounded-full bg-berry-600 px-2 py-0.5 text-[0.7rem] font-bold text-white">{p.badge}</span>}
                        </span>
                        <span className="mt-0.5 block text-sm text-muted">{p.subtitle}</span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-lg font-extrabold text-berry-700">{taka(p.price)}</span>
                        <span className="block text-xs text-muted line-through">{taka(p.regular)}</span>
                      </span>
                      <span
                        className={`absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-berry-600 text-white transition-all duration-300 ${
                          active ? "scale-100 opacity-100" : "scale-0 opacity-0"
                        }`}
                      >
                        <CheckIcon className="size-3.5" strokeWidth={3} />
                      </span>
                    </label>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-cream/60 px-4 py-3 ring-1 ring-leaf-100">
                <span className="font-semibold text-leaf-900">পরিমাণ</span>
                <div className="flex items-center gap-1 rounded-full bg-white p-1 ring-1 ring-leaf-100">
                  <QtyBtn label="কমান" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1}>
                    <MinusIcon className="size-4" />
                  </QtyBtn>
                  <span className="relative w-10 overflow-hidden text-center font-display text-lg font-bold text-leaf-900">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={qty}
                        initial={{ y: 18, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -18, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="inline-block"
                      >
                        {toBn(qty)}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <QtyBtn label="বাড়ান" onClick={() => setQty((q) => Math.min(10, q + 1))}>
                    <PlusIcon className="size-4" />
                  </QtyBtn>
                </div>
              </div>

              <div className="mt-10">
                <StepTitle n="২" title="আপনার তথ্য দিন" />
                <div className="mt-4 space-y-4">
                  <Field id="name" label="আপনার নাম" icon={UserIcon} error={errors.name}>
                    <input id="f-name" value={form.name} onChange={update("name")} autoComplete="name" placeholder="আপনার সম্পূর্ণ নাম লিখুন" className={inputCls(errors.name)} />
                  </Field>
                  <Field id="address" label="সম্পূর্ণ ঠিকানা (বাসা/গ্রাম, থানা, জেলা)" icon={PinIcon} error={errors.address}>
                    <textarea id="f-address" value={form.address} onChange={update("address")} rows={2} autoComplete="street-address" placeholder="বাসা নং, গ্রাম/রোড, থানা, জেলা লিখুন" className={`${inputCls(errors.address)} resize-none`} />
                  </Field>
                  <Field id="phone" label="মোবাইল নম্বর" icon={PhoneIcon} error={errors.phone}>
                    <input id="f-phone" value={form.phone} onChange={update("phone")} type="tel" inputMode="numeric" autoComplete="tel" maxLength={14} placeholder="আপনার ১১ ডিজিটের মোবাইল নম্বর দিন" className={inputCls(errors.phone)} />
                  </Field>
                </div>
              </div>

              <div className="mt-6 mb-4">
                <span className="text-sm font-semibold text-leaf-900">ডেলিভারি এলাকা</span>
                <div className="relative mt-2 grid grid-cols-2 gap-1 rounded-2xl bg-cream p-1 ring-1 ring-leaf-100">
                  {DELIVERY.map((d) => {
                    const active = zone === d.id;
                    const feeText = pkg.freeDelivery ? "ফ্রি" : taka(d.charge);
                    return (
                      <button
                        type="button"
                        key={d.id}
                        onClick={() => setZone(d.id)}
                        aria-pressed={active}
                        className="relative z-10 cursor-pointer touch-manipulation select-none rounded-xl px-3 py-3.5 text-sm font-semibold active:scale-[0.98]"
                      >
                        {active && (
                          <motion.span
                            layoutId="zone"
                            className="pointer-events-none absolute inset-0 rounded-xl bg-white shadow ring-1 ring-leaf-100"
                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          />
                        )}
                        <span className={`pointer-events-none relative ${active ? "text-leaf-900" : "text-muted"}`}>
                          {d.label} <span className={active ? "text-berry-600" : ""}>• {feeText}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ------- ডান: সামারি ------- */}
            <div className="relative bg-leaf-900 p-6 text-white md:p-10">
              <div aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-berry-500/30 blur-3xl" />
              <div className="relative lg:sticky lg:top-28">
                <StepTitle n="৩" title="অর্ডার সামারি" dark />
                <dl className="mt-6 space-y-3 text-leaf-50/85">
                  <Row k={`${pkg.title} × ${toBn(qty)}`} v={<AnimatedNumber value={totals.subtotal} />} />
                  <Row
  k="ডেলিভারি চার্জ"
  v={pkg.freeDelivery ? <span className="text-leaf-300">সম্পূর্ণ ফ্রি (৳০)</span> : <AnimatedNumber value={deliveryCharge} />}
/>
                  <Row k="আপনি সাশ্রয় করছেন" v={<AnimatedNumber value={totals.saved} className="text-leaf-300" />} />
                </dl>
                <div className="my-6 h-px bg-white/15" />
                <div className="flex items-end justify-between">
                  <span className="font-semibold">সর্বমোট</span>
                  <AnimatedNumber value={totals.total} className="font-display text-4xl font-extrabold" />
                </div>
                <p className="mt-2 flex items-center gap-2 text-sm text-leaf-100/70">
                  <ShieldIcon className="size-4" /> পেমেন্ট: ক্যাশ অন ডেলিভারি — পণ্য হাতে পেয়ে টাকা দিন
                </p>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative mt-8 w-full overflow-hidden rounded-2xl bg-berry-500 px-6 py-4 font-display text-lg font-bold text-white shadow-[0_20px_40px_-15px_rgba(214,51,122,0.8)] transition-colors hover:bg-berry-600"
                >
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine" />
                  <span className="relative">অর্ডার কনফার্ম করুন</span>
                </motion.button>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-white/10 px-6 py-3.5 font-semibold ring-1 ring-white/15 transition-colors hover:bg-[#25D366]"
                >
                  <WhatsAppIcon className="size-5" /> সরাসরি WhatsApp অর্ডার: {SITE.phone}
                </a>

                <ul className="mt-8 space-y-2.5 text-sm text-leaf-100/75">
                  <li className="flex items-center gap-2"><TruckIcon className="size-4 text-leaf-300" /> সারাদেশে ২–৩ দিনে হোম ডেলিভারি</li>
                  <li className="flex items-center gap-2"><ShieldIcon className="size-4 text-leaf-300" /> প্যাকেটে প্রোডাক্টের নাম লেখা থাকবে না</li>
                </ul>
              </div>
            </div>
          </form>

          {/* সফল অর্ডার স্ক্রিন */}
          <AnimatePresence>
            {done && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 grid place-items-center bg-white/95 p-6 backdrop-blur"
              >
                <motion.div
                  initial={{ scale: 0.9, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="max-w-md text-center"
                >
                  <svg viewBox="0 0 80 80" className="mx-auto size-24">
                    <motion.circle cx="40" cy="40" r="36" fill="none" stroke="#2f9e5b" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: EASE }} />
                    <motion.path d="M25 41 L36 52 L56 30" fill="none" stroke="#2f9e5b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, ease: EASE, delay: 0.55 }} />
                  </svg>
                  <h3 className="mt-5 font-display text-2xl font-bold text-leaf-900">ধন্যবাদ! আপনার অর্ডার প্রস্তুত</h3>
                  <p className="mt-2 text-muted">
                    অর্ডার আইডি: <strong className="text-leaf-900">{done.orderId}</strong>
                    <br />
                    WhatsApp-এ মেসেজটি পাঠিয়ে দিলেই অর্ডার কনফার্ম হবে। আমাদের প্রতিনিধি শীঘ্রই আপনাকে কল করবেন।
                  </p>
                  <a href={done.link} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white">
                    <WhatsAppIcon className="size-5" /> WhatsApp-এ মেসেজ পাঠান
                  </a>
                  <button type="button" onClick={() => setDone(null)} className="mt-4 block w-full text-sm font-semibold text-muted underline underline-offset-4">
                    ফর্মে ফিরে যান
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

const inputCls = (err) =>
  `w-full rounded-2xl bg-cream/60 py-3.5 pl-12 pr-4 text-ink ring-1 outline-none transition-all placeholder:text-muted/60 focus:bg-white focus:ring-2 ${
    err ? "ring-berry-500 focus:ring-berry-500" : "ring-leaf-100 focus:ring-leaf-500"
  }`;

function Field({ id, label, icon: Icon, error, children }) {
  return (
    <div>
      <label htmlFor={`f-${id}`} className="text-sm font-semibold text-leaf-900">
        {label} <span className="text-berry-600">*</span>
      </label>
      <motion.div animate={error ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }} transition={{ duration: 0.4 }} className="relative mt-1.5">
        <Icon className={`pointer-events-none absolute left-4 top-[15px] size-5 ${error ? "text-berry-500" : "text-leaf-600/60"}`} />
        {children}
      </motion.div>
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-1.5 text-sm font-medium text-berry-600">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function StepTitle({ n, title, dark = false }) {
  return (
    <h3 className={`flex items-center gap-3 font-display text-lg font-bold md:text-xl ${dark ? "text-white" : "text-leaf-900"}`}>
      <span className={`grid size-8 place-items-center rounded-full text-sm ${dark ? "bg-white/10 ring-1 ring-white/20" : "bg-leaf-800 text-white"}`}>{n}</span>
      {title}
    </h3>
  );
}

function Row({ k, v }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt>{k}</dt>
      <dd className="font-semibold text-white">{v}</dd>
    </div>
  );
}

function QtyBtn({ children, label, ...rest }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid size-9 place-items-center rounded-full bg-leaf-50 text-leaf-800 transition-colors hover:bg-leaf-800 hover:text-white disabled:opacity-40 disabled:hover:bg-leaf-50 disabled:hover:text-leaf-800"
      {...rest}
    >
      {children}
    </button>
  );
}
