export interface Overview {
  companyName: string
  year: number
  totalEmissions: number
  intensityPerEmployee: number
  intensityPerRevenue: number
  revenueMillions: number
  employees: number
  dataQuality: number       
  updatedAt: Date          
}

export interface Scope {
  code: string              
  label: string            
  emissions: number
  pct: number              
}

export interface Category {
  code: string
  label: string           
  emissions: number
}

export interface TrendPoint {
  month: string            
  emissions: number
}

export interface Site {
  id: string
  name: string
  countryCode: string
  flag: string              
  emissions: number
  employees: number
  intensityPerHead: string  
  sharePct: string     
}   