import { Mail, PhoneCall, Send, UsersRound } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const REGISTRATION_SHEET_URL =
  'https://docs.google.com/spreadsheets/d/10RDWOQmqecXrCx1MyFTaB4dS0FaYj4kp4AbzfU89QGk/edit?gid=0#gid=0';
const CONTACT_EMAIL = 'marketing@xuancau.com.vn';
const HOTLINE = '0336786895';

export function RegistrationInfo() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="registration" className="relative overflow-hidden bg-[#eeeeee] py-14 sm:py-16 lg:py-20">
      <div className="container-x">
        <motion.div
          className="registration-box mx-auto max-w-5xl"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="registration-inner rounded-[2rem] border border-orange-100 bg-white/92 px-5 py-9 text-center shadow-[0_22px_70px_rgba(15,23,42,0.08)] backdrop-blur sm:px-8 lg:px-12">
            <h2 className="mx-auto max-w-2xl text-[clamp(1.45rem,3.2vw,2.1rem)] font-black uppercase leading-tight tracking-[-0.02em] text-slate-800">
              Đăng ký tham gia<br className="hidden sm:block" /> Xuân Cầu's Got Talent
            </h2>

            <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-3">
              <a
                className="registration-input-pill group inline-flex min-h-[52px] items-center justify-between rounded-xl bg-slate-50 px-4 text-left text-sm font-semibold text-slate-400 shadow-[0_8px_24px_rgba(15,23,42,0.05)] ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:bg-white hover:text-slate-700"
                href={REGISTRATION_SHEET_URL}
                target="_blank"
                rel="noreferrer"
              >
                <span>Họ & tên</span>
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-orange text-white shadow-orange transition group-hover:scale-105">
                  <Send className="size-4" aria-hidden="true" />
                </span>
              </a>

              <a
                className="registration-input-pill group inline-flex min-h-[52px] items-center justify-between rounded-xl bg-slate-50 px-4 text-left text-sm font-semibold text-slate-400 shadow-[0_8px_24px_rgba(15,23,42,0.05)] ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:bg-white hover:text-slate-700"
                href={`tel:${HOTLINE}`}
              >
                <span>Số điện thoại</span>
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-orange text-white shadow-orange transition group-hover:scale-105">
                  <PhoneCall className="size-4" aria-hidden="true" />
                </span>
              </a>

              <a
                className="registration-input-pill group inline-flex min-h-[52px] items-center justify-between rounded-xl bg-slate-50 px-4 text-left text-sm font-semibold text-slate-400 shadow-[0_8px_24px_rgba(15,23,42,0.05)] ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:bg-white hover:text-slate-700"
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Đăng ký Xuân Cầu's Got Talent")}`}
              >
                <span>Phòng ban - Công ty</span>
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-orange text-white shadow-orange transition group-hover:scale-105">
                  <UsersRound className="size-4" aria-hidden="true" />
                </span>
              </a>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3 text-sm font-black">
              <a className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-white transition hover:-translate-y-0.5 hover:bg-brand-deep" href={REGISTRATION_SHEET_URL} target="_blank" rel="noreferrer">
                <Send className="size-4" aria-hidden="true" />
                Mở link đăng ký
              </a>
              <a className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-5 py-3 text-brand-deep ring-1 ring-orange-100 transition hover:-translate-y-0.5 hover:bg-orange-100" href={`mailto:${CONTACT_EMAIL}`}>
                <Mail className="size-4" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
