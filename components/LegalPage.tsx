import PageHero from "./PageHero";
import SectionDecor from "./SectionDecor";

// Verbatim from the live privacy-policy.php / terms-conditions.php (both pages currently share
// this text, which appears to be template copy) — replace with the client's real policies.
const sections = [
  {
    title: "Booking Amount And Final Payment",
    items: [
      "We require a minimum deposit as booking amounts as per the below chart per person at the time of booking.",
      "Your service provider will require amounts towards the bookings which amounts are nonrefundable, non-transferable and interest free amounts.",
      "Final payment for the relevant booking is required no later than 6 weeks prior to departure unless otherwise stated on your invoice.",
      "Some airfares or services must be paid in full at the time of booking.",
    ],
  },
  {
    title: "Foreign Exchange",
    items: [
      "Foreign Exchange utilization for the purpose of Land arrangements/ self use will be done from the individual BTQ Quota only.",
      "Payments will be accepted in accordance with the rules and regulations laid down by Reserve Bank of India.",
      "You shall be required to provide such KYC documents as may be requested by Travel Tours at the time of booking/ receiving the booking amounts.",
    ],
  },
  {
    title: "Booking Amendments",
    items: [
      "If you wish to transfer from one trip to another or transfer your booking to a third party you must notify us at least 40 days prior to the departure date.",
      "No charges are applied.",
    ],
  },
];

export default function LegalPage({ title }: { title: string }) {
  return (
    <>
      <PageHero title={title} />
      <section className="section relative isolate overflow-clip">
        <SectionDecor variant="both" />
        <div className="container-x max-w-3xl">
          <div className="prose-swatma">
            {sections.map((s) => (
              <div key={s.title}>
                <h2>{s.title}</h2>
                <ul>
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="mt-10 rounded-2xl bg-sage-50 p-5 text-[0.95rem]">
              <strong>Note:</strong> This is only a quotation. No booking is made yet. The costing may differ as per availability.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
