/**
 * ShopEasy Simulated Payment Gateway API Module
 */
const PaymentAPI = (function () {
    
    /**
     * Process payment asynchronously
     * @param {Object} paymentData 
     * @returns {Promise<Object>}
     */
    async function processPayment(paymentData = {}) {
        const { method = 'upi', details = {}, amount = 0, items = [], coupon = null } = paymentData;

        // Validation based on method
        if (method === 'upi' && (!details.upiId || !details.upiId.includes('@'))) {
            return { success: false, message: 'Please enter a valid UPI ID (e.g. user@okhdfcbank).' };
        }

        if (method === 'card') {
            const cleanCard = (details.cardNumber || '').replace(/\s+/g, '');
            if (cleanCard.length < 12) {
                return { success: false, message: 'Please enter a valid 16-digit card number.' };
            }
            if (!details.expiry || !details.cvv) {
                return { success: false, message: 'Please enter card expiration date and 3-digit CVV.' };
            }
        }

        if (method === 'netbanking' && !details.bank) {
            return { success: false, message: 'Please select a Bank for Net Banking.' };
        }

        // Simulate 1.5s Payment Gateway Server Handshake
        await new Promise(resolve => setTimeout(resolve, 1500));

        const transactionId = 'TXN-' + Math.floor(100000000 + Math.random() * 900000000);
        const timestamp = new Date().toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short'
        });

        const estDeliveryDate = new Date();
        estDeliveryDate.setDate(estDeliveryDate.getDate() + 3);
        const deliveryStr = estDeliveryDate.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });

        return {
            success: true,
            transactionId: transactionId,
            timestamp: timestamp,
            amountPaid: amount,
            method: method.toUpperCase(),
            paymentDetails: details,
            estimatedDelivery: deliveryStr,
            items: items,
            appliedCoupon: coupon,
            message: 'Payment completed successfully! Your order has been placed.'
        };
    }

    /**
     * Generate synthetic OTP for Card Payments
     */
    function generateOTP() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    return {
        processPayment,
        generateOTP
    };
})();
