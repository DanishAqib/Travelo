// Contact routing from the client's "Email Setup Requirements" brief. Safe to import on the client.

export const inboxes = {
  drivers: { address: "drivers@traveloservices.com", label: "Driver support" },
  support: { address: "support@traveloservices.com", label: "Passenger enquiries & complaints" },
  info: { address: "info@traveloservices.com", label: "General & business enquiries" },
} as const;

export type Inbox = keyof typeof inboxes;

export const countries = ["United Kingdom", "Malta", "Pakistan"] as const;

export const enquiryTypes = [
  { value: "booking", label: "Booking enquiry", inbox: "support" },
  { value: "account", label: "Account enquiry", inbox: "support" },
  { value: "payment", label: "Payment or refund", inbox: "support" },
  { value: "lost-property", label: "Lost property", inbox: "support" },
  { value: "complaint", label: "Complaint", inbox: "support" },
  { value: "driver", label: "Driver support or applications", inbox: "drivers" },
  { value: "business", label: "Business or corporate account", inbox: "info" },
  { value: "general", label: "General enquiry", inbox: "info" },
] as const satisfies readonly { value: string; label: string; inbox: Inbox }[];

export type EnquiryType = (typeof enquiryTypes)[number]["value"];

/** mailto: link that pre-fills the details the brief asks people to include. */
export function mailtoWithDetails(inbox: Inbox) {
  const subject = `[Country] ${inboxes[inbox].label}`;
  const body = "Country (UK, Malta or Pakistan):\nBooking / reference number (if applicable):\n\nMessage:\n";
  return `mailto:${inboxes[inbox].address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
