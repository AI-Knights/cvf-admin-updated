"use client"
import React from 'react'
import { ToastContainer } from 'react-toastify'

export default function TostMessage({ children }: { children: React.ReactNode }) {
    return (
        <div>
           <ToastContainer></ToastContainer>
            {children}
        </div>
    )
}
