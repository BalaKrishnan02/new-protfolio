/**
 * Builds a direct Gmail web compose hyperlink so clicking any email address
 * opens a ready-to-send message window even on browsers without a mailto handler.
 */
export function buildGmailComposeUrl(email, { subject = '', body = '' } = {}) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: email,
  });

  if (subject) params.set('su', subject);
  if (body) params.set('body', body);

  return `https://mail.google.com/mail/?${params.toString()}`;
}
