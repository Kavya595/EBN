export default function LocationMap() {
  return (
    <div className="relative rounded-2xl overflow-hidden aspect-video mt-2 border border-navy/10 shadow-lux-sm">
      <iframe
        title="EBN Infra office location map"
        src="https://www.google.com/maps?q=2nd+Floor,+Guduru+N+Reddy+Building,+opp.+Reliance+Trends,+Hill+Colony,+Phase+I,+Vanasthalipuram,+Hyderabad,+Telangana&output=embed"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
}
