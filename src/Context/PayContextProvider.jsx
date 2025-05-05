import React from 'react';
import { PayContext } from './PayContext';

const PayContextProvider = ({children}) => {
    const myName="Tanmay"
 const information ={
    myName
 }
    return <PayContext value={information}>{children}</PayContext>
};

export default PayContextProvider;