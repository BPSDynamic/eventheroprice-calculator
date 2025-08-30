export interface PricingOption {
  price: number
  type: string
  reason: string
}

export interface PricingResults {
  cost: number
  targetRevenue: number
  calculatedPrice: number
  calculatedFee: number
  uniqueOptions: PricingOption[]
  recommendedOption: PricingOption
}
