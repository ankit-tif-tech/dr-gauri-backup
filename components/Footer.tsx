"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { getFooterWidget } from "@/utils/api/common";

const Footer = () => {
  const [addresses, setAddresses] = useState([]);
  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    e.preventDefault();
    const el = document.getElementById(sectionId);
    if (!el) return;

    const offset = 80;
    const y = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  useEffect(() => {
    const fetchFooter = async () => {
      const res = await getFooterWidget();

      if (res?.data) {
        setAddresses(res.data);
      }
    };

    fetchFooter();
  }, []);
  return (
    <footer className="footer">
      {/* ================= DESKTOP FOOTER ================= */}
      <div className="footer-desktop">
        {/* ===== IMAGE + OVERLAY CONTENT ONLY ===== */}
        <div className="footer-top-section">
          <div className="footer-arch-container">
            <Image
              src="/Images/footer.png"
              alt="Footer Background"
              width={1440}
              height={600}
              className="footer-arch-image desktop-footer-image"
            />

            <div className="footer-content-overlay">
              <div className="footer-content">
                {/* QUICK LINKS */}
                <div className="footer-quick-links">
                  <h3 className="footer-section-title">Quick Links</h3>
                  <div className="footer-links-grid">
                    <div className="footer-links-column">
                      <a
                        href="#about"
                        onClick={(e) => scrollToSection(e, "about")}
                        className="footer-link"
                      >
                        About
                      </a>
                      <a
                        href="#podcasts"
                        onClick={(e) => scrollToSection(e, "podcasts")}
                        className="footer-link"
                      >
                        Podcasts
                      </a>
                      <a
                        href="#success-stories"
                        onClick={(e) => scrollToSection(e, "success-stories")}
                        className="footer-link"
                      >
                        Success Stories
                      </a>
                      <a
                        href="#news"
                        onClick={(e) => scrollToSection(e, "news")}
                        className="footer-link"
                      >
                        News
                      </a>
                    </div>

                    <div className="footer-links-column">
                      <a
                        href="#tedx"
                        onClick={(e) => scrollToSection(e, "tedx")}
                        className="footer-link"
                      >
                        TedX
                      </a>
                      <a
                        href="#initiatives"
                        onClick={(e) => scrollToSection(e, "initiatives")}
                        className="footer-link"
                      >
                        Initiatives
                      </a>
                      <a
                        href="#gallery"
                        onClick={(e) => scrollToSection(e, "gallery")}
                        className="footer-link"
                      >
                        Gallery
                      </a>
                    </div>
                  </div>
                </div>

                {/* CONTACT */}
                <div className="footer-contact">
                  <h3 className="footer-section-title">Contact</h3>

                  <div className="footer-socials">
                    <a href="https://www.instagram.com/gauriagarwal">
                      <Image
                        src="/Images/insta.svg"
                        alt="Instagram"
                        width={36}
                        height={36}
                      />
                    </a>
                    <a href="https://x.com/drgauriagarwal">
                      <Image
                        src="/Images/x.svg"
                        alt="X"
                        width={36}
                        height={36}
                      />
                    </a>
                    <a href="https://www.linkedin.com/in/drgauriagarwal/">
                      <Image
                        src="/Images/linkedin.png"
                        alt="linkedin"
                        width={36}
                        height={36}
                      />
                    </a>
                    <a href="https://www.facebook.com/Dr.GauriAgarwal">
                      <Image
                        src="/Images/facebook.svg"
                        alt="Facebook"
                        width={36}
                        height={36}
                      />
                    </a>
                  </div>

                  <div className="footer-contact-info">
                    <p>
                      <strong>India:</strong>{" "}
                      <a href="tel:+919240292793">+91 9240292793</a>
                    </p>
                    <p>
                      <strong>International:</strong>{" "}
                      <a href="tel:+919289311767">+91 9289311767</a>
                    </p>
                    <p>
                      <strong>Email: </strong>
                      <a href="mailto:query@seedsofinnocence.com">
                        query@seedsofinnocence.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== ADDRESS (SEPARATE FROM IMAGE) ===== */}
        <div className="footer-address-wrapper bg-[#17406D] text-white">
          <address className="footer-address-list not-italic">
            {addresses.map((item, index) => (
              <p key={index}>
                <strong>{item.city}</strong>
                <br />
                {item.address}
              </p>
            ))}
          </address>

          <p className="footer-copyright">© 2025 All Rights Reserved</p>
        </div>
      </div>

      {/* ================= MOBILE FOOTER ================= */}
      <div className="footer-mobile">
        <div className="mobile-footer-background">
          <Image
            src="/Images/Frame 1410138996 (1).png"
            alt="Footer Mobile Background"
            width={375}
            height={600}
            className="mobile-footer-bg-image"
          />

          <div className="mobile-footer-content">
            <div className="footer-content">
              {/* QUICK LINKS */}
              <div className="footer-quick-links">
                <h3 className="footer-section-title">Quick Links</h3>
                <div className="footer-links-grid">
                  <div className="footer-links-column">
                    <a
                      href="#about"
                      onClick={(e) => scrollToSection(e, "about")}
                      className="footer-link"
                    >
                      About
                    </a>
                    <a
                      href="#podcasts"
                      onClick={(e) => scrollToSection(e, "podcasts")}
                      className="footer-link"
                    >
                      Podcasts
                    </a>
                    <a
                      href="#success-stories"
                      onClick={(e) => scrollToSection(e, "success-stories")}
                      className="footer-link"
                    >
                      Success Stories
                    </a>
                    <a
                      href="#news"
                      onClick={(e) => scrollToSection(e, "news")}
                      className="footer-link"
                    >
                      News
                    </a>
                  </div>

                  <div className="footer-links-column footer-links-column-mobile-right">
                    <a
                      href="#tedx"
                      onClick={(e) => scrollToSection(e, "tedx")}
                      className="footer-link"
                    >
                      TedX
                    </a>
                    <a
                      href="#initiatives"
                      onClick={(e) => scrollToSection(e, "initiatives")}
                      className="footer-link"
                    >
                      Initiatives
                    </a>
                    <a
                      href="#gallery"
                      onClick={(e) => scrollToSection(e, "gallery")}
                      className="footer-link"
                    >
                      Gallery
                    </a>
                  </div>
                </div>
              </div>

              {/* CONTACT */}
              <div className="footer-contact">
                <h3 className="footer-section-title">Contact</h3>

                <div className="footer-socials mobile">
                  <a href="https://www.instagram.com/gauriagarwal">
                    <Image
                      src="/Images/insta.svg"
                      alt="Instagram"
                      width={32}
                      height={32}
                    />
                  </a>
                  <a href="https://x.com/drgauriagarwal">
                    <Image src="/Images/x.svg" alt="X" width={32} height={32} />
                  </a>
                  <a href="https://www.linkedin.com/in/drgauriagarwal/">
                    <Image
                      src="/Images/linkedin.png"
                      alt="linkedin"
                      width={36}
                      height={36}
                    />
                  </a>
                  <a href="https://www.facebook.com/Dr.GauriAgarwal">
                    <Image
                      src="/Images/facebook.svg"
                      alt="Facebook"
                      width={32}
                      height={32}
                    />
                  </a>
                </div>

                <div className="footer-contact-info">
                  <p>
                    <strong>India:</strong>{" "}
                    <a href="tel:+919240292793">+91 9240292793</a>
                  </p>
                  <p>
                    <strong>International:</strong>{" "}
                    <a href="tel:+919289311767">+91 9289311767</a>
                  </p>
                  <p>
                    <a href="mailto:query@seedsofinnocence.com">
                      query@seedsofinnocence.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE ADDRESS (SEPARATE) */}
        <div className="footer-address-wrapper  bg-[#17406D] ">
          <address className="footer-address-list not-italic">
            {addresses.map((item, index) => (
              <p key={index}>
                <strong>{item.city}</strong>
                <br />
                {item.address}
              </p>
            ))}
          </address>

          <p className="footer-copyright">© 2025 All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
