/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable react-hooks/exhaustive-deps */
'use client'
import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

const OrderSummary = () => {
     const router = useRouter();
     const [orderData, setOrderData] = useState(null);
     const printRef = useRef<HTMLDivElement>(null);

     useEffect(() => {
          const storedOrder = localStorage.getItem('selectedOrderData');
          if (storedOrder) {
               setOrderData(JSON.parse(storedOrder));
          } else {
               router.push('/my_orders');
          }
     }, []);

     const handlePrint = () => {
          const printContent = printRef.current;
          if (printContent) {
               const printWindow = window.open('', '', 'width=800,height=600');
               if (printWindow) {
                    printWindow.document.write(`
                    <html>
                        <head>
                            <title>Order Summary</title>
                            <style>
                                body { font-family: Arial, sans-serif; padding: 20px; }
                                .invoice-container { max-width: 800px; margin: 0 auto; }
                                .header { text-align: center; margin-bottom: 20px; }
                                .divider { border-top: 1px solid #ddd; margin: 20px 0; }
                                .two-columns { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
                                .invoice-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                                .invoice-table th { text-align: left; padding: 8px; border-bottom: 1px solid #ddd; }
                                .invoice-table td { padding: 8px; border-bottom: 1px solid #ddd; }
                                .text-right { text-align: right; }
                                .footer { margin-top: 30px; font-size: 0.9em; }
                                button { display: none; }
                            </style>
                        </head>
                        <body>
                            <div class="invoice-container">
                                ${printContent.innerHTML}
                            </div>
                        </body>
                    </html>
                `);
                    printWindow.document.close();
                    printWindow.focus();
                    printWindow.print();
                    printWindow.close();
               }
          }
     };

     if (!orderData) return <div>Loading...</div>;
     const getCurrencyCode = () => {
          //@ts-ignore
          const firstCode = orderData?.order_products?.[0]?.product?.product_details?.currecy_code;
          return firstCode || 'AED';
     };

     return (
          <div className="p-6 bg-white min-h-screen">
               <div className="max-w-4xl mx-auto" ref={printRef}>
                    {/* Header */}
                    <div className=" w-full mb-6">
                         <Link href={'/'}><Image alt="Zam_zam" height={150} width={150} src={"https://i.postimg.cc/yxxrqyyD/6a33b29c-9890-480d-9301-7772fea47b8d-removebg-preview.png"}></Image></Link>
                         <div className="h-px bg-gray-300 my-4"></div>
                    </div>

                    {/* Invoice To and Bill To Sections */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                         <div>
                              <h2 className="font-bold text-lg mb-2">Invoice To</h2>
                              <p className="font-semibold">{
                                   //@ts-ignore
                                   orderData?.customer_name || 'Customer'}</p>
                              <p>{
                                   //@ts-ignore
                                   orderData?.customer_email || 'No email'}</p>
                              <p>{
                                   //@ts-ignore
                                   orderData?.shipping_address || 'Address not provided'}</p>

                              <h2 className="font-bold text-lg mt-6 mb-2">Due Date:</h2>
                              <p>{
                                   //@ts-ignore
                                   new Date(orderData?.date).toLocaleDateString('en-US', { day: '2-digit', month: 'long', year: 'numeric' })}
                              </p>
                         </div>

                         <div>
                              <h2 className="font-bold text-lg mb-2">Bill To</h2>
                              <p className="font-semibold">{
                                   //@ts-ignore
                                   orderData?.customer_name || 'Customer'}</p>
                              <p>{
                                   //@ts-ignore
                                   orderData?.customer_email || 'No email'}</p>
                              <p>{
                                   //@ts-ignore
                                   orderData?.billing_address || orderData?.shipping_address || 'Address not provided'}</p>

                              <h2 className="font-bold text-lg mt-6 mb-2">Payment Method</h2>
                              <p>{
                                   //@ts-ignore
                                   orderData?.payment_gateway || 'CASH ON DELIVERY'}</p>
                         </div>
                    </div>

                    <div className="h-px bg-gray-300 my-4"></div>

                    {/* Items Table */}
                    <table className="w-full mb-6">
                         <thead>
                              <tr className="border-b border-gray-300">
                                   <th className="text-left pb-2">Item name</th>
                                   <th className="text-right pb-2">Unit Price</th>
                                   <th className="text-right pb-2">Quantity</th>
                                   <th className="text-right pb-2">Amount</th>
                              </tr>
                         </thead>
                         <tbody>
                              {//@ts-ignore
                                   orderData?.order_products?.map((item: any, index: number) => (
                                        <tr key={index} className="border-b border-gray-100">
                                             <td className="py-3">{item?.product?.name || 'No Name'}</td>
                                             <td className="text-right">{getCurrencyCode()} {item?.unit_price || '0.00'}</td>
                                             <td className="text-right">{item?.order_quantity || '1'}</td>
                                             <td className="text-right">
                                                  {getCurrencyCode()} {(item?.unit_price * item?.order_quantity).toFixed(2)}
                                             </td>
                                        </tr>
                                   ))}
                         </tbody>
                         <tfoot>
                              <tr>
                                   <td colSpan={3} className="text-right font-semibold pt-3">SubTotal</td>
                                   <td className="text-right font-semibold pt-3">
                                        {getCurrencyCode()} {
                                             //@ts-ignore
                                       Number((orderData?.sub_total_amount - (orderData?.delivery_fee?.toFixed(2) ?? 0)) ?? 0).toFixed(2) || '0.00'}
                                   </td>
                              </tr>
                              <tr>
                                   <td colSpan={3} className="text-right">Delivery Fee</td>
                                   <td className="text-right">
                                        {getCurrencyCode()} {
                                             //@ts-ignore
                                             orderData?.delivery_fee?.toFixed(2) || '0.00'}
                                   </td>
                              </tr>
                              <tr>
                                   <td colSpan={3} className="text-right font-bold pt-3">Grand Total</td>
                                   <td className="text-right font-bold pt-3">
                                        {getCurrencyCode()} {
                                             //@ts-ignore
                                             Number(orderData?.total_amount ?? 0).toFixed(2) || '0.00'}
                                   </td>
                              </tr>
                         </tfoot>
                    </table>

                    <div className="h-px bg-gray-300 my-4"></div>

                    {/* Footer Notes */}
                    <div className="mt-8">
                         <h3 className="font-bold mb-2">Important Note</h3>
                         <ul className="list-disc pl-5 text-sm space-y-1">
                              <li>All amounts shown on this invoice are in {getCurrencyCode()}</li>
                              <li>Once order done, money can&apos;t refund</li>
                              <li>Delivery might delay due to some external dependency</li>
                         </ul>     
                    </div>

                    {/* Action Buttons (not visible in print) */}
                    <div className="mt-8 flex gap-4 print:hidden">
                         <button
                              onClick={handlePrint}
                              className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
                         >
                              Print
                         </button>
                         {/* <button className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
                              Download
                         </button> */}
                    </div>
               </div>
          </div>
     );
};

export default OrderSummary;