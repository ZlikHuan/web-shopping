// 商品详情页面功能
document.addEventListener('DOMContentLoaded', function() {
    const addToCartBtn = document.getElementById('addToCart');
    const quantityInput = document.getElementById('quantity');
    
    // 添加到购物车功能
    addToCartBtn.addEventListener('click', function() {
        const quantity = parseInt(quantityInput.value);
        
        if(isNaN(quantity) || quantity <= 0) {
            alert('请输入有效的商品数量');
            return;
        }
        
        // 获取当前商品信息
        const productName = document.querySelector('.product-info h2').textContent;
        const productPrice = parseFloat(document.querySelector('.price').textContent.replace('¥', ''));
        const productImage = document.querySelector('.product-image').src.split('/').pop();
        
        // 从本地存储获取现有购物车数据，如果没有则初始化为空数组
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        // 检查商品是否已存在于购物车中
        const existingItemIndex = cart.findIndex(item => item.name === productName);
        
        if(existingItemIndex > -1) {
            // 如果商品已存在，增加数量
            cart[existingItemIndex].quantity += quantity;
        } else {
            // 如果商品不存在，添加新商品
            const newItem = {
                id: Date.now(), // 使用时间戳作为唯一ID
                name: productName,
                price: productPrice,
                quantity: quantity,
                image: 'img/' + productImage
            };
            cart.push(newItem);
        }
        
        // 保存更新后的购物车数据到本地存储
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // 提示用户并跳转到购物车页面
        alert(`成功添加 ${quantity} 件 ${productName} 到购物车！`);
        window.location.href = 'cart.html';
    });
});