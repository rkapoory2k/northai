// The funnels this site runs. Each page passes its offer to <FunnelProvider>.

export type OfferId = "strategy" | "bfcm" | "webinarVip";

export type Offer = {
  id: OfferId;
  /** Paid offers go details → Stripe → Calendly; free ones go details → Calendly. */
  paid: boolean;
  /** Used for Meta content_name and in notifications. */
  contentName: string;
  modalTitle: string;
  modalSub: string;
  submitLabel: string;
  confirmTitle: (first: string) => string;
  confirmSub: string;
  /** Paid offers: what the order summary shows. */
  productName?: string;
  orderItems?: string[];
  /** Optional link shown on the booking step (e.g. back to webinar details). */
  afterLink?: { href: string; label: string };
};

const STRATEGY_ITEMS = ["Competitor analysis", "Key creative trends", "5 data-backed mock-ups", "Full paid media strategy"];

export const OFFERS: Record<OfferId, Offer> = {
  strategy: {
    id: "strategy",
    paid: true,
    contentName: "2027 strategy",
    modalTitle: "Claim your 2027 strategy",
    modalSub: "Tell us where to send it. Takes 30 seconds.",
    submitLabel: "Continue to order",
    confirmTitle: (first) => `Payment confirmed${first ? `, ${first}` : ""}.`,
    confirmSub: "Last step: book your 30-minute kickoff so we can start building your 2027 strategy.",
    productName: "2027 Creative & Paid Media Strategy",
    orderItems: STRATEGY_ITEMS,
  },
  bfcm: {
    id: "bfcm",
    paid: false,
    contentName: "BFCM free creative analysis",
    modalTitle: "Claim your free creative analysis",
    modalSub: "Free for Black Friday & Cyber Monday. Takes 30 seconds.",
    submitLabel: "Continue to book a call",
    confirmTitle: (first) => `You’re in${first ? `, ${first}` : ""}.`,
    confirmSub: "Book your 30-minute call. Once you’ve booked, we’ll tell you how to send your 5 creatives.",
  },
  webinarVip: {
    id: "webinarVip",
    paid: true,
    contentName: "Webinar VIP ticket",
    modalTitle: "Confirm your VIP ticket",
    modalSub: "Webinar seat, replay, priority Q&A and your 2027 strategy.",
    submitLabel: "Continue to order",
    confirmTitle: (first) => `You’re VIP${first ? `, ${first}` : ""}.`,
    confirmSub: "Book your 30-minute strategy kickoff now. Your webinar seat and replay are confirmed too.",
    productName: "Webinar VIP ticket + 2027 Creative & Paid Media Strategy",
    orderItems: ["Your 2027 Creative & Paid Media Strategy", "30-minute strategy kickoff call", "Webinar replay", "Priority Q&A"],
    afterLink: { href: "/vip-confirmation", label: "Skip for now, go to my webinar details →" },
  },
};
