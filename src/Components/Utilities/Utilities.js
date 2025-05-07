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
const getPaidBill=()=>{
  const addedPaidBill=localStorage.getItem('paidBillList')
  if(addedPaidBill){
    return JSON.parse(addedPaidBill)
  }
  else {
    return [];
  }
}
const addedPaidBillList= (transiction)=>{
  const addedPaidBill=getPaidBill('paidBillList')
  addedPaidBill.push(transiction)
  localStorage.setItem("paidBillList",JSON.stringify(addedPaidBill))
}

export { getPaid, addedBillInLocal,getPaidBill,addedPaidBillList };
