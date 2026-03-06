import { Product } from "@/lib/types/product";

type Props = {
  product: Product;
};

export default function ProductSpecs({ product }: Props) {
  const {
    brand,
    code,
    gender,
    caseDiameter,
    caseMaterial,
    caseShape,
    glassMaterial,
    bandDetails,
    mechanism,
    waterResistance,
  } = product;

  const genderName = gender === "man" ? "masculin" : "feminin";

  const info = [
    { label: "Brand", value: brand },
    { label: "Cod", value: code },
    {
      label: "Gen",
      value: `${genderName.slice(0, 1).toUpperCase()}${genderName.slice(1)}`,
    },
    { label: "Diametru carcasă", value: caseDiameter },
    { label: "Material carcasă", value: caseMaterial },
    { label: "Formă carcasă", value: caseShape },
    { label: "Material sticlă", value: glassMaterial },
    { label: "Material curea", value: bandDetails },
    { label: "Mecanism", value: mechanism },
    { label: "Rezistență la apă", value: waterResistance },
  ];

  return (
    <ul className="flex flex-col gap-2 list-disc marker:text-xl mb-2 pl-6">
      {info.map(
        ({ label, value }) =>
          !!value && (
            <li key={label}>
              <span className="font-semibold">{label}:</span> {value}
            </li>
          ),
      )}
    </ul>
  );
}
