const products = [  
{ name: "A", price: 100, discount: 0.1, quantity: 2 },  
{ name: "B", price: 200, discount: 0.2, quantity: 1, bulkDiscount: { minQuantity: 2, extraDiscount: 0.05 } },  
{ name: "C", price: 300, discount: 0, quantity: 3, bulkDiscount: { minQuantity: 3, extraDiscount: 0.1}}  
];  
function getOrderSummary(products) {
    let totalBeforeDiscount = 0;
    let totalAfterDiscount = 0;
    let details = [];

    for (let product of products) {
        const { name, price, discount = 0, quantity, bulkDiscount } = product;

        // Tổng tiền chưa giảm
        totalBeforeDiscount += price * quantity;

        // Áp dụng discount chính
        let finalDiscount = discount;

        // Nếu có bulkDiscount và đủ số lượng thì cộng thêm extraDiscount
        if (bulkDiscount && quantity >= bulkDiscount.minQuantity) {
            finalDiscount += bulkDiscount.extraDiscount;
        }

        // Tính giá sau giảm mỗi đơn vị và làm tròn
        let finalPrice = Math.round(price * (1 - finalDiscount));

        // Tính subtotal
        let subtotal = finalPrice * quantity;

        // Cộng vào tổng tiền sau giảm
        totalAfterDiscount += subtotal;

        // Thêm vào mảng chi tiết
        details.push({
            name,
            finalPrice,
            quantity,
            subtotal
        });
    }

    return {
        totalBeforeDiscount,
        totalAfterDiscount,
        details
    };
}

console.log(getOrderSummary(products))