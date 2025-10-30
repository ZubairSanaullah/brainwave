import { check } from "../assets";
import { pricing } from "../constants";
import Button from "./Button";

// Theme colors for text, glow, and border gradient
const colors = [
  {
    text: "text-color-1",
    glow: "shadow-[0_0_25px_var(--color-color-1)]",
    border: "from-color-1/80 to-color-3/80",
    solidBorder: "border-color-1/40",
  },
  {
    text: "text-color-2",
    glow: "shadow-[0_0_25px_var(--color-color-2)]",
    border: "from-color-2/80 to-color-6/80",
    solidBorder: "border-color-2/40",
  },
  {
    text: "text-color-3",
    glow: "shadow-[0_0_25px_var(--color-color-3)]",
    border: "from-color-3/80 to-color-1/80",
    solidBorder: "border-color-3/40",
  },
];

const PricingList = () => {
  return (
    <div className="flex gap-[1rem] max-lg:flex-wrap justify-center">
      {pricing.map((item, index) => {
        const color = colors[index % colors.length];
        return (
          <div
            key={item.id}
            className={`
              group relative w-[19rem] max-lg:w-full h-full px-6 py-10
              bg-n-8 border ${color.solidBorder} rounded-[2rem]
              lg:w-auto
              transition-all duration-700 ease-out
              hover:-translate-y-3 hover:scale-[1.02]
              hover:${color.glow}
              before:content-[''] before:absolute before:inset-0 before:rounded-[2rem]
              before:p-[2px] before:bg-gradient-to-r ${color.border}
              before:-z-10 before:opacity-75
              after:content-[''] after:absolute after:inset-0 after:rounded-[2rem]
              after:bg-n-8 after:-z-10
              hover:before:opacity-100 hover:before:blur-[6px]
            `}
          >
            {/* Title */}
            <h4
              className={`h4 mb-4 transition-colors duration-500 ${color.text} group-hover:text-color-5`}
            >
              {item.title}
            </h4>

            {/* Description */}
            <p className="body-2 min-h-[4rem] mb-3 text-n-3 transition-colors duration-300 group-hover:text-n-1/80">
              {item.description}
            </p>

            {/* Price Section */}
            <div className="flex items-center h-[5.5rem] mb-6">
              {item.price && (
                <>
                  <div className={`h3 ${color.text} transition-colors duration-500`}>$</div>
                  <div className="text-[5.5rem] leading-none font-bold text-n-1 transition-transform duration-700 group-hover:scale-110">
                    {item.price}
                  </div>
                </>
              )}
            </div>

            {/* Button */}
            <Button
              className={`w-full mb-6 transition-transform duration-500 group-hover:scale-105 group-hover:shadow-[0_0_20px_var(--color-color-5)]`}
              href={item.price ? "/pricing" : "mailto:zubairsanaullah1122@gmail.com"}
              white={!!item.price}
            >
              {item.price ? "Get Started" : "Contact Us"}
            </Button>

            {/* Features */}
            <ul>
              {item.features.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-start py-5 border-t border-n-6 transition-all duration-500 group-hover:border-color-1/50"
                >
                  <img src={check} width={24} height={24} alt="Check" />
                  <p className="body-2 ml-4 text-n-2">{feature}</p>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
};

export default PricingList;
