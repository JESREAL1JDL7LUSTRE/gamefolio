const originSyntax = /^https?:\/\/[^/?#@\\\s]+\/?$/i;
const hostnameSyntax = /^(?:[a-z0-9.-]+|\[[0-9a-f:]+\])$/i;
const configuredOrigin = process.env.SITE_URL?.trim() || 'https://jsrl-gamefolio-red.vercel.app';
const url = originSyntax.test(configuredOrigin) && URL.canParse(configuredOrigin)
  ? new URL(configuredOrigin)
  : undefined;

export const siteUrl = url && hostnameSyntax.test(url.hostname) ? url.origin : undefined;
