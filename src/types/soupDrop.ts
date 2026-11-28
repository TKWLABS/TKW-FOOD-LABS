export interface MealKitBoxItem {
  item: string;
  qty: string;
  packaging: string;
}

export interface IngredientFormula {
  ingredient: string;
  qtyPerKitGrams: number;
  unit: string;
  supplierType: 'Organic Farm' | 'Artisan Bakery' | 'Dairy Creamery' | 'Fishmonger / Butcher';
}

export interface MealKitDrop {
  id: string;
  title: string;
  subtitle: string;
  badge: 'Active Drop' | 'Next Week Sneak Peek' | 'Archived Drop';
  priceGbp: number;
  servesDescription: string;
  totalKitCap: number;
  kitsBooked: number;
  cutoffCountdownIso: string;
  cutoffLabel: string;
  dispatchDateLabel: string;
  deliveryDateLabel: string;
  heroImage: string;
  description: string;
  chefNotes: string;
  whatIsInside: MealKitBoxItem[];
  finishingSteps: string[];
  ingredientFormula: IngredientFormula[];
  declaredAllergens: string[];
  status: 'open' | 'sold_out' | 'closed_for_prep';
}

export interface PreOrderBooking {
  id: string;
  dropId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    line1: string;
    city: string;
    ukPostcode: string;
  };
  quantityKits: number;
  totalGbp: number;
  paymentMethod: 'PayPal 1-Click Express' | 'Card / Apple Pay';
  paypalTransactionId: string;
  bookingTimestamp: string;
  dhlTrackingNumber: string;
  dhlCourierStatus: 'Manifest Created' | 'Collected from Kitchen' | 'In Sorting Hub (Birmingham)' | 'Out for Delivery on Van' | 'Delivered to Door';
  temperatureCompliance: string;
}

export interface DhlZoneLookupResult {
  postcode: string;
  valid: boolean;
  zone: 'UK Mainland Next Day Guaranteed' | 'Highlands & Islands Surcharge' | 'Unsupported Offshore';
  nextDayEligible: boolean;
  transitHours: number;
  serviceCode: string;
  thermalAdvice: string;
}
