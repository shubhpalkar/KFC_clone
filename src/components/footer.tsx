import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <>
        <div className="flex justify-center bg-black text-amber-50">
            <ul className="m-5 p-2">
                <li className="font-medium">Legal</li>
                <li><Link to="/support">Terms and Conditions</Link></li>
                <li><Link to="/support">Privacy Center</Link></li>
                <li><Link to="/support">Disclaimer</Link></li>
            </ul>
            <ul className="m-5 p-2">
                <li className="font-medium">KFC India</li>
                <li><Link to="/support">KFC Care</Link></li>
                <li><Link to="/support">Careers</Link></li>
                <li><Link to="/support">Our Golden Past</Link></li>
            </ul>
            <ul className="m-5 p-2">
                <li className="font-medium">Support</li>
                <li><Link to="/support">Contact Us</Link></li>
                <li><Link to="/support">KFC Feedback</Link></li>
                <li><Link to="/support">Privacy Center</Link></li>
            </ul>
        </div>

        <div className="bg-black text-amber-50 m-auto text-center ">
            <h2>Copyright © KFC Corporation 2026 All rights reserved</h2>
        </div>

        </>
    )
}



export default Footer;
