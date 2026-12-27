/** Iz naziva izdvaja ono što ide krupno: "7 dana" ili "VIP". */
export const splitTitle = (title: string) => {
  const duration = title.match(/(\d+)\s*(\S+)/);
  if (duration) {
    return {
      label: title.slice(0, duration.index).trim(),
      mark: duration[1],
      unit: duration[2],
      days: Number(duration[1]),
    };
  }
  const [mark, ...rest] = title.split(" ");
  const label = rest.join(" ");
  return { label: label.charAt(0).toUpperCase() + label.slice(1), mark, unit: "", days: 0 };
};

/** Cena po danu, samo za pakete koji u nazivu imaju trajanje. */
export const pricePerDay = (price: string, days: number) => {
  const amount = Number(price.replace(/[^\d,.]/g, "").replace(",", "."));
  if (!days || !amount) return null;
  return `${(amount / days).toFixed(2).replace(".", ",")} € po danu`;
};