"use client";
import AuthProvider from "@/components/partials/provider/AuthProvider";
import ProfileDropDown from "./ProfileDropDown";
import React from "react";
import TanstackProvider from "@/components/partials/provider/TanstackProvider";

function ProfileLayout( {children} ) {
  return (
    <TanstackProvider>
      <AuthProvider>
        
       
       {children}
       
      </AuthProvider>
    </TanstackProvider>
  );
}

export default ProfileLayout;
