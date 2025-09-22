export function simpleSort(arr: number[], order: "asc" | "desc" = "asc"): number[] {
  const sortedArr = [...arr];

  for (let i = 0; i < sortedArr.length - 1; i++) {
    for (let j = i + 1; j < sortedArr.length; j++) {
      let valueI = sortedArr[i];
      let valueJ = sortedArr[j];
      if (valueI != undefined && valueJ != undefined) {
        const ordered = order === "asc" ? valueI > valueJ : valueI < valueJ;
        if (ordered) {
          sortedArr[i] = valueJ;
          sortedArr[j] = valueI;
        }
      }
    }
  }
  return sortedArr;
}
