// templates/contactAdminEmail.ts
export const contactAdminEmail = (data: {
  referenceNumber?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  subject?: string[];
  message?: string;
  fileUrl?: string;
}) => {
  return `
  <div style="font-family: 'Inter', 'Segoe UI', sans-serif; background-color: #f3f4f6; padding: 40px;">
    <div style="max-width: 650px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.08);">
      
      <!-- Header -->
      <div style="background-color: #1d4ed8; color: #fff; padding: 25px; text-align: center;">
        <h1 style="margin: 0; font-size: 22px;">📩 New Customer Inquiry</h1>
      </div>

      <!-- Header -->
      <div style="background-color: #1d4ed8; color: #fff; padding: 25px; text-align: center;">
        <h1 style="margin: 0; font-size: 22px;">This is Customer Reference Number: ${data.referenceNumber}</h1>
      </div>

      <!-- Body -->
      <div style="padding: 30px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0;"><strong>Name:</strong></td>
            <td>${data.firstName || ""} ${data.lastName || ""}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0;"><strong>Email:</strong></td>
            <td><a href="mailto:${data.email}" style="color:#1d4ed8;">${data.email || "N/A"}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0;"><strong>Phone:</strong></td>
            <td>${data.phone || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0;"><strong>Subject:</strong></td>
            <td>${data.subject?.join(", ") || "N/A"}</td>
          </tr>
        </table>

        <div style="margin-top: 20px;">
          <p style="margin-bottom: 8px;"><strong>Message:</strong></p>
          <div style="background-color: #f9fafb; border-left: 4px solid #1d4ed8; padding: 15px; border-radius: 6px; font-size: 15px; line-height: 1.6;">
            ${data.message || "<em>No message provided.</em>"}
          </div>
        </div>

        ${
          data.fileUrl
            ? `
          <div style="margin-top: 20px;">
            <p><strong>Attached File:</strong> <a href="${data.fileUrl}" target="_blank" style="color:#1d4ed8; text-decoration: none;">📎 View Attachment</a></p>
          </div>`
            : ""
        }

        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;" />
        <p style="font-size: 13px; color: #6b7280; text-align: center;">
          This email was automatically generated from your website’s contact form.
        </p>
      </div>
    </div>
  </div>
  `;
};
