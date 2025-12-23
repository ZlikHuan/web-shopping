// 订单页面功能
document.addEventListener('DOMContentLoaded', function() {
    // 从本地存储获取购物车数据作为订单数据
    const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
    
    const orderItemsContainer = document.getElementById('orderItems');
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const totalElement = document.getElementById('total');
    const orderForm = document.getElementById('orderForm');
    
    // 渲染订单项目
    function renderOrderItems() {
        orderItemsContainer.innerHTML = '';
        let subtotal = 0;
        
        cartItems.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.name}</td>
                <td>¥${item.price.toFixed(2)}</td>
                <td>${item.quantity}</td>
                <td>¥${itemTotal.toFixed(2)}</td>
            `;
            
            orderItemsContainer.appendChild(row);
        });
        
        // 计算运费和总计
        const shipping = subtotal >= 99 ? 0 : 10; // 满99免运费
        const total = subtotal + shipping;
        
        subtotalElement.textContent = subtotal.toFixed(2);
        shippingElement.textContent = shipping.toFixed(2);
        totalElement.textContent = total.toFixed(2);
    }
    
    // 添加支付方式选择的交互效果
    const paymentOptions = document.querySelectorAll('.payment-option');
    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            // 移除所有选项的选中状态
            paymentOptions.forEach(opt => opt.classList.remove('selected'));
            
            // 为当前点击的选项添加选中状态
            this.classList.add('selected');
            
            // 同时选中对应的单选按钮
            const radio = this.querySelector('input[type="radio"]');
            radio.checked = true;
        });
    });
    
    // 表单提交事件
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const receiver = document.getElementById('receiver').value;
        const phone = document.getElementById('phone').value;
        const address = document.getElementById('address').value;
        const payment = document.querySelector('input[name="payment"]:checked').value;
        
        // 简单验证
        if(receiver.trim() === '') {
            alert('请输入收货人姓名');
            return;
        }
        
        if(phone.trim() === '' || !/^1[3-9]\d{9}$/.test(phone)) {
            alert('请输入有效的手机号码');
            return;
        }
        
        if(address.trim() === '') {
            alert('请输入详细地址');
            return;
        }
        
        // 这里应该是发送订单数据到服务器
        // 模拟提交成功后清空购物车
        alert('订单提交成功！');
        
        // 清空本地存储中的购物车数据
        localStorage.removeItem('cart');
        
        window.location.href = 'profile.html';
    });
    
    // 初始化渲染
    renderOrderItems();
    
    // 初始化时为默认选中的支付方式添加选中样式
    const defaultPayment = document.querySelector('input[name="payment"][value="alipay"]');
    if(defaultPayment) {
        defaultPayment.checked = true;
        const defaultOption = defaultPayment.closest('.payment-option');
        if(defaultOption) {
            defaultOption.classList.add('selected');
        }
    }
});