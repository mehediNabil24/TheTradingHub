export const accountConnectionEmail = (data: { 
  firstName?: string | null 
  referenceNumber: string;
}) => {

  return `
  <div style="font-family: 'Inter', 'Segoe UI', sans-serif; background-color: #f3f4f6; padding: 40px 0;">
    <div style="max-width: 650px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 6px 18px rgba(0,0,0,0.08);">

       <!-- Header with Responsive Logo -->
      <div style="background-color: hsl(223, 48.80%, 8.40%); text-align: center; padding: 30px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          <tr>
            <td align="center">
              <img 
                src="https://thetradinghub.com/api/uploads/IMG_1760492886325.png"
                alt="The Trading Hub Logo"
                style="display: block; width: 100%; max-width: 180px; height: auto; margin: 0 auto;"
              />
            </td>
          </tr>
        </table>
      </div>

      <!-- Optional Green Banner -->
      <div style=" text-align: center; padding: 20px;">
        <h2 style="margin: 0; font-size: 20px; font-weight: 600; color: #ffffff;">
          Account Connection Request Received
        </h2>
      </div>

      <!-- Body -->
      <div style="padding: 40px 35px; color: #374151; line-height: 1.7; text-align: left;">
        <p style="font-size: 16px;">Hello ${data.firstName || "there"},</p>

        <p style="font-size: 16px;">
          We've successfully received your request to add, update, or remove one or more accounts from the system.
        </p>

        <p style="font-size: 16px;">
          Our team will process your request in the order it was received, and most are completed within 24 hours.
        </p>

        <p style="font-size: 16px;">
          <strong>Your unique reference number is:</strong> 
          <span style="color:#0f172a; font-weight: 600;">${data.referenceNumber}</span><br/>
          Please keep this number for any future communication with our support team.
        </p>

        <p style="font-size: 16px;">
          Please note — this email does not receive replies. We will contact you if we have any further questions. 
          If you need further assistance on another matter, use the <strong>Contact/Support Form</strong> in your dashboard.
        </p>

        <p style="margin-top: 25px; font-size: 16px;">To greater success,<br/>
          <strong>The Trading Hub Team</strong>
        </p>

        <hr style="margin: 35px 0; border: none; border-top: 1px solid #e5e7eb;" />

        <!-- Footer -->
        <p style="font-size: 13px; color: #6b7280; text-align: center;">
          This is an automated message. <strong>Do Not Reply</strong>.<br/>
          © ${new Date().getFullYear()} The Trading Hub. All rights reserved.
        </p>
      </div>
    </div>
  </div>
  `;
};


