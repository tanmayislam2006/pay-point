import React, { useEffect, useState } from "react";
import { PayContext } from "./PayContext";

import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import auth from "../Firebase/firebase.init";
const googleProvider = new GoogleAuthProvider();
const PayContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [balance, setBalance] = useState(10000);
  const [paid, setPaid] = useState([]);
  const [total, setTotal] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("City Bank");
  const googleLogin = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };
  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };
  const loginUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };
  const logoutUser = () => {
    setLoading(true);
    signOut(auth);
  };
  const updateUser = (updateData) => {
    return updateProfile(auth.currentUser, updateData);
  };
  useEffect(() => {
    const userDetails = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => {
      userDetails();
    };
  }, []);
  const information = {
    googleLogin,
    createUser,
    loginUser,
    user,
    setUser,
    logoutUser,
    loading,
    error,
    setError,
    balance,
    setBalance,
    paid,
    setPaid,
    updateUser,
    total,
    setTotal,
    paymentMethod,
    setPaymentMethod,
  };
  return <PayContext value={information}>{children}</PayContext>;
};

export default PayContextProvider;
