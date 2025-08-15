// Global type definitions for the application

export type RepairStatus = 
  | 'PENDING'
  | 'IN_PROGRESS'
  | 'WAITING_PARTS'
  | 'WAITING_APPROVAL'
  | 'COMPLETED'
  | 'DELIVERED'
  | 'CANCELLED'

export type PaymentMethod = 
  | 'CASH'
  | 'TRANSFER'
  | 'CREDIT_CARD'
  | 'QR_CODE'

export type CertificateType = 
  | 'REPAIR_COMPLETION'
  | 'SAFETY_CHECK'
  | 'QUALITY_ASSURANCE'
  | 'CALIBRATION'

export interface CustomerData {
  id?: string
  name: string
  phone: string
  email?: string
  address?: string
  createdAt?: Date
  updatedAt?: Date
}

export interface DeviceData {
  id?: string
  brand: string
  model: string
  serialNumber?: string
  deviceType: string
  createdAt?: Date
  updatedAt?: Date
}

export interface RepairData {
  id?: string
  customerId: string
  deviceId: string
  problemDescription: string
  diagnosis?: string
  solution?: string
  status: RepairStatus
  estimatedCost?: number
  actualCost?: number
  laborCost?: number
  partsCost?: number
  warranty?: number
  createdAt?: Date
  updatedAt?: Date
  completedAt?: Date
  customer?: CustomerData
  device?: DeviceData
}

export interface PartData {
  id?: string
  name: string
  partNumber?: string
  description?: string
  unitPrice: number
  stockQuantity: number
  createdAt?: Date
  updatedAt?: Date
}

export interface PaymentData {
  id?: string
  repairId: string
  amount: number
  paymentMethod: PaymentMethod
  paymentDate: Date
  receiptNumber: string
  notes?: string
}

export interface WarrantyData {
  id?: string
  repairId: string
  warrantyNumber: string
  startDate: Date
  endDate: Date
  description: string
  terms?: string
  isActive: boolean
}

export interface CertificateData {
  id?: string
  repairId: string
  certificateType: CertificateType
  certificateNumber: string
  issueDate: Date
  description: string
  notes?: string
}

// Form data interfaces
export interface NewRepairFormData {
  customerName: string
  customerPhone: string
  customerEmail: string
  customerAddress: string
  deviceBrand: string
  deviceModel: string
  deviceType: string
  serialNumber: string
  problemDescription: string
  estimatedCost: string
  warranty: string
}

// API Response types
export interface ApiResponse<T = any> {
  data?: T
  error?: string
  message?: string
}

// Status badge color mapping
export const statusColors: Record<RepairStatus, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  IN_PROGRESS: 'bg-blue-100 text-blue-800',
  WAITING_PARTS: 'bg-orange-100 text-orange-800',
  WAITING_APPROVAL: 'bg-purple-100 text-purple-800',
  COMPLETED: 'bg-green-100 text-green-800',
  DELIVERED: 'bg-gray-100 text-gray-800',
  CANCELLED: 'bg-red-100 text-red-800',
}

// Status labels in Thai
export const statusLabels: Record<RepairStatus, string> = {
  PENDING: 'รอดำเนินการ',
  IN_PROGRESS: 'กำลังซ่อม',
  WAITING_PARTS: 'รออะไหล่',
  WAITING_APPROVAL: 'รออนุมัติ',
  COMPLETED: 'เสร็จสิ้น',
  DELIVERED: 'ส่งมอบแล้ว',
  CANCELLED: 'ยกเลิก',
}

// Payment method labels in Thai
export const paymentMethodLabels: Record<PaymentMethod, string> = {
  CASH: 'เงินสด',
  TRANSFER: 'โอนเงิน',
  CREDIT_CARD: 'บัตรเครดิต',
  QR_CODE: 'QR Code',
}

// Certificate type labels in Thai
export const certificateTypeLabels: Record<CertificateType, string> = {
  REPAIR_COMPLETION: 'ใบรับรองการซ่อม',
  SAFETY_CHECK: 'ใบรับรองความปลอดภัย',
  QUALITY_ASSURANCE: 'ใบรับรองคุณภาพ',
  CALIBRATION: 'ใบรับรองการสอบเทียบ',
}
