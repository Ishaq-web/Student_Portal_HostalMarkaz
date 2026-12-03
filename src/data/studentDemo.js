export const AUTH_STORAGE_KEY = 'hostel-markaz-student-auth'
export const COMPLAINTS_STORAGE_KEY = 'hostel-markaz-student-complaints'
export const SETTINGS_STORAGE_KEY = 'hostel-markaz-student-settings'
export const NOTIFICATIONS_STORAGE_KEY = 'hostel-markaz-student-notifications'
export const PAYMENTS_STORAGE_KEY = 'hostel-markaz-student-payments'
export const PROFILE_OVERRIDES_STORAGE_KEY = 'hostel-markaz-student-profile-overrides-v1'
export const CONTACT_REQUESTS_STORAGE_KEY = 'hostel-markaz-student-contact-requests'

export const CONTACT_REQUEST_CATEGORIES = [
  'Fee Related',
  'Room Related',
  'Maintenance',
  'Noise/Disturbance Complaint',
  'Personal Issue',
  'General Inquiry',
  'Other',
]

export const CONTACT_REQUEST_STATUSES = ['Pending', 'In Progress', 'Resolved', 'Rejected']


/** Demo-only credentials. Replace with real API auth later. */
export const DEMO_ACCOUNTS = [
  {
    studentId: 'HM-STU-001',
    password: 'student123',
    mustChangePassword: false,
    profile: {
      id: 'stu-001',
      fullName: 'Ahmed Khan',
      fatherName: 'Imran Khan',
      gender: 'Male',
      dateOfBirth: '2003-04-12',
      cnic: '17301-1234567-1',
      email: 'ahmed.khan@email.com',
      phone: '0300-1112233',
      permanentAddress: 'House 12, University Town',
      city: 'Peshawar',
      guardianName: 'Imran Khan',
      relationship: 'Father',
      guardianPhone: '0301-4455667',
      institution: 'University of Peshawar',
      department: 'Computer Science',
      degree: 'BS CS',
      registrationNumber: 'CS-2022-045',
      academicSession: '2022-2026',
      admissionDate: '2025-08-03',
      profilePicture: '',
      hostelName: 'Sunrise Hostel',
      hostelCity: 'Peshawar',
      roomNumber: 'A-204',
      bedNumber: 'B1',
      roomType: 'Shared Room',
      allocationDate: '2025-08-03',
      monthlyFee: 12000,
      securityDeposit: 10000,
      totalPaid: 34000,
      remainingBalance: 0,
      feeStatus: 'Paid',
      paymentDueDate: '2026-04-05',
    },
  },
  {
    studentId: 'HM-STU-004',
    // Temporary password issued at admission — must change on first login (demo).
    password: 'Temp@123',
    mustChangePassword: true,
    profile: {
      id: 'stu-004',
      fullName: 'Fatima Noor',
      fatherName: 'Noor Muhammad',
      gender: 'Female',
      dateOfBirth: '2005-01-18',
      cnic: '17301-5544332-4',
      email: 'fatima.noor@email.com',
      phone: '0315-7778899',
      permanentAddress: 'Hayatabad Phase 3',
      city: 'Peshawar',
      guardianName: 'Noor Muhammad',
      relationship: 'Father',
      guardianPhone: '0316-1122334',
      institution: 'IMSciences',
      department: 'Finance',
      degree: 'BS Finance',
      registrationNumber: 'FIN-2024-019',
      academicSession: '2024-2028',
      admissionDate: '2026-03-14',
      profilePicture: '',
      hostelName: 'Sunrise Hostel',
      hostelCity: 'Peshawar',
      roomNumber: 'A-101',
      bedNumber: 'B2',
      roomType: 'Shared Room',
      allocationDate: '2026-03-14',
      monthlyFee: 9800,
      securityDeposit: 7000,
      totalPaid: 5000,
      remainingBalance: 11800,
      feeStatus: 'Partial',
      paymentDueDate: '2026-04-08',
    },
  },
]

export const DEMO_PAYMENTS = {
  'stu-001': [
    {
      id: 'pay-001',
      receiptNo: 'HM-PAY-001',
      amount: 22000,
      date: '2026-03-06',
      method: 'Bank Transfer',
      referenceId: 'TRX-884521',
      status: 'Paid',
      notes: 'Monthly fee + security',
    },
    {
      id: 'pay-004',
      receiptNo: 'HM-PAY-004',
      amount: 12000,
      date: '2026-03-28',
      method: 'EasyPaisa',
      referenceId: 'EP-11022',
      status: 'Paid',
      notes: 'Current month fee',
    },
    {
      id: 'pay-007',
      receiptNo: 'HM-PAY-007',
      amount: 12000,
      date: '2026-02-05',
      method: 'Cash',
      referenceId: 'CASH-2041',
      status: 'Paid',
      notes: 'February fee',
    },
    {
      id: 'pay-010',
      receiptNo: 'HM-PAY-010',
      amount: 12000,
      date: '2026-01-04',
      method: 'Bank Transfer',
      referenceId: 'TRX-771204',
      status: 'Paid',
      notes: 'January fee',
    },
    {
      id: 'pay-013',
      receiptNo: 'HM-PAY-013',
      amount: 12000,
      date: '2025-12-05',
      method: 'JazzCash',
      referenceId: 'JC-55012',
      status: 'Paid',
      notes: 'December fee',
    },
  ],
  'stu-004': [
    {
      id: 'pay-002',
      receiptNo: 'HM-PAY-002',
      amount: 5000,
      date: '2026-03-23',
      method: 'JazzCash',
      referenceId: 'JC-99210',
      status: 'Pending',
      notes: 'Partial advance',
    },
    {
      id: 'pay-008',
      receiptNo: 'HM-PAY-008',
      amount: 9800,
      date: '2026-02-10',
      method: 'EasyPaisa',
      referenceId: 'EP-44102',
      status: 'Paid',
      notes: 'February installment',
    },
    {
      id: 'pay-011',
      receiptNo: 'HM-PAY-011',
      amount: 7000,
      date: '2026-03-14',
      method: 'Bank Transfer',
      referenceId: 'TRX-339910',
      status: 'Paid',
      notes: 'Security deposit',
    },
  ],
}

export const DEMO_COMPLAINTS = {
  'stu-001': [
    {
      id: 'cmp-001',
      code: 'HM-CMP-001',
      category: 'Maintenance',
      description: 'AC not cooling properly during night hours.',
      status: 'In Progress',
      submittedAt: '2026-03-27',
      adminResponse: 'Technician has been scheduled for tomorrow.',
    },
    {
      id: 'cmp-003',
      code: 'HM-CMP-003',
      category: 'Internet',
      description: 'Wi-Fi disconnects frequently in the evening.',
      status: 'Resolved',
      submittedAt: '2026-03-19',
      adminResponse: 'Router firmware updated. Please confirm connectivity.',
    },
  ],
  'stu-004': [
    {
      id: 'cmp-002',
      code: 'HM-CMP-002',
      category: 'Cleanliness',
      description: 'Washroom cleaning is delayed on Floor 1.',
      status: 'Pending',
      submittedAt: '2026-03-29',
      adminResponse: '',
    },
  ],
}

export const DEMO_NOTIFICATIONS = {
  'stu-001': [
    {
      id: 'ntf-1',
      title: 'Fee reminder',
      message: 'Your next monthly fee is due on 05 Apr 2026.',
      type: 'fee',
      date: '2026-03-30',
      read: false,
    },
    {
      id: 'ntf-2',
      title: 'Complaint update',
      message: 'Your maintenance complaint is now In Progress.',
      type: 'complaint',
      date: '2026-03-28',
      read: false,
    },
    {
      id: 'ntf-3',
      title: 'Hostel announcement',
      message: 'Water supply maintenance on Friday from 10 AM to 1 PM.',
      type: 'announcement',
      date: '2026-03-26',
      read: true,
    },
  ],
  'stu-004': [
    {
      id: 'ntf-4',
      title: 'Outstanding balance',
      message: 'You have PKR 11,800 remaining. Please clear dues soon.',
      type: 'fee',
      date: '2026-03-30',
      read: false,
    },
    {
      id: 'ntf-5',
      title: 'Complaint received',
      message: 'Your cleanliness complaint has been submitted successfully.',
      type: 'complaint',
      date: '2026-03-29',
      read: true,
    },
  ],
}

export const COMPLAINT_CATEGORIES = [
  'Maintenance',
  'Cleanliness',
  'Noise',
  'Security',
  'Internet',
  'Billing',
  'Other',
]
