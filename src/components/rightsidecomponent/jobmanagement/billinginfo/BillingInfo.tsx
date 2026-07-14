
import  { useState } from 'react'
import UserBillingInfo from './UserBillingInfo';
import PaymentInfo from './PaymentInfo';



export interface UserBillingType {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  country: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  additionalInfo: string;
}


export interface PaymentInfoType{
  cardNumber: string;
  expiryDate: string;
  cvc: string;
  nameOnCard: string;
  country: string;
  postalCode: string;


}


export default function BillingInfo() {

  const [userBillingInfo, setUserBillingInfo] = useState<UserBillingType>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    country: '',
    address: '',
    city: '',
    state: '',
    zipcode: '',
    additionalInfo: ''
  })


  const [paymentInfo, setPaymentInfo] = useState<PaymentInfoType>({
    cardNumber: '',
    expiryDate: '',
    cvc: '',
    nameOnCard: '',
    country: '',
    postalCode: ''
  })

  console.log(paymentInfo)
  const handlePayment=(paymentInfo:PaymentInfoType)=>{
setPaymentInfo(paymentInfo)
     console.log(userBillingInfo,paymentInfo,"Hr is user info")
  }

  return (
    <div className='md:mx-3 mt-6'>

        <h1 className="text-3xl md:text-5xl font-semibold mb-12">Billing Information</h1>
        <div className='flex flex-col md:flex-row gap-6 max-w-[1306px] mx-auto'>
          <UserBillingInfo userBillingInfo={userBillingInfo} setUserBillingInfo={setUserBillingInfo}/>
          <PaymentInfo handlePayment={handlePayment} />

        </div>


   
    </div>
  )
}