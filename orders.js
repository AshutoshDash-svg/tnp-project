/**
 * ShopEasy Order History System Module
 * Manages order persistence, delivery status tracking, invoice receipts, and re-ordering.
 */
const OrdersAPI = (function () {
    const STORAGE_KEY = "ordersHistory";

    /**
     * Get all past placed orders
     */
    function getOrders() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            console.error("Error reading orders history:", e);
            return [];
        }
    }

    /**
     * Save new order from payment response
     */
    function saveOrder(txn = {}) {
        const orders = getOrders();
        
        const orderId = 'ORD-' + Math.floor(10000000 + Math.random() * 90000000);

        const newOrder = {
            id: orderId,
            transactionId: txn.transactionId || ('TXN-' + Date.now()),
            timestamp: txn.timestamp || new Date().toLocaleString('en-IN'),
            status: 'Processing', // Statuses: Processing, In Transit, Delivered
            estimatedDelivery: txn.estimatedDelivery || '3 Days',
            paymentMethod: txn.method || 'ONLINE',
            items: txn.items || [],
            amountPaid: txn.amountPaid || 0,
            appliedCoupon: txn.appliedCoupon || null,
            shippingAddress: 'Home Address, City, Pincode 110001'
        };

        orders.unshift(newOrder);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
        updateOrdersBadgeCount();

        return newOrder;
    }

    /**
     * Get order by ID
     */
    function getOrderById(orderId) {
        return getOrders().find(o => o.id === orderId || o.transactionId === orderId);
    }

    /**
     * Re-order items from past order
     */
    function reorderItems(orderId) {
        const order = getOrderById(orderId);
        if (!order || !order.items || order.items.length === 0) {
            return { success: false, message: 'Order not found' };
        }

        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        
        order.items.forEach(item => {
            for (let i = 0; i < (item.quantity || 1); i++) {
                cart.push({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    category: item.category || 'electronics',
                    image: item.image,
                    brand: item.brand || 'ShopEasy'
                });
            }
        });

        localStorage.setItem("cart", JSON.stringify(cart));
        return { success: true, count: order.items.length, message: `${order.items.length} item(s) added back to your cart!` };
    }

    /**
     * Update Navbar Orders Count Badge
     */
    function updateOrdersBadgeCount() {
        const count = getOrders().length;
        const badges = document.querySelectorAll(".ordersBadgeCount");
        badges.forEach(b => {
            b.textContent = count;
            b.style.display = count > 0 ? "inline-block" : "none";
        });
    }

    return {
        getOrders,
        saveOrder,
        getOrderById,
        reorderItems,
        updateOrdersBadgeCount
    };
})();

// Auto-update order badge on load
document.addEventListener("DOMContentLoaded", () => {
    OrdersAPI.updateOrdersBadgeCount();
});
