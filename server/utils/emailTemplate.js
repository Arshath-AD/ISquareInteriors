const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch]);
}

function stripHeaderBreaks(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

function formatDisplayDate(isoDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate || '');
  if (!match) return isoDate || '';
  const utcDate = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'UTC',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(utcDate);
}

function formatIstTimestamp(isoTimestamp) {
  const date = isoTimestamp ? new Date(isoTimestamp) : new Date();
  return (
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date) + ' IST'
  );
}

function renderRow(label, valueHtml) {
  return `
    <tr>
      <td style="padding:10px 14px;border-bottom:1px solid #EAEAE6;width:36%;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#8A7968;vertical-align:top;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:10px 14px;border-bottom:1px solid #EAEAE6;font-size:14px;color:#121212;line-height:1.5;vertical-align:top;">
        ${valueHtml}
      </td>
    </tr>`;
}

function renderSectionHeader(number, title) {
  return `
    <tr>
      <td colspan="2" style="padding:18px 14px 8px;background-color:#F6F6F4;border-bottom:2px solid #D98A1C;">
        <span style="font-size:10px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#D98A1C;display:inline-block;margin-right:8px;">${escapeHtml(number)}</span>
        <span style="font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#121212;">${escapeHtml(title)}</span>
      </td>
    </tr>`;
}

/**
 * Format subject, plain-text fallback, and responsive HTML email for admin Gmail delivery.
 */
export function formatBookingEmail(booking) {
  const safeSubjectName = stripHeaderBreaks(booking.fullName);
  const subject = `New Site Visit Request – ${safeSubjectName}`;

  const displayDate = formatDisplayDate(booking.preferredDate);
  const submittedIst = formatIstTimestamp(booking.submittedAt);
  const safeSize = booking.propertySizeSqFt
    ? `${Number(booking.propertySizeSqFt).toLocaleString('en-IN')} sq. ft.`
    : 'Not specified';
  const safeBedrooms = booking.bedrooms || 'Not specified';
  const safeWhatsapp = booking.whatsappNumber || 'Not provided';
  const safeNotesHtml = booking.additionalMessage
    ? escapeHtml(booking.additionalMessage).replace(/\n/g, '<br />')
    : '<span style="color:#8A7968;font-style:italic;">No additional notes provided.</span>';

  const servicesHtml = booking.interiorWorkTypes
    .map(
      (svc) =>
        `<span style="display:inline-block;margin:3px 6px 3px 0;padding:5px 10px;background-color:#F6F6F4;border:1px solid #D98A1C;color:#121212;font-size:12px;font-weight:600;">${escapeHtml(svc)}</span>`,
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F6F6F4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1E1E1E;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#F6F6F4;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;background-color:#FFFFFF;border:1px solid #E2E0DA;">
          <!-- Header -->
          <tr>
            <td style="background-color:#121212;padding:28px 28px 24px;border-left:4px solid #D98A1C;">
              <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.22em;text-transform:uppercase;color:#D98A1C;">
                I Square Spaces · Site Visit Desk
              </p>
              <h1 style="margin:0 0 14px;font-size:22px;line-height:1.25;font-weight:700;color:#FFFFFF;">
                New Site Visit Booking Request
              </h1>
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background-color:#D98A1C;padding:6px 12px;font-size:12px;font-weight:700;letter-spacing:0.08em;color:#FFFFFF;">
                    REF: ${escapeHtml(booking.bookingId)}
                  </td>
                  <td style="padding-left:14px;font-size:12px;color:#B5A898;">
                    Submitted ${escapeHtml(submittedIst)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Highlight Strip: Visit Schedule & Budget -->
          <tr>
            <td style="padding:20px 28px;background-color:#1E1E1E;color:#FFFFFF;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td style="width:50%;padding-right:10px;vertical-align:top;">
                    <div style="font-size:10px;letter-spacing:0.16em;text-transform:uppercase;color:#D98A1C;font-weight:700;margin-bottom:4px;">
                      Preferred Visit Schedule
                    </div>
                    <div style="font-size:15px;font-weight:700;color:#FFFFFF;">
                      ${escapeHtml(displayDate)}
                    </div>
                    <div style="font-size:13px;color:#D5D2CA;margin-top:2px;">
                      ${escapeHtml(booking.preferredTimeSlot)}
                    </div>
                  </td>
                  <td style="width:50%;padding-left:10px;border-left:1px solid #383838;vertical-align:top;">
                    <div style="font-size:10px;letter-spacing:0.16em;text-transform:uppercase;color:#D98A1C;font-weight:700;margin-bottom:4px;">
                      Estimated Budget
                    </div>
                    <div style="font-size:15px;font-weight:700;color:#FFFFFF;">
                      ${escapeHtml(booking.budget)}
                    </div>
                    <div style="font-size:13px;color:#D5D2CA;margin-top:2px;">
                      ${escapeHtml(booking.propertyType)} · ${escapeHtml(booking.city)}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body Table -->
          <tr>
            <td style="padding:18px 14px 28px;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
                ${renderSectionHeader('01', 'Personal & Contact Information')}
                ${renderRow('Full Name', `<strong>${escapeHtml(booking.fullName)}</strong>`)}
                ${renderRow(
                  'Mobile Number',
                  `<a href="tel:${escapeHtml(booking.mobileDigits || booking.mobileNumber)}" style="color:#121212;font-weight:600;text-decoration:none;">${escapeHtml(booking.mobileNumber)}</a>`,
                )}
                ${renderRow(
                  'Email Address',
                  `<a href="mailto:${escapeHtml(booking.email)}" style="color:#D98A1C;font-weight:600;text-decoration:underline;">${escapeHtml(booking.email)}</a>`,
                )}
                ${renderRow('WhatsApp Number', escapeHtml(safeWhatsapp))}

                ${renderSectionHeader('02', 'Property Information')}
                ${renderRow('Property Type', escapeHtml(booking.propertyType))}
                ${renderRow('Full Address', escapeHtml(booking.propertyAddress))}
                ${renderRow('City', escapeHtml(booking.city))}
                ${renderRow('Pincode', escapeHtml(booking.pincode))}

                ${renderSectionHeader('03', 'Interior Requirements')}
                ${renderRow('Selected Work', servicesHtml)}

                ${renderSectionHeader('04', 'Property Details & Budget')}
                ${renderRow('Approx. Area', escapeHtml(safeSize))}
                ${renderRow('Bedrooms', escapeHtml(safeBedrooms))}
                ${renderRow('Project Budget', `<strong>${escapeHtml(booking.budget)}</strong>`)}

                ${renderSectionHeader('05', 'Visit Preferences & Notes')}
                ${renderRow('Preferred Date', `${escapeHtml(displayDate)} (${escapeHtml(booking.preferredDate)})`)}
                ${renderRow('Time Slot', escapeHtml(booking.preferredTimeSlot))}
                ${renderRow('Additional Notes', safeNotesHtml)}
                ${renderRow('Booking ID', `<code>${escapeHtml(booking.bookingId)}</code>`)}
                ${renderRow('Timestamp', escapeHtml(submittedIst))}
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F6F6F4;padding:16px 28px;border-top:1px solid #E2E0DA;font-size:12px;color:#8A7968;">
              Reply directly to this email to respond to <strong>${escapeHtml(booking.fullName)}</strong>
              (${escapeHtml(booking.email)}). Generated automatically by the I Square Spaces Site Visit Booking System.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    `NEW SITE VISIT REQUEST - I SQUARE SPACES`,
    `========================================`,
    `Booking Reference ID : ${booking.bookingId}`,
    `Submitted At         : ${submittedIst}`,
    ``,
    `01. PERSONAL & CONTACT INFORMATION`,
    `Full Name            : ${booking.fullName}`,
    `Mobile Number        : ${booking.mobileNumber}`,
    `Email Address        : ${booking.email}`,
    `WhatsApp Number      : ${safeWhatsapp}`,
    ``,
    `02. PROPERTY INFORMATION`,
    `Property Type        : ${booking.propertyType}`,
    `Full Address         : ${booking.propertyAddress}`,
    `City                 : ${booking.city}`,
    `Pincode              : ${booking.pincode}`,
    ``,
    `03. INTERIOR REQUIREMENTS`,
    `Type of Work         : ${booking.interiorWorkTypes.join(', ')}`,
    ``,
    `04. PROPERTY DETAILS & BUDGET`,
    `Approx. Area         : ${safeSize}`,
    `Bedrooms             : ${safeBedrooms}`,
    `Project Budget       : ${booking.budget}`,
    ``,
    `05. SITE VISIT PREFERENCES`,
    `Preferred Date       : ${displayDate} (${booking.preferredDate})`,
    `Preferred Time Slot  : ${booking.preferredTimeSlot}`,
    `Additional Notes     : ${booking.additionalMessage || 'None'}`,
  ].join('\n');

  return { subject, text, html };
}
