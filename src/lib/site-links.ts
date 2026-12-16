function safeUrl(value: string | undefined): string {
  const url = (value ?? '').trim();
  return /^https?:\/\//i.test(url) ? url : '';
}

function safeEmail(value: string | undefined): string {
  const email = (value ?? '').trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : '';
}

export const SITE_LINKS = {
  telegramChannel: safeUrl(process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL),
  telegramGroup: safeUrl(process.env.NEXT_PUBLIC_TELEGRAM_GROUP),
  youtube: safeUrl(process.env.NEXT_PUBLIC_YOUTUBE),
  x: safeUrl(process.env.NEXT_PUBLIC_X),
  discord: safeUrl(process.env.NEXT_PUBLIC_DISCORD),
  contactEmail: safeEmail(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
};

export const DONATION_WALLETS = [
  {
    label: 'ETH / BSC / Arbitrum (EVM)',
    address: '0x42296E9C8450CF1E10eA2aC9f9fbBc2be0F534C5',
  },
  {
    label: 'SOL (Solana)',
    address: '2NTLTyqruStV8phGQGUg7KLTRq5b8nyjGmBPAw74wc72',
  },
  {
    label: 'BTC (Bitcoin)',
    address: 'bc1q9t8cmew9zw4tstkasgj4svmqd79e4k9muy896q',
  },
] as const;
