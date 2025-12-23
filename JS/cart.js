// 购物车页面功能
document.addEventListener('DOMContentLoaded', function() {
    // 从本地存储获取购物车数据
    let cartItems = JSON.parse(localStorage.getItem('cart')) || [];
    
    const cartItemsContainer = document.getElementById('cartItems');
    const totalPriceElement = document.getElementById('totalPrice');
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const proceedToCheckoutBtn = document.getElementById('proceedToCheckout');
    
    // 渲染购物车项目
    function renderCartItems() {
        cartItemsContainer.innerHTML = '';
        
        if(cartItems.length === 0) {
            const emptyCartHtml = `
            <tr>
                <td colspan="5">
                    <div class="empty-cart">
                        <h2>购物车为空</h2>
                        <p>您的购物车中还没有商品，快去挑选喜欢的商品吧！</p>
                        <a href="index.html" class="continue-shopping">去首页看看</a>
                    </div>
                </td>
            </tr>`;
            cartItemsContainer.innerHTML = emptyCartHtml;
            totalPriceElement.textContent = '0.00';
            subtotalElement.textContent = '0.00';
            shippingElement.textContent = '0.00';
            return;
        }
        
        let subtotal = 0;
        
        cartItems.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                        <div class="cart-item-info">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">¥${item.price.toFixed(2)}</div>
                        </div>
                    </div>
                </td>
                <td>¥${item.price.toFixed(2)}</td>
                <td>
                    <div class="quantity-control">
                        <button class="quantity-btn decrease-btn" data-id="${item.id}">-</button>
                        <input type="number" min="1" value="${item.quantity}" data-id="${item.id}" class="quantity-input">
                        <button class="quantity-btn increase-btn" data-id="${item.id}">+</button>
                    </div>
                </td>
                <td>¥${itemTotal.toFixed(2)}</td>
                <td>
                    <button class="remove-btn" data-id="${item.id}">删除</button>
                </td>
            `;
            
            cartItemsContainer.appendChild(row);
        });
        
        // 计算总价
        const shipping = subtotal >= 99 ? 0 : 10; // 满99免运费
        const total = subtotal + shipping;
        
        subtotalElement.textContent = subtotal.toFixed(2);
        shippingElement.textContent = shipping.toFixed(2);
        totalPriceElement.textContent = total.toFixed(2);
        
        // 绑定数量按钮事件
        document.querySelectorAll('.decrease-btn').forEach(button => {
            button.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                const input = document.querySelector(`.quantity-input[data-id="${id}"]`);
                let quantity = parseInt(input.value);
                if(quantity > 1) {
                    updateQuantity(id, quantity - 1);
                }
            });
        });
        
        document.querySelectorAll('.increase-btn').forEach(button => {
            button.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                const input = document.querySelector(`.quantity-input[data-id="${id}"]`);
                let quantity = parseInt(input.value);
                updateQuantity(id, quantity + 1);
            });
        });
        
        // 绑定数量输入事件
        document.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('change', function() {
                const id = parseInt(this.dataset.id);
                const quantity = parseInt(this.value);
                
                if(quantity > 0) {
                    updateQuantity(id, quantity);
                } else {
                    this.value = 1; // 重置为最小值
                    updateQuantity(id, 1);
                }
            });
        });
        
        // 绑定删除事件
        document.querySelectorAll('.remove-btn').forEach(button => {
            button.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                removeItem(id);
            });
        });
    }
    
    // 更新商品数量
    function updateQuantity(id, quantity) {
        cartItems = cartItems.map(item => 
            item.id === id ? {...item, quantity} : item
        );
        
        // 更新本地存储中的购物车数据
        localStorage.setItem('cart', JSON.stringify(cartItems));
        
        renderCartItems();
    }
    
    // 删除商品
    function removeItem(id) {
        cartItems = cartItems.filter(item => item.id !== id);
        
        // 更新本地存储中的购物车数据
        localStorage.setItem('cart', JSON.stringify(cartItems));
        
        renderCartItems();
    }
    
    // 结算按钮事件
    checkoutBtn.addEventListener('click', function() {
        if(cartItems.length === 0) {
            alert('购物车为空，请先添加商品');
            return;
        }
        
        // 这里应该跳转到订单页面
        alert('跳转到订单页面');
        window.location.href = 'order.html';
    });
    
    // 去支付按钮事件
    proceedToCheckoutBtn.addEventListener('click', function() {
        if(cartItems.length === 0) {
            alert('购物车为空，请先添加商品');
            return;
        }
        
        // 跳转到结算页面
        window.location.href = 'checkout.html';
    });
    
    // 初始化渲染
    renderCartItems();
});