export const siteConfig = {
  name: 'Tech With Josh',
  slogan: 'Navigate. Build. Earn.',
  email: import.meta.env.VITE_BUSINESS_EMAIL || '',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '',
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
  socialLinks: {
    linkedin: import.meta.env.VITE_LINKEDIN_URL || '',
    facebook: import.meta.env.VITE_FACEBOOK_URL || '',
    instagram: import.meta.env.VITE_INSTAGRAM_URL || '',
  },
  canonicalBase: import.meta.env.VITE_CANONICAL_URL || 'https://techwithjosh.com',
}

