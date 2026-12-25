import React from 'react';

const markup = `      <div class="row footer">
        <div class="foot_ct">
          <div class="foot_link">
            <p class="text">ADDRESS: L6-806, SZU</p>
            <p class="shu">|</p>
            <p class="text">ZIPCODE: 518060</p>
            <p class="shu">|</p>
            <p class="text">TEL: +86-755-26530832</p>
            <p class="shu">|</p>
            <p class="text">EMAIL: vcc@szu.edu.cn</p>
          </div>
        </div>
        <div class="copyright">
          <a target="_blank" href="#" class="copyright-imgs">
            <img class="copyright-img" src="./assets/vcc_logo.png" alt="" />
          </a>
          <span>
            © Visual Computing Research Center
            <br />
            Shenzhen University, China
          </span>
          <a target="_blank" href="#" class="copyright-imgs">
            <img
              class="copyright-img"
              src="./assets/szu_logo.png"
              alt=""
            />
          </a>
        </div>
      </div>
      <div class="row footer1">
        <div class="foot_ct">
          <div class="foot-img">
            <img src="./assets/qrcode.png" alt="" />
          </div>
          <div class="foot_link">
            <p class="title">Contact Us</p>
            <p class="text">ADDRESS: L6-806, SZU</p>
            <p class="text">ZIPCODE: 518060</p>
            <p class="text">TEL: +86-755-26530832</p>
            <p class="text">EMAIL: vcc@szu.edu.cn</p>
          </div>
        </div>
        <div class="copyright">
          <a target="_blank" href="#" class="copyright-imgs">
            <img class="copyright-img" src="./assets/mobilevcc.png" alt="" />
          </a>
          <span>
            © Visual Computing Research Center
            <br />
            Shenzhen University, China
          </span>
          <a target="_blank" href="#" class="copyright-imgs">
            <img
              class="copyright-img"
              src="./assets/mobilesz.png"
              alt=""
            />
          </a>
        </div>
      </div>`;

export default function Footer() {
  return <div dangerouslySetInnerHTML={{__html: markup}} />;
}
