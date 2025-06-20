import { testimonials } from "../data/Jobs";

export default function Testimonials() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4">
      {testimonials.map((t, index) => (
        <div key={index} className="contents">
          {t.align === "left" ? (
            <>
              <div className="flex">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full object-cover"
                />
              </div>
              <QuoteBox
                quote={t.quote}
                name={t.name}
                role={t.role}
                side="left"
              />
            </>
          ) : (
            <>
              <QuoteBox
                quote={t.quote}
                name={t.name}
                role={t.role}
                side="right"
              />
              <div className="flex">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full object-cover"
                />
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

function QuoteBox({
  quote,
  name,
  role,
  side,
}: {
  quote: string;
  name: string;
  role: string;
  side: "left" | "right";
}) {
  const beforeStyle =
    side === "left"
      ? "before:left-0 before:border-r-gray-50"
      : "before:right-0 before:border-l-gray-50";

  return (
    <div className={`bg-gray-50 p-8 flex items-center relative`}>
      <div
        className={`before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:border-[20px] before:border-transparent ${beforeStyle}`}
      >
        <div>
          <p className="italic text-gray-700 mb-2">"{quote}"</p>
          <p className="text-gray-800 font-semibold">
            {name}, <span className="font-normal">{role}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
