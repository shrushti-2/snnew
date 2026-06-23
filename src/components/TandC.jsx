import React from 'react'

const TandC = ({ dark }) => {
  return (
    <section id="terms" className={`py-16 px-4 md:px-8 transition-colors duration-300 ${dark ? "bg-black" : "bg-gray-100"}`}>
      <div className={`max-w-6xl mx-auto rounded-xl shadow-md p-8 transition-colors duration-300 ${dark ? "bg-blue-900 text-white border border-gray-700" : "bg-white text-gray-700"}`}>
        <h2 className={`text-3xl font-bold text-center mb-5 ${dark ? "text-white" : "text-black"}`}>
          Terms & Conditions
        </h2>

        <div className={`space-y-8 ${dark ? "text-gray-200" : "text-gray-700"}`}>
          <div>
            <h3 className="text-xl font-semibold mb-3">1. Charges</h3>
            <p>
              The Customer shall pay the installation and subscription charges
              applicable to the selected service plan offered by SPECIFIC NET PVT.
              LTD. at the time of service activation.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">2. Payment Terms</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>All fees are payable in advance and are non-refundable once paid.</li>
              <li>Invoices are due upon issuance.</li>
              <li>
                The Customer agrees to pay all subscription charges, including
                applicable taxes, on or before the due date specified in the invoice.
              </li>
              <li>
                The first invoice will be generated on the service activation date.
                Thereafter, invoices will be generated on a monthly or yearly basis,
                depending on the subscribed plan.
              </li>
              <li>
                SPECIFIC NET PVT. LTD. reserves the right to suspend or terminate
                services without prior notice if payment is not received by the due date.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">3. Online Refund Policy</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                If the User's bank account appears to have been debited, the User
                should avoid making a duplicate payment and contact support to verify
                the transaction.
              </li>
              <li>
                If the bank account has not been debited, the User may initiate a
                fresh payment transaction.
              </li>
              <li>
                Annual plan subscribers will receive a refund for any duplicate payment.
              </li>
              <li>
                Monthly plan subscribers will have the duplicate amount adjusted
                against their next renewal payment.
              </li>
              <li>
                Refund processing timelines may vary depending on the payment provider
                and banking institution.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TandC
