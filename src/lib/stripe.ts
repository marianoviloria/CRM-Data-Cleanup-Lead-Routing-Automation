export type StripeLinks = {
  starter: string;
  starterLaunch: string;
  starterOrderBump: string;
  pro: string;
  proLaunch: string;
  proUpgradeDelta: string;
  growth: string;
  growthLaunch: string;
  addOns: {
    priorityEvening: string;
    volumePack: string;
    securityPack: string;
  };
};

export const getStripeLinks = (): StripeLinks => ({
  starter: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER_STD ?? '#starter-checkout',
  starterLaunch: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER_LAUNCH ?? '#starter-launch',
  starterOrderBump: process.env.NEXT_PUBLIC_STRIPE_LINK_MINI_AUDIT ?? '#mini-audit',
  pro: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO_STD ?? '#pro-checkout',
  proLaunch: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO_LAUNCH ?? '#pro-launch',
  proUpgradeDelta: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO_UPGRADE_DELTA ?? '#pro-upgrade',
  growth: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH_STD ?? '#growth-checkout',
  growthLaunch: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH_LAUNCH ?? '#growth-launch',
  addOns: {
    priorityEvening: process.env.NEXT_PUBLIC_STRIPE_LINK_PRIORITY_EVENING ?? '#priority-evening',
    volumePack: process.env.NEXT_PUBLIC_STRIPE_LINK_VOLUME_PACK ?? '#volume-pack',
    securityPack: process.env.NEXT_PUBLIC_STRIPE_LINK_SECURITY_PACK ?? '#security-pack'
  }
});
