import React from 'react';
const Header = () => (
  <header
    id="header"
    className="sidebar-glass sidebar-fixed d-flex flex-column align-items-center p-0"
  >
    <button className="sidebar-toggle d-xl-none" aria-label="Toggle menu">
      <i className="bi bi-list"></i>
    </button>
    <div className="sidebar-profile-img mt-4 mb-2">
      <img
        src="/assets/img/my-profile-img.jpg"
        alt="Profile"
        className="sidebar-avatar"
      />
    </div>
    <a href="#hero" className="sidebar-logo mb-3">
      <h1 className="sidebar-sitename">Bereket Habtamu</h1>
    </a>
    <div className="sidebar-social mb-4">
      <a
        href="https://web.facebook.com/bereket.hantamu/"
        className="sidebar-social-btn facebook"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="bi bi-facebook"></i>
      </a>
      <a
        href="https://t.me/bekitech_developer"
        className="sidebar-social-btn telegram"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="bi bi-telegram"></i>
      </a>
      <a
        href="https://www.tiktok.com/@beki256600?_r=1&_d=ea32gahbb21d69&sec_uid=MS4wLjABAAAAQjfCyIFJTjfucitqLcd4s51opEXs9UZlv2CUjdS7Gr0wjnXd6a9Y6UGoZFhFkDBe&share_author_id=7158529764365583365&sharer_language=en&source=h5_m&u_code=e4f1fkcf93g6j8&timestamp=1729925505&user_id=7158529764365583365&sec_user_id=MS4wLjABAAAAQjfCyIFJTjfucitqLcd4s51opEXs9UZlv2CUjdS7Gr0wjnXd6a9Y6UGoZFhFkDBe&utm_source=more&utm_campaign=client_share&utm_medium=android&share_iid=7429701866281453317&share_link_id=a81f0916-5e3c-40aa-808b-981bc969ceda&share_app_id=1233&ugbiz_name=ACCOUNT&ug_btm=b8727%2Cb0229&social_share_type=5&enable_checksum=1"
        className="sidebar-social-btn tiktok"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="bi bi-tiktok"></i>
      </a>
      <a
        href="https://wa.me/qr/KLYBWRJCBIZFN1"
        className="sidebar-social-btn whatsapp"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="bi bi-whatsapp"></i>
      </a>
      <a
        href="https://www.linkedin.com/in/bereket-habtamu-bekitech"
        className="sidebar-social-btn linkedin"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="bi bi-linkedin"></i>
      </a>
    </div>
    <nav id="navmenu" className="sidebar-navmenu flex-grow-1">
      <ul>
        <li>
          <a href="#hero" className="sidebar-link active">
            <i className="bi bi-house navicon"></i>
            <span>Home</span>
          </a>
        </li>
        <li>
          <a href="#about" className="sidebar-link">
            <i className="bi bi-person navicon"></i>
            <span>About</span>
          </a>
        </li>
        <li>
          <a href="#resume" className="sidebar-link">
            <i className="bi bi-file-earmark-text navicon"></i>
            <span>Resume</span>
          </a>
        </li>
        <li>
          <a href="#portfolio" className="sidebar-link">
            <i className="bi bi-images navicon"></i>
            <span>Portfolio</span>
          </a>
        </li>
        <li>
          <a href="#services" className="sidebar-link">
            <i className="bi bi-hdd-stack navicon"></i>
            <span>Services</span>
          </a>
        </li>
        <li>
          <a href="#contact" className="sidebar-link">
            <i className="bi bi-envelope navicon"></i>
            <span>Contact</span>
          </a>
        </li>
      </ul>
    </nav>
  </header>
);

export default Header; 