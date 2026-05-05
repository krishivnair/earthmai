import React from "react";

const Footer = () => {
  return (
    <footer style={{ backgroundColor: "#0D47A1", color: "#ffffff" }}>
      <div className="container py-5">

        {/* Top Section */}
        <div className="row">

          {/* Brand */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Earthmai Foundation</h5>
            <p className="mt-3" style={{ color: "#dce6f5" }}>
              c/506, Patidar Complex, Kannamwara Nagar No. 2, MHADA Layout, Near Vikas High School, Vikhroli-East, Mumbai-400083
            </p>
          </div>

          {/* Contact */}
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold mb-3">Contact Us</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                earthmaifoundation@gmail.com
              </li>
              <li>
                +91-9769707324
              </li>
              <li>
                +91-9029278700
              </li>
              <li>
                +918097760661
              </li>
            </ul>
          </div>
          {/* Quick Links */}
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold mb-3">Follow Us</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="https://www.instagram.com/earthmaifoundation?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" className="text-decoration-none text-light">
                  Instgram
                </a>
              </li>
              <li className="mb-2">
                <a href="https://x.com/EarthmaiF13530?s=20" className="text-decoration-none text-light">
                  Twitter
                </a>
              </li>
              <li className="mb-2">
                <a href="https://youtube.com/@earthmaifoundation4250?si=wmsCse2m_dl70Jtp" className="text-decoration-none text-light">
                  Youtube
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/earthmai-foundation-919036391/" className="text-decoration-none text-light">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold mb-3">Links</h6>
            <div className="d-flex gap-3">
              <a href="#" className="text-light fs-5">📸</a>
              <a href="#" className="text-light fs-5">🌐</a>
              <a href="#" className="text-light fs-5">📘</a>
              
            </div>
          </div>

        </div>

        {/* Divider */}
        <hr style={{ borderColor: "#1e5bbf" }} />

        {/* Bottom */}
        <div className="text-center mt-3" style={{ color: "#cbd6eb" }}>
          © 2024 Earthmai Foundation. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
