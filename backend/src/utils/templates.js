export const buildRfpEmailTemplate = (rfp) => `
  <div style="font-family: Arial, sans-serif; line-height: 1.6;">
    <h2 style="color: #1a73e8;">📄 Request For Proposal</h2>

    <p><strong>Title:</strong> ${rfp.title}</p>
    <p><strong>Description:</strong> ${rfp.description}</p>
    <p><strong>Total Budget:</strong> ₹${rfp.totalBudget?.toLocaleString() || 'N/A'}</p>
    <p><strong>Delivery Timeline:</strong> ${rfp.deliveryTimeline}</p>
    <p><strong>Payment Terms:</strong> ${rfp.paymentTerms}</p>
    <p><strong>Warranty:</strong> ${rfp.warranty}</p>

    <h3>Requirements:</h3>
    <ul>
      ${rfp.requirements.map(req => `
        <li>
          <strong>${req.item}</strong> — 
          Qty: ${req.quantity} — 
          Specs: ${req.specs || 'N/A'}
        </li>
      `).join('')}
    </ul>

    <hr/>
    <p>Please respond with your proposal at the earliest.</p>
  </div>
`;
