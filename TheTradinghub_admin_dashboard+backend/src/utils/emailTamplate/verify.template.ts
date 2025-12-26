export function resetPasswordTemplate(resetLink: string): string {
  return `
  <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color:#f4f5f7; padding:40px 0; text-align:center;">
    <table width="100%" style="max-width:600px; margin:auto; background-color:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.06);">
      <tr>
        <td style="background-color:#0d47a1; padding:20px; text-align:center;">
          <h2 style="color:#ffffff; margin:0; font-size:22px; letter-spacing:0.5px;">Password Reset Request</h2>
        </td>
      </tr>
      <tr>
        <td style="padding:30px 40px; text-align:left; color:#333333;">
          <p style="font-size:15px; line-height:1.7; color:#555;">
            You recently requested to reset your account password.  
            Click the button below to create a new one.  
            This link will expire in <strong>15 minutes</strong>.
          </p>

          <div style="text-align:center; margin:35px 0;">
            <a href="${resetLink}"
               style="background-color:#1976d2; color:#ffffff; padding:12px 28px; border-radius:6px; text-decoration:none; font-weight:600; display:inline-block;">
               Reset Password
            </a>
          </div>

          <p style="font-size:14px; color:#666; line-height:1.6;">
            If you did not request a password reset, please ignore this email.  
            No changes will be made to your account.
          </p>

          <hr style="border:none; border-top:1px solid #e0e0e0; margin:30px 0;">
          <p style="font-size:12px; color:#999; text-align:center;">
            This email was sent automatically. Please do not reply.
          </p>
        </td>
      </tr>
    </table>
  </div>
  `;
};
