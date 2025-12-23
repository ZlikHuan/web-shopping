// 结算页面功能
document.addEventListener('DOMContentLoaded', function() {
    // 从本地存储获取购物车数据
    const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
    
    const editAddressBtn = document.getElementById('editAddress');
    const confirmPaymentBtn = document.getElementById('confirmPayment');
    
    // 显示订单详情
    function displayOrderDetails() {
        // 计算总价
        let subtotal = 0;
        cartItems.forEach(item => {
            subtotal += item.price * item.quantity;
        });
        
        const shipping = subtotal >= 99 ? 0 : 10; // 满99免运费
        const total = subtotal + shipping;
        
        // 更新总计显示
        document.getElementById('subtotal').textContent = subtotal.toFixed(2);
        document.getElementById('shipping').textContent = shipping.toFixed(2);
        document.getElementById('total').textContent = total.toFixed(2);
    }
    
    // 编辑地址按钮事件
    editAddressBtn.addEventListener('click', function() {
        alert('跳转到地址编辑页面');
        // 实际项目中应该跳转到地址编辑页面
    });
    
    // 确认支付按钮事件
    confirmPaymentBtn.addEventListener('click', function() {
        // 获取选中的支付方式
        const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
        
        // 模拟支付过程
        alert(`正在使用 ${getPaymentMethodName(selectedPayment)} 进行支付...`);
        
        // 模拟支付成功
        setTimeout(() => {
            alert('支付成功！');
            
            // 清空本地存储中的购物车数据
            localStorage.removeItem('cart');
            
            window.location.href = 'profile.html';
        }, 2000);
    });
    
    // 获取支付方式名称
    function getPaymentMethodName(paymentValue) {
        switch(paymentValue) {
            case 'alipay':
                return '支付宝';
            case 'wechat':
                return '微信支付';
            case 'bank':
                return '银行卡';
            default:
                return '未知支付方式';
        }
    }
    
    // 初始化显示订单详情
    displayOrderDetails();
});