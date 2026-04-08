const nodemailer = require("nodemailer");

const sendEmail = ({
  to = process.env.FROM_EMAIL,
  message = "Enquiry about appointment",
  subject = "Enquiry",
  name,
  email,
}) =>
  new Promise((resolve, reject) => {
    try {
      const mailer = nodemailer.createTransport({
        service: "gmail", // this is mail server providers name like yahoo redifmail
        host: "smtp.gmail.com",
        port: 587, // TLS port
        secure: false,
        auth: {
          user: process.env.FROM_EMAIL,
          pass: process.env.EMAIL_PASS,
        },
      });

      //     let selfResponseStyles = `<style>
      //     div {
      //         text-align: center;
      //     }
      //     img {
      //         width: 700px;
      //         height: auto;
      //     }
      //     h2 {
      //         font-size: 25px;
      //     }
      //     p {
      //         font-size: 16px;
      //     }
      //     span {
      //         font-size: 18px;
      //         text-transform: uppercase;
      //     }
      // </style>`
      //     const selfResponse = `<html><head>${selfResponseStyles}</head>
      //     <body>
      //             <p>
      //                 <span>${name}</span>
      //                 <br>
      //                 <span>${email}</span>
      //                 <br />
      //                 <span>${message}</span>
      //                 <br />
      //             </p>
      //    </body></html>`

      const htmlContent = `<html dir="ltr" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office" lang="en"
        style="font-family:arial, 'helvetica neue', helvetica, sans-serif">
      <head>
        <meta charset="UTF-8">
        <meta content="width=device-width, initial-scale=1" name="viewport">
        <meta name="x-apple-disable-message-reformatting">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta content="telephone=no" name="format-detection">
        <title>New Template</title>
        <style type="text/css">
          #outlook a {
            padding: 0;
          }
      
          .es-button {
            mso-style-priority: 100 !important;
            text-decoration: none !important;
          }
      
          a[x-apple-data-detectors] {
            color: inherit !important;
            text-decoration: none !important;
            font-size: inherit !important;
            font-family: inherit !important;
            font-weight: inherit !important;
            line-height: inherit !important;
          }
      
          .es-desk-hidden {
            display: none;
            float: left;
            overflow: hidden;
            width: 0;
            max-height: 0;
            line-height: 0;
            mso-hide: all;
          }
      
          @media only screen and (max-width:600px) {
      
            p,
            ul li,
            ol li,
            a {
              line-height: 150% !important
            }
      
            h1,
            h2,
            h3,
            h1 a,
            h2 a,
            h3 a {
              line-height: 120%
            }
      
            h1 {
              font-size: 30px !important;
              text-align: left
            }
      
            h2 {
              font-size: 24px !important;
              text-align: left
            }
      
            h3 {
              font-size: 20px !important;
              text-align: left
            }
      
            .es-header-body h1 a,
            .es-content-body h1 a,
            .es-footer-body h1 a {
              font-size: 30px !important;
              text-align: left
            }
      
            .es-header-body h2 a,
            .es-content-body h2 a,
            .es-footer-body h2 a {
              font-size: 24px !important;
              text-align: left
            }
      
            .es-header-body h3 a,
            .es-content-body h3 a,
            .es-footer-body h3 a {
              font-size: 20px !important;
              text-align: left
            }
      
            .es-menu td a {
              font-size: 14px !important
            }
      
            .es-header-body p,
            .es-header-body ul li,
            .es-header-body ol li,
            .es-header-body a {
              font-size: 14px !important
            }
      
            .es-content-body p,
            .es-content-body ul li,
            .es-content-body ol li,
            .es-content-body a {
              font-size: 14px !important
            }
      
            .es-footer-body p,
            .es-footer-body ul li,
            .es-footer-body ol li,
            .es-footer-body a {
              font-size: 14px !important
            }
      
            .es-infoblock p,
            .es-infoblock ul li,
            .es-infoblock ol li,
            .es-infoblock a {
              font-size: 12px !important
            }
      
            *[class="gmail-fix"] {
              display: none !important
            }
      
            .es-m-txt-c,
            .es-m-txt-c h1,
            .es-m-txt-c h2,
            .es-m-txt-c h3 {
              text-align: center !important
            }
      
            .es-m-txt-r,
            .es-m-txt-r h1,
            .es-m-txt-r h2,
            .es-m-txt-r h3 {
              text-align: right !important
            }
      
            .es-m-txt-l,
            .es-m-txt-l h1,
            .es-m-txt-l h2,
            .es-m-txt-l h3 {
              text-align: left !important
            }
      
            .es-m-txt-r img,
            .es-m-txt-c img,
            .es-m-txt-l img {
              display: inline !important
            }
      
            .es-button-border {
              display: inline-block !important
            }
      
            a.es-button,
            button.es-button {
              font-size: 18px !important;
              display: inline-block !important
            }
      
            .es-adaptive table,
            .es-left,
            .es-right {
              width: 100% !important
            }
      
            .es-content table,
            .es-header table,
            .es-footer table,
            .es-content,
            .es-footer,
            .es-header {
              width: 100% !important;
              max-width: 600px !important
            }
      
            .es-adapt-td {
              display: block !important;
              width: 100% !important
            }
      
            .adapt-img {
              width: 100% !important;
              height: auto !important
            }
      
            .es-m-p0 {
              padding: 0 !important
            }
      
            .es-m-p0r {
              padding-right: 0 !important
            }
      
            .es-m-p0l {
              padding-left: 0 !important
            }
      
            .es-m-p0t {
              padding-top: 0 !important
            }
      
            .es-m-p0b {
              padding-bottom: 0 !important
            }
      
            .es-m-p20b {
              padding-bottom: 20px !important
            }
      
            .es-mobile-hidden,
            .es-hidden {
              display: none !important
            }
      
            tr.es-desk-hidden,
            td.es-desk-hidden,
            table.es-desk-hidden {
              width: auto !important;
              overflow: visible !important;
              float: none !important;
              max-height: inherit !important;
              line-height: inherit !important
            }
      
            tr.es-desk-hidden {
              display: table-row !important
            }
      
            table.es-desk-hidden {
              display: table !important
            }
      
            td.es-desk-menu-hidden {
              display: table-cell !important
            }
      
            .es-menu td {
              width: 1% !important
            }
      
            table.es-table-not-adapt,
            .esd-block-html table {
              width: auto !important
            }
      
            table.es-social {
              display: inline-block !important
            }
      
            table.es-social td {
              display: inline-block !important
            }
      
            .es-desk-hidden {
              display: table-row !important;
              width: auto !important;
              overflow: visible !important;
              max-height: inherit !important
            }
      
            .es-m-p5 {
              padding: 5px !important
            }
      
            .es-m-p5t {
              padding-top: 5px !important
            }
      
            .es-m-p5b {
              padding-bottom: 5px !important
            }
      
            .es-m-p5r {
              padding-right: 5px !important
            }
      
            .es-m-p5l {
              padding-left: 5px !important
            }
      
            .es-m-p10 {
              padding: 10px !important
            }
      
            .es-m-p10t {
              padding-top: 10px !important
            }
      
            .es-m-p10b {
              padding-bottom: 10px !important
            }
      
            .es-m-p10r {
              padding-right: 10px !important
            }
      
            .es-m-p10l {
              padding-left: 10px !important
            }
      
            .es-m-p15 {
              padding: 15px !important
            }
      
            .es-m-p15t {
              padding-top: 15px !important
            }
      
            .es-m-p15b {
              padding-bottom: 15px !important
            }
      
            .es-m-p15r {
              padding-right: 15px !important
            }
      
            .es-m-p15l {
              padding-left: 15px !important
            }
      
            .es-m-p20 {
              padding: 20px !important
            }
      
            .es-m-p20t {
              padding-top: 20px !important
            }
      
            .es-m-p20r {
              padding-right: 20px !important
            }
      
            .es-m-p20l {
              padding-left: 20px !important
            }
      
            .es-m-p25 {
              padding: 25px !important
            }
      
            .es-m-p25t {
              padding-top: 25px !important
            }
      
            .es-m-p25b {
              padding-bottom: 25px !important
            }
      
            .es-m-p25r {
              padding-right: 25px !important
            }
      
            .es-m-p25l {
              padding-left: 25px !important
            }
      
            .es-m-p30 {
              padding: 30px !important
            }
      
            .es-m-p30t {
              padding-top: 30px !important
            }
      
            .es-m-p30b {
              padding-bottom: 30px !important
            }
      
            .es-m-p30r {
              padding-right: 30px !important
            }
      
            .es-m-p30l {
              padding-left: 30px !important
            }
      
            .es-m-p35 {
              padding: 35px !important
            }
      
            .es-m-p35t {
              padding-top: 35px !important
            }
      
            .es-m-p35b {
              padding-bottom: 35px !important
            }
      
            .es-m-p35r {
              padding-right: 35px !important
            }
      
            .es-m-p35l {
              padding-left: 35px !important
            }
      
            .es-m-p40 {
              padding: 40px !important
            }
      
            .es-m-p40t {
              padding-top: 40px !important
            }
      
            .es-m-p40b {
              padding-bottom: 40px !important
            }
      
            .es-m-p40r {
              padding-right: 40px !important
            }
      
            .es-m-p40l {
              padding-left: 40px !important
            }
          }
      
          @media screen and (max-width:384px) {
            .mail-message-content {
              width: 414px !important
            }
          }
        </style>
      </head>
      
      <body
        style="width:100%;font-family:arial, 'helvetica neue', helvetica, sans-serif;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;padding:0;Margin:0">
        <div dir="ltr" class="es-wrapper-color" lang="en" style="background-color:#E1ECF7">
      
          <table bgcolor="#ffffff" class="es-content-body" align="center" cellpadding="0" cellspacing="0" role="none"
            style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#F8F9FB;width:600px">
      
            <td class="es-m-p0b" align="left"
              style="Margin:0;padding-bottom:65px;padding-top:65px;padding-left:40px;padding-right:40px">
              
      
              <table cellpadding="0" cellspacing="0" width="100%" role="none"
                style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                <tr>
                  <td align="center" style="padding:0;Margin:0">
                    <h1
                      style="Margin:20;line-height:48px;mso-line-height-rule:exactly;font-family:'Josefin Sans', helvetica, arial, sans-serif;font-size:40px;font-style:normal;font-weight:normal;color:#001523">
                      Thanks you !</h1>
                  </td>
                </tr>
              </table>
      
              <table cellpadding="0" cellspacing="0" width="100%" role="presentation"
                style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                <tr>
                  <td align="left" style="padding:0;Margin:0">
                    <p
                      style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:'Josefin Sans', helvetica, arial, sans-serif;line-height:24px;color:#001523;font-size:16px">
                      Thank you so much for valueable time <span
                        style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:'Josefin Sans', helvetica, arial, sans-serif;line-height:24px;color:#000000;font-size:18px">${name}</span>
                      to reach towords me.I'll
                      try
                      my best to reach you as soon as possible till the you just wait for my
                      reply. Once again thank you so much
                      <br><br><br>
                    </p>
                  </td>
                </tr>
              </table>
      
              <table cellpadding="0" cellspacing="0" width="100%" role="none"
                style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                <tr>
                  <td align="center" style="padding:0;Margin:0;width:520px">
                    <table cellpadding="0" cellspacing="0" width="100%" role="presentation"
                      style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                      <tr>
                        <td align="center" style="padding:0;Margin:0">
                          <img height="175px"
                            src="https://res.cloudinary.com/dag0y3zqk/image/upload/v1707931256/Untitled-1_gqlg95.jpg"
                            alt="my logo of portfolio" />
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
      
              <table cellpadding="0" cellspacing="0" width="100%" role="none"
                style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                <tr>
                  <td align="center" style="padding:0;Margin:0">
                    <p
                      style="margin-top:10;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:'Josefin Sans', helvetica, arial, sans-serif;line-height:30px;color:#001523;font-size:20px">
                      Best regards, - Mr. Akshay</p>
                  </td>
                </tr>
              </table>
      
              
            </td>
      
          </table>
      
        </div>
      </body>
      
      </html>`;

      // mailer.sendMail({
      //     to: process.env.FROM_EMAIL,
      //     subject,
      //     text: selfResponse,
      //     from: process.env.FROM_EMAIL,
      //     html: selfResponse
      // }, (err) => {
      //     if (err) {
      //         console.log(err)
      //         return reject(err)
      //     } else {
      //         console.log("Email send success")
      //         return resolve("Email send success")
      //     }
      // })
      mailer.sendMail(
        {
          to: email,
          subject,
          text: htmlContent,
          from: process.env.FROM_EMAIL,
          html: htmlContent,
        },
        (err) => {
          if (err) {
            console.log(err);
            return reject(err);
          } else {
            console.log("Email send success");
            return resolve("Email send success");
          }
        },
      );
    } catch (error) {
      console.log(error);
      return reject(error.message);
    }
  });

module.exports = sendEmail;

// to
// form
// subject
// message
// cc
// attachment
