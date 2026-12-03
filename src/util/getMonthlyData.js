// 그 달 1일 0시 이상, 다음 달 1일 0시 미만 (말일 23:59:59.999까지 포함)
export const getMonthlyData = (pivotDate, data) => {
  const beginTime = new Date(pivotDate.getFullYear(), pivotDate.getMonth(), 1).getTime();
  const endTime = new Date(pivotDate.getFullYear(), pivotDate.getMonth() + 1, 1).getTime();

  return data.filter(
    (item) => beginTime <= item.createdDate && item.createdDate < endTime,
  );
};
