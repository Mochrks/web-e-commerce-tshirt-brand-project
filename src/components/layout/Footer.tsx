import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { footer } from "../../assets";
import { footerLinks, socialMedia } from "../../data";
import { useAppDispatch } from "../../store/hooks";
import { showToast } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { footerVariants, viewportConfig } from "../../utils/motion";

const Footer = () => {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setEmailError("");
    setEmail("");
    dispatch(
      showToast({
        message: "Welcome to the Poetic circle! Check your inbox for drops.",
        type: "success",
      })
    );
  };

  const handleInfoLink = (name: string) => {
    const info =
      name === "Shipping & Returns"
        ? "Free express shipping on orders over $50. Easy 30-day returns."
        : "Machine wash cold inside-out. Tumble dry low to preserve artwork.";
    dispatch(showToast({ message: info, type: "info" }));
  };

  return (
    <motion.footer
      variants={footerVariants}
      initial="hidden"
      whileInView="show"
      viewport={viewportConfig}
      className="relative w-full overflow-hidden pt-20 pb-10 border-t border-white/[0.06]"
    >
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-[0] w-[420px] h-[420px] -right-[120px] bottom-24 rounded-full blue__gradient opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-[0] w-[320px] h-[320px] -left-[120px] bottom-10 rounded-full ungu__gradient opacity-30"
      />

      <div className={`${styles.paddingX} ${styles.flexCenter} relative z-[1]`}>
        <div className={styles.boxWidth}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
            {/* Brand Column */}
            <div className="md:col-span-4 flex flex-col items-start">
              <a
                href="#home"
                aria-label="Back to top"
                className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-lg"
              >
                <img
                  src={footer}
                  alt="Mochrks Poetic logo"
                  loading="lazy"
                  decoding="async"
                  className="w-[180px] h-[64px] object-contain transition-transform duration-300 hover:scale-105"
                />
              </a>
              <p className="font-poppins font-normal text-dimWhite mt-5 max-w-[310px] text-[15px] leading-[26px]">
                Elevating your style with poetic essence. Premium quality t-shirts designed for the
                modern soul.
              </p>
            </div>

            {/* Navigation Columns */}
            <div className="md:col-span-4 grid grid-cols-2 gap-8">
              {footerLinks.map((column) => (
                <div key={column.title} className="flex flex-col">
                  <h4 className="font-poppins font-semibold text-[17px] leading-[26px] text-white relative w-fit mb-6">
                    {column.title}
                    <span className="absolute -bottom-2 left-0 w-1/2 h-[2px] bg-secondary rounded-full" />
                  </h4>
                  <ul className="list-none space-y-3.5">
                    {column.links.map((item) => (
                      <li key={item.name}>
                        {item.isAnchor ? (
                          <a
                            href={item.href}
                            className="inline-block font-poppins font-normal text-[15px] text-dimWhite hover:text-secondary transition-all duration-200 hover:translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
                          >
                            {item.name}
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleInfoLink(item.name)}
                            className="text-left font-poppins font-normal text-[15px] text-dimWhite hover:text-secondary transition-all duration-200 hover:translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
                          >
                            {item.name}
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Newsletter Column */}
            <div className="md:col-span-4 flex flex-col">
              <h4 className="font-poppins font-semibold text-[17px] leading-[26px] text-white relative w-fit mb-6">
                Stay Inspired
                <span className="absolute -bottom-2 left-0 w-1/2 h-[2px] bg-secondary rounded-full" />
              </h4>
              <p className="font-poppins font-normal text-[14px] text-dimWhite mb-5 leading-relaxed">
                Join the POETIC circle for exclusive drops, archive releases, and poetic stories.
              </p>
              <form onSubmit={handleSubscribe} noValidate className="w-full">
                <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2 p-1.5 bg-gray-gradient rounded-[12px] w-full border border-white/10 focus-within:border-secondary transition-colors">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError("");
                    }}
                    placeholder="Your email address"
                    className="bg-transparent border-none outline-none text-white font-poppins text-[14px] px-3 py-2 flex-1 min-w-0 placeholder:text-gray-500"
                  />
                  <button
                    type="submit"
                    className="bg-blue-gradient text-primary font-poppins font-bold py-2.5 px-5 rounded-[10px] text-[12px] uppercase tracking-wider shrink-0 transition-all hover:brightness-105 hover:shadow-lg hover:shadow-cyan-500/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Join
                  </button>
                </div>
                {emailError && <p className="text-rose-400 text-[12px] mt-2">{emailError}</p>}
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="w-full flex justify-between items-center md:flex-row flex-col gap-5 pt-8 border-t border-[#3F3E45]">
            <p className="font-poppins font-normal text-center text-[14px] sm:text-[15px] text-dimWhite">
              Copyright Ⓒ 2026 Mochrks. All Rights Reserved.
            </p>

            <div className="flex flex-row items-center gap-3.5">
              {socialMedia.map((social) => (
                <a
                  key={social.id}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Mochrks on ${social.name}`}
                  className="w-[42px] h-[42px] flex items-center justify-center rounded-xl bg-gray-gradient border border-gray-800 transition-all duration-300 hover:bg-blue-gradient hover:border-transparent hover:scale-110 hover:-translate-y-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  <img
                    src={social.icon}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="w-[20px] h-[20px] object-contain transition-all group-hover:brightness-0"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
