export interface AccountRequest {
  requestType: string
  customerName: string
  server: string
  brokder: string
  accountNumber: string
  ea: string
  comments: string
  userEmail: string
  reffernceNumber: string
  accountPassword: string
}

export function generateImprovedAdminEmail(dataArray: AccountRequest[]): string {
  const tableRows = dataArray
    .map(
      (item) => `
    <tr>
      <td style="padding: 14px 12px; border-bottom: 1px solid #e8eaed; color: #202124; font-size: 14px;">${item.requestType}</td>
      <td style="padding: 14px 12px; border-bottom: 1px solid #e8eaed; color: #202124; font-size: 14px; font-weight: 500;">${item.customerName}</td>
      <td style="padding: 14px 12px; border-bottom: 1px solid #e8eaed; color: #5f6368; font-size: 14px;">${item.server}</td>
      <td style="padding: 14px 12px; border-bottom: 1px solid #e8eaed; color: #5f6368; font-size: 14px;">${item.brokder}</td>
      <td style="padding: 14px 12px; border-bottom: 1px solid #e8eaed; color: #202124; font-size: 14px; font-weight: 500;">${item.accountNumber}</td>
      <td style="padding: 14px 12px; border-bottom: 1px solid #e8eaed; color: #5f6368; font-size: 14px;">${item.accountPassword}</td>
      <td style="padding: 14px 12px; border-bottom: 1px solid #e8eaed; color: #5f6368; font-size: 14px;">${item.ea}</td>
      <td style="padding: 14px 12px; border-bottom: 1px solid #e8eaed; color: #5f6368; font-size: 14px;">${item.comments}</td>
      <td style="padding: 14px 12px; border-bottom: 1px solid #e8eaed; color: #5f6368; font-size: 14px;">${item.reffernceNumber}</td>
      <td style="padding: 14px 12px; border-bottom: 1px solid #e8eaed;"><a href="mailto:${item.userEmail}" style="color:#1967d2;text-decoration:none;font-size:14px;">${item.userEmail}</a></td>
    </tr>
  `,
    )
    .join("")

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Account Requests</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5; line-height: 1.6;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f5f5f5; padding: 24px 0;">
    <tr>
      <td align="center">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 800px; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); overflow: hidden;">
          <tr>
            <td style="background: linear-gradient(135deg, #1967d2 0%, #1557b0 100%); padding: 28px 32px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 600; letter-spacing: -0.5px;">Account Requests Summary</h1>
              <p style="margin: 8px 0 0 0; color: #e8f0fe; font-size: 14px; font-weight: 400;">New requests require your attention</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 32px;">
              <p style="margin: 0 0 8px 0; color: #202124; font-size: 15px; font-weight: 500;">Hello Admin,</p>
              <p style="margin: 0 0 24px 0; color: #5f6368; font-size: 14px; line-height: 1.6;">The following account requests have been submitted and are awaiting your review. Please process them at your earliest convenience.</p>
              
               Requests Table 
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="border: 1px solid #e8eaed; border-radius: 6px; overflow: hidden;">
                <thead>
                  <tr style="background-color: #f8f9fa;">
                    <th style="padding: 14px 12px; text-align: left; color: #202124; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; border-bottom: 2px solid #e8eaed;">Request Type</th>
                    <th style="padding: 14px 12px; text-align: left; color: #202124; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; border-bottom: 2px solid #e8eaed;">Customer</th>
                    <th style="padding: 14px 12px; text-align: left; color: #202124; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; border-bottom: 2px solid #e8eaed;">Server</th>
                    <th style="padding: 14px 12px; text-align: left; color: #202124; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; border-bottom: 2px solid #e8eaed;">Broker</th>
                    <th style="padding: 14px 12px; text-align: left; color: #202124; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; border-bottom: 2px solid #e8eaed;">Account number</th>
                    <th style="padding: 14px 12px; text-align: left; color: #202124; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; border-bottom: 2px solid #e8eaed;">Account password</th>
                    <th style="padding: 14px 12px; text-align: left; color: #202124; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; border-bottom: 2px solid #e8eaed;">EA</th>
                    <th style="padding: 14px 12px; text-align: left; color: #202124; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; border-bottom: 2px solid #e8eaed;">Comments</th>
                    <th style="padding: 14px 12px; text-align: left; color: #202124; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; border-bottom: 2px solid #e8eaed;">Refference Number #</th>
                    <th style="padding: 14px 12px; text-align: left; color: #202124; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; border-bottom: 2px solid #e8eaed;">Email</th>
                  </tr>
                </thead>
                <tbody>
                  ${tableRows}
                </tbody>
              </table>
              
              <p style="margin: 24px 0 0 0; color: #5f6368; font-size: 14px; line-height: 1.6;">If you have any questions or need additional information, please don't hesitate to reach out.</p>
            </td>
          </tr>
          <tr>
            <td style="background-color: #f8f9fa; padding: 24px 32px; text-align: center; border-top: 1px solid #e8eaed;">
              <p style="margin: 0 0 4px 0; color: #5f6368; font-size: 13px;">This is an automated notification from your account management system.</p>
              <p style="margin: 0; color: #80868b; font-size: 12px;">© ${new Date().getFullYear()} Account Management System. All rights reserved.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `
}
