const getPaid = () => {
  const addedBillList = localStorage.getItem("billpay");
  if (addedBillList) {
    return JSON.parse(addedBillList);
  } else {
    return [];
  }
};
const addedBillInLocal = (id) => {
  const addedBillList = getPaid();
  if (addedBillList.includes(id)) {
    return;
  } else {
    addedBillList.push(id);
  }

  localStorage.setItem("billpay", JSON.stringify(addedBillList));
};

export { getPaid, addedBillInLocal };
