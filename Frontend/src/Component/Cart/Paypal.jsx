import React from 'react';
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";

const Paypal = ({ amount, onSuccess, onError }) => {
  return (
    <PayPalScriptProvider options={{
      "client-id": import.meta.env.VITE_PAYPAL_CLINT_ID,
      currency: "USD"
    }}>
      <div className="max-w-md mx-auto mt-6">
        <PayPalButtons
          style={{ layout: 'vertical', color: 'gold', shape: 'rect', label: 'paypal' }}
          createOrder={(data, actions) => {
            return actions.order.create({
              purchase_units: [
                {
                  amount: {
                    value:parseFloat(amount).toFixed(2),
                  },
                },
              ],
            });
          }}
          onApprove={(data, actions) => {
            return actions.order.capture().then((details) => {
              if (onSuccess) onSuccess(details);
            });
          }}
          onError={(err) => {
            console.error("PayPal Checkout Error:", err);
            if (onError) onError(err);
          }}
        />
      </div>
    </PayPalScriptProvider>
  );
};

export default Paypal;
