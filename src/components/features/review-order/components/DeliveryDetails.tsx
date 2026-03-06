const productFeatures = ["Livrare gratuită", "Garanție 2 ani"];

export default function DeliveryDetails() {
  return (
    <div className="px-4 sm:px-8 lg:pr-0 2xl:pl-0 flex xxs:items-center flex-col xxs:flex-row gap-4 text-white font-medium uppercase">
      {productFeatures.map((feature) => (
        <p
          key={feature}
          className="bg-section-gradient py-2 px-4 xs:px-8 rounded-4xl w-full text-center xxs:text-left xxs:w-auto text-nowrap"
        >
          {feature}
        </p>
      ))}
    </div>
  );
}
