export const toggleCheckedValue = (selectedValues: string[], value: string) => {
  return selectedValues.includes(value)
    ? selectedValues.filter((item) => item !== value)
    : [...selectedValues, value];
};
