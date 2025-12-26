// customerConfirmationTemplate.ts

export interface AccountRequest {
  requestType: string;
  customerName: string;
  server: string;
  brokder: string;
  accountNumber: string;
  ea: string;
  comments: string;
  userEmail: string;
}

export function generateCustomerConfirmationTemplate(data: AccountRequest): string {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <title>Confirmation Email</title>
    <style>
      body {
        font-family: 'Helvetica Neue', Arial, sans-serif;
        background-color: #f4f6f8;
        margin: 0;
        padding: 0;
        color: #333;
      }
      .email-container {
        max-width: 700px;
        margin: 30px auto;
        background-color: #ffffff;
        border-radius: 12px;
        box-shadow: 0 6px 20px rgba(0,0,0,0.1);
        overflow: hidden;
      }
      .email-header {
        background-color: #28a745;
        color: #ffffff;
        text-align: center;
        padding: 30px 20px;
        font-size: 24px;
        font-weight: bold;
      }
      .email-body {
        padding: 25px 20px;
      }
      .email-body p {
        line-height: 1.6;
      }
      .data-table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 20px;
      }
      .data-table th, .data-table td {
        text-align: left;
        padding: 12px 10px;
        border-bottom: 1px solid #e1e4e8;
        font-size: 14px;
      }
      .data-table th {
        background-color: #f1f3f5;
        font-weight: 600;
      }
      .data-table tr:nth-child(even) {
        background-color: #f9fafb;
      }
      .footer {
        text-align: center;
        padding: 18px;
        font-size: 13px;
        color: #777;
        background-color: #f1f3f5;
      }
      .highlight {
        color: #28a745;
        font-weight: bold;
      }
      @media only screen and (max-width: 600px) {
        .email-header { font-size: 20px; padding: 20px 10px; }
        .email-body { padding: 15px 10px; }
        .data-table th, .data-table td { padding: 10px 6px; font-size: 13px; }
      }
    </style>
  </head>
  <body>
    <div class="email-container">
      <div class="email-header">Request Confirmation</div>
      <div class="email-body">
        <p>Hello <span class="highlight">${data.customerName}</span>,</p>
        <p>Thank you for submitting your request. We have received the following information:</p>
        
        <table class="data-table">
          <tr><th>Request Type</th><td>${data.requestType}</td></tr>
          <tr><th>Server</th><td>${data.server}</td></tr>
          <tr><th>Broker</th><td>${data.brokder}</td></tr>
          <tr><th>Account Number</th><td>${data.accountNumber}</td></tr>
          <tr><th>EA</th><td>${data.ea}</td></tr>
          <tr><th>Comments</th><td>${data.comments}</td></tr>
        </table>

        <p>If any information is incorrect, please contact our support team.</p>
        <p>Best regards,<br/>The <span class="highlight">Company Name</span> Team</p>
      </div>
      <div class="footer">&copy; 2025 Company Name. All rights reserved.</div>
    </div>
  </body>
  </html>
  `;
}
