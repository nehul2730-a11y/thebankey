import { Link } from "react-router-dom";
import Logo from "../../assets/images/logo.png";

const Footer = () => {
    return (
        <footer className="footer footer-secondary">
            <div className="container">
                <div className="row section">
                    <div className="col-12">
                        <div className="footer-secondary__content">
                            <div className="footer__logo">
                                <Link to="/">
                                    <img
                                        src={Logo}
                                        alt="logo"
                                    />
                                </Link>
                            </div>
                            <div className="quick-link order-1 order-lg-0">
                                <ul className="quick-link__list">
                                    <li><a href="#">Help & Support</a></li>
                                    <li><a href="#">Privacy policy</a></li>
                                    <li><a href="#">Terms & Conditions</a></li>
                                    <li><Link to="/contact">Contact us</Link></li>
                                    <li>
                                        <a
                                            href="https://g.page/r/CbKgcxUhWz9WEAI/review"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Feedback
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className="social">
                                <a target="_blank" href="https://www.linkedin.com/in/rahul-arora-aa052a74" className="btn_theme social_box"><i className="bi bi-linkedin"></i><span></span></a>
                                <a target="_blank" href="https://www.instagram.com/thebankey_finwin" className="btn_theme social_box"><i className="bi bi-instagram"></i><span></span></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <div className="footer__copyright">
                            <p className="copyright text-center">Copyright © <span id="copyYear">2026</span> <Link to="/" className="secondary_color">TheBankey</Link>.</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
export default Footer;