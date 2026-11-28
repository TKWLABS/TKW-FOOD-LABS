export interface ChefSpecialtyDish {
  id: string;
  title: string;
  price: number;
  description: string;
  serves: number;
  imageUrl?: string;
  leadTimeDays: number;
}

export interface ChefProfile {
  id: string;
  name: string;
  brandName: string;
  avatar: string;
  area: string;
  postcodePrefix: string;
  cuisineTags: string[];
  bio: string;
  hygieneRating: 1 | 2 | 3 | 4 | 5;
  councilRegistrationNo: string;
  councilName: string;
  hygieneCertificateExpiry: string;
  allergenDisclaimersSigned: boolean;
  insuranceVerified: boolean;
  weeklySlotCapacity: number;
  bookedSlotsThisWeek: number;
  isAcceptingOrders: boolean;
  priceRange: string;
  specialtyDishes: ChefSpecialtyDish[];
}

export interface OrderSpecSheet {
  orderTicketId: string;
  createdAt: string;
  eventDate: string;
  deliveryTimeWindow: string;
  fulfillmentType: 'Kitchen Collection' | 'Local Delivery';
  postcodeOrAddress: string;
  portionCount: number;
  foodDescription: string;
  themeNotes: string;
  declaredAllergies: string[];
  financials: {
    totalQuote: number;
    escrowDeposit50Pct: number;
    balanceDueOnHandover: number;
    platformFeePct: number;
  };
  kitchenPrepChecklist: string[];
  allergenSafetySignoff: boolean;
  structuredJsonPayload: Record<string, any>;
}

export interface MicroCateringOrder {
  id: string;
  buyerName: string;
  buyerContact: string;
  rawRequestPrompt: string;
  targetCategory: string;
  portionCount: number;
  targetDate: string;
  budgetBudgetPounds: number;
  status: 'Inquiry' | 'Matching' | 'Chef Pending' | 'Escrow Deposit Paid' | 'Baking / Prepping' | 'Ready for Collection' | 'Completed';
  matchedChefId: string;
  specSheet: OrderSpecSheet;
  escrowDepositLocked: boolean;
  chefAccepted: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot' | 'chef';
  text: string;
  timestamp: string;
  quickReplies?: string[];
  specSheetPreview?: Partial<OrderSpecSheet>;
  paymentAction?: {
    depositAmount: number;
    totalAmount: number;
  };
}
