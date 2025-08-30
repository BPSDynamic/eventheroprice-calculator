'use client'

import { useState, useEffect } from 'react'
import PricingCalculator from '@/components/PricingCalculator'
import ClientOnly from '@/components/ClientOnly'

export default function Home() {
  return (
    <div className="min-h-screen p-5">
      <div className="max-w-4xl mx-auto">
        <ClientOnly fallback={
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="gradient-header text-white p-8 text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-3">🎫 ZAR 15 Profit Pricing Model</h1>
              <p className="text-lg opacity-90">Calculate exact ticket prices to guarantee ZAR 15 profit per transaction</p>
            </div>
            <div className="p-8 md:p-10">
              <div className="bg-primary-50 p-8 rounded-xl border-2 border-primary-100 mb-8">
                <div className="animate-pulse">
                  <div className="h-6 bg-gray-300 rounded mb-4"></div>
                  <div className="h-12 bg-gray-300 rounded mb-4"></div>
                  <div className="h-12 bg-gray-300 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        }>
          <PricingCalculator />
        </ClientOnly>
      </div>
    </div>
  )
}
