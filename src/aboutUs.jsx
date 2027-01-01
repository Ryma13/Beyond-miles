import "./aboutUs.css";
import { FaInstagram, FaFacebook, FaPinterest } from "react-icons/fa";
export default function AboutUs() {
  return (
    <div className="about">
      <div>
        <img src="/logo.png" alt="Logo" />
        <h3>Beyond Miles</h3>
        <p>
          Beyond Miles is a Moroccan travel agency born from a love for our
          country. We design adventure, cultural and city trips that take you
          from the Atlas Mountains to the northern coast, and into the heart of
          historic medinas.
        </p>
      </div>

      <div>
        <h3>Popular tours</h3>
        <p>Marrakech to Merzouga, 3 days</p>
        <p>Marrakech to Fes, 3 days</p>
        <p>Ouzoud waterfalls day trip</p>
        <p>Imlil and Atlas day trip</p>
        <p>Sahara desert tours</p>
        <p>Imperial cities tours</p>
        <p>Atlantic coast tours</p>
      </div>

      <div>
        <h3>Contact support</h3>
        <p>Phone / WhatsApp: 06 61 18 27 16</p>
        <p>Email: beyondMiles@gmail.com</p>
        <p>Every day, 8:30 – 19:30</p>
        <h3>Follow us</h3>
        <a href="https://instagram.com">
          <FaInstagram size={26} />
        </a>
        <a href="https://facebook.com">
          <FaFacebook size={26} />
        </a>
        <a href="https://pinterest.com">
          <FaPinterest size={26} />
        </a>
      </div>
    </div>
  );
}
