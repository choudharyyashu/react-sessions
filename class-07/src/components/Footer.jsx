import "./Footer.css"

function Footer(){
    return(
        <footer class="footer">
  <div class="footer-container">
    
    <div class="footer-section">
      <h2>MyWebsite</h2>
      <p>Your trusted platform for learning and coding.</p>
    </div>

    <div class="footer-section">
      <h3>Quick Links</h3>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </div>

    <div class="footer-section">
      <h3>Contact</h3>
      <p>Email: example@gmail.com</p>
      <p>Phone: +91 9876543210</p>
    </div>

  </div>

  <div class="footer-bottom">
    <p>© 2026 MyWebsite | All Rights Reserved</p>
  </div>
</footer>
    )
}


export default Footer;