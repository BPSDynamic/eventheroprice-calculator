'use client'

import { useState, useEffect } from 'react'
import { PricingOption } from '@/types/pricing'
import { useHydration } from '@/hooks/useHydration'

export default function PricingCalculator() {
  const [ticketCost, setTicketCost] = useState<number>(0)
  const [results, setResults] = useState<any>(null)
  const [showResults, setShowResults] = useState(false)
  const isHydrated = useHydration()

  const calculatePrice = () => {
    if (!ticketCost || ticketCost <= 0) {
      alert('Please enter a valid ticket cost')
      return
    }

    // Target revenue after all fees (cost + ZAR 15 profit)
    const targetRevenue = ticketCost + 15
    
    // Calculate exact selling price needed
    const exactSellingPrice = (targetRevenue + 1.15) / 0.96665
    const calculatedPrice = Math.ceil(exactSellingPrice)
    
    // Generate psychological pricing options
    const basePrice = Math.floor(exactSellingPrice)
    const psychOptions: PricingOption[] = []
    
    // Generate psychological pricing options - ALL MUST GIVE ZAR 15+ PROFIT
    const minAllowablePrice = exactSellingPrice // Never go below this
    
    // South African preferred price points
    const preferredPrices = [50, 75, 100, 120, 130, 140, 150, 175, 200, 220, 250, 280, 300, 320, 350, 380, 400, 420, 450, 480, 500, 550, 600, 650, 700, 750, 800, 850, 900, 950, 1000, 1200, 1500, 2000]
    
    // Find preferred prices that meet our profit requirement
    preferredPrices.forEach(price => {
      if (price >= minAllowablePrice && calculateActualProfit(ticketCost, price) >= 15) {
        let priceType: string, reason: string
        
        if (price % 100 === 0) {
          priceType = "Perfect Round"
          reason = "Feels premium & clean"
        } else if (price % 50 === 0) {
          priceType = "Half-Century"
          reason = "Familiar & comfortable"
        } else if ([120, 130, 140, 220, 280, 320, 380, 420, 480, 650, 750, 850, 950].includes(price)) {
          priceType = "SA Favorite"
          reason = "Popular SA price point"
        } else {
          priceType = "Round Number"
          reason = "Clean & trustworthy"
        }
        
        psychOptions.push({
          price: price,
          type: priceType,
          reason: reason
        })
      }
    })
    
    // Fallback: If no preferred prices work, use calculated minimum
    if (psychOptions.length === 0) {
      psychOptions.push({
        price: calculatedPrice,
        type: "Minimum Price",
        reason: "Exact ZAR 15+ profit"
      })
    }
    
    // Limit to top 4 options to avoid overwhelming the user
    const limitedOptions = psychOptions.slice(0, 4)
    
    // Remove duplicates and sort
    const uniqueOptions = limitedOptions.filter((option, index, self) => 
      index === self.findIndex(o => o.price === option.price)
    ).sort((a, b) => a.price - b.price)
    
    // Recommended option is the lowest preferred price that meets criteria
    const recommendedOption = uniqueOptions[0]
    
    // Calculate fee for calculated price
    const calculatedFee = (calculatedPrice * 0.029 + 1) * 1.15

    setResults({
      cost: ticketCost,
      targetRevenue,
      calculatedPrice,
      calculatedFee,
      uniqueOptions,
      recommendedOption
    })
    
    setShowResults(true)
  }

  const calculateActualProfit = (cost: number, sellingPrice: number) => {
    const actualFee = (sellingPrice * 0.029 + 1) * 1.15
    const actualRevenue = sellingPrice - actualFee
    return actualRevenue - cost
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      calculatePrice()
    }
  }

  useEffect(() => {
    // Only set the initial value after hydration to prevent mismatch
    if (isHydrated) {
      setTicketCost(150)
    }
  }, [isHydrated])

  // Don't render until hydrated to prevent mismatch
  if (!isHydrated) {
    return null
  }

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="gradient-header text-white p-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">🎫 ZAR 15 Profit Pricing Model</h1>
        <p className="text-lg opacity-90">Calculate exact ticket prices to guarantee ZAR 15 profit per transaction</p>
      </div>

      {/* Content */}
      <div className="p-8 md:p-10">
        {/* Input Section */}
        <div className="bg-primary-50 p-8 rounded-xl border-2 border-primary-100 mb-8">
          <div className="mb-6">
            <label htmlFor="ticketCost" className="block font-semibold text-primary-700 text-lg mb-2">
              Enter Your Ticket Cost (ZAR):
            </label>
            <input
              type="number"
              id="ticketCost"
              value={ticketCost}
              onChange={(e) => setTicketCost(parseFloat(e.target.value) || 0)}
              onKeyPress={handleKeyPress}
              placeholder="e.g., 150, 250, 350"
              min="1"
              step="0.01"
              className="w-full p-4 border-2 border-gray-300 rounded-lg text-lg transition-all duration-300 input-focus"
            />
          </div>
          <button
            onClick={calculatePrice}
            className="gradient-button text-white border-none py-4 px-8 rounded-lg text-lg font-semibold cursor-pointer transition-all duration-300 button-hover w-full"
          >
            Calculate Selling Price
          </button>
        </div>

        {/* Results Section */}
        {showResults && results && (
          <div className="gradient-results p-8 rounded-xl border-2 border-primary-500 mt-6">
            <h2 className="text-primary-700 text-3xl font-bold mb-6 text-center">💰 Pricing Results</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center py-4 border-b border-gray-300">
                <span className="font-semibold text-primary-700 text-lg">Your Cost:</span>
                <span className="font-bold text-primary-500 text-lg">ZAR {results.cost.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between items-center py-4 border-b border-gray-300">
                <span className="font-semibold text-primary-700 text-lg">Target Profit:</span>
                <span className="font-bold text-primary-500 text-lg">ZAR 15.00</span>
              </div>
              
              <div className="flex justify-between items-center py-4 border-b border-gray-300">
                <span className="font-semibold text-primary-700 text-lg">Revenue Needed After Fees:</span>
                <span className="font-bold text-primary-500 text-lg">ZAR {results.targetRevenue.toFixed(2)}</span>
              </div>
            </div>

            {/* Fee Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white p-5 rounded-lg border border-gray-300 text-center">
                <h4 className="text-danger-500 font-semibold mb-2">Payment Fee Rate</h4>
                <div className="text-2xl font-bold text-primary-700">3.835%</div>
                <small className="text-gray-600">(2.9% + ZAR 1.15 inc VAT)</small>
              </div>
              <div className="bg-white p-5 rounded-lg border border-gray-300 text-center">
                <h4 className="text-danger-500 font-semibold mb-2">Total Fee Amount</h4>
                <div className="text-2xl font-bold text-primary-700">ZAR {results.calculatedFee.toFixed(2)}</div>
              </div>
            </div>

            <div className="flex justify-between items-center py-4 border-b border-gray-300 mb-6">
              <span className="font-semibold text-primary-700 text-lg">📊 Calculated Price:</span>
              <span className="font-bold text-primary-500 text-lg">ZAR {results.calculatedPrice}</span>
            </div>

            {/* Psychological Pricing Options */}
            <div className="mt-6">
              <h3 className="text-primary-700 text-2xl font-bold mb-4 text-center">🧠 Psychological Pricing Options</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {results.uniqueOptions.map((option: PricingOption, index: number) => {
                  const actualProfit = calculateActualProfit(results.cost, option.price)
                  const isRecommended = option.price === results.recommendedOption.price
                  
                  return (
                    <div
                      key={index}
                      className={`bg-white border-2 rounded-xl p-4 text-center cursor-pointer transition-all duration-300 pricing-option-hover ${
                        isRecommended ? 'border-success-500 bg-gradient-to-br from-green-50 to-green-100 relative' : 'border-gray-300'
                      }`}
                    >
                      {isRecommended && (
                        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-success-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                          👑 BEST
                        </div>
                      )}
                      <div className="text-sm text-gray-600 font-semibold mb-2">{option.type}</div>
                      <div className="text-2xl font-bold text-primary-700 mb-2">ZAR {option.price}</div>
                      <div className="text-sm text-success-500 font-semibold mb-2">
                        Profit: ZAR {actualProfit.toFixed(2)}
                      </div>
                      <div className="text-xs text-gray-500">
                        {option.reason}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Recommended Price */}
            <div className="gradient-recommended text-white p-6 rounded-xl text-center">
              <div className="text-xl font-semibold mb-2">🎯 RECOMMENDED PRICE:</div>
              <div className="text-3xl font-bold">ZAR {results.recommendedOption.price}</div>
            </div>
          </div>
        )}

        {/* Formula Section */}
        <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-warning-500 mt-8">
          <h3 className="text-warning-600 text-xl font-bold mb-3">🧮 How It Works</h3>
          <div className="bg-white p-3 rounded border border-gray-300 font-mono text-sm mb-3">
            All prices guarantee ZAR 15+ profit | Never less than ZAR 15
          </div>
          <div className="text-sm text-gray-600 space-y-1">
            <div><strong>Fee Structure:</strong> 2.9% + ZAR 1 + 15% VAT = 3.335% + ZAR 1.15 total</div>
            <div><strong>Pricing Strategy:</strong> Uses familiar SA price points (R100, R120, R150, R175, R250, etc.)</div>
            <div><strong>Profit Guarantee:</strong> Every price option ensures minimum ZAR 15.00 profit</div>
          </div>
        </div>
      </div>
    </div>
  )
}
