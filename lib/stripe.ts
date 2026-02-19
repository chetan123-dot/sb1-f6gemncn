export const STRIPE_PLANS = {
  free: {
    id: 'free',
    name: 'Free',
    price: 0,
    ebooks: 3,
    storage: 100,
    features: ['Basic PDF export', 'Limited templates', 'Community support'],
  },
  starter: {
    id: 'starter',
    name: 'Starter',
    price: 29,
    ebooks: 25,
    storage: 1000,
    features: [
      'Unlimited PDF export',
      'All templates',
      'Email support',
      'Custom branding',
    ],
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: 79,
    ebooks: 100,
    storage: 10000,
    features: [
      'Everything in Starter',
      'AI-powered content enhancement',
      'Priority support',
      'Advanced analytics',
      'White-label option',
    ],
  },
  enterprise: {
    id: 'enterprise',
    name: 'Enterprise',
    price: 299,
    ebooks: -1,
    storage: -1,
    features: [
      'Everything in Pro',
      'Dedicated account manager',
      'Custom integrations',
      'API access',
      'SLA guarantee',
    ],
  },
};

export async function createCheckoutSession(
  userId: string,
  priceId: string,
  email: string,
  cancelUrl: string,
  successUrl: string
): Promise<string> {
  try {
    const response = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId,
        priceId,
        email,
        cancelUrl,
        successUrl,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to create checkout session');
    }

    const data = await response.json() as any;
    return data.url || '';
  } catch (error) {
    console.error('Checkout session error:', error);
    return '';
  }
}

export async function getSubscription(subscriptionId: string) {
  try {
    const response = await fetch(`/api/stripe/subscription/${subscriptionId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch subscription');
    }
    return await response.json();
  } catch (error) {
    console.error('Subscription fetch error:', error);
    return null;
  }
}

export async function cancelSubscription(subscriptionId: string) {
  try {
    const response = await fetch(`/api/stripe/subscription/${subscriptionId}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to cancel subscription');
    }
    return await response.json();
  } catch (error) {
    console.error('Subscription cancellation error:', error);
    return null;
  }
}

export function getProductPriceId(plan: string): string {
  const envKey = `NEXT_PUBLIC_STRIPE_PRICE_ID_${plan.toUpperCase()}`;
  return process.env[envKey] || '';
}
