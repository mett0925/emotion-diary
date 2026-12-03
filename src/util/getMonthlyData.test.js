import { expect, test } from "vitest";
import { getMonthlyData } from "./getMonthlyData";

test("그 달의 첫 순간과 마지막 밀리초는 포함하고, 다음 달 첫 순간은 뺀다", () => {
  const at = (...args) => ({ createdDate: new Date(...args).getTime() });
  const first = at(2024, 10, 1, 0, 0, 0, 0);
  const last = at(2024, 10, 30, 23, 59, 59, 999);
  const nextMonth = at(2024, 11, 1, 0, 0, 0, 0);
  const prevMonth = at(2024, 9, 31, 23, 59, 59, 999);

  const result = getMonthlyData(new Date(2024, 10, 15), [first, last, nextMonth, prevMonth]);

  expect(result).toEqual([first, last]);
});
