// 商品详情页面功能
document.addEventListener('DOMContentLoaded', function() {
    // 获取页面元素
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const specOptions = document.querySelectorAll('.spec-option');
    const quantityInput = document.getElementById('quantity');
    const decreaseQtyBtn = document.getElementById('decreaseQty');
    const increaseQtyBtn = document.getElementById('increaseQty');
    const addToCartBtn = document.getElementById('addToCart');
    const buyNowBtn = document.getElementById('buyNow');
    
    // 图片缩略图点击事件
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            // 移除所有缩略图的激活状态
            thumbnails.forEach(t => t.classList.remove('active'));
            
            // 设置主图为点击的缩略图
            const src = this.getAttribute('data-src');
            mainImage.src = src;
            
            // 激活当前缩略图
            this.classList.add('active');
        });
    });
    
    // 规格选项点击事件
    specOptions.forEach(option => {
        option.addEventListener('click', function() {
            // 获取当前规格组的所有选项
            const specGroup = this.parentElement.querySelectorAll('.spec-option');
            
            // 移除同组所有选项的激活状态
            specGroup.forEach(o => o.classList.remove('active'));
            
            // 激活当前选项
            this.classList.add('active');
        });
    });
    
    // 数量减少按钮事件
    decreaseQtyBtn.addEventListener('click', function() {
        let qty = parseInt(quantityInput.value);
        if(qty > 1) {
            quantityInput.value = qty - 1;
        }
    });
    
    // 数量增加按钮事件
    increaseQtyBtn.addEventListener('click', function() {
        let qty = parseInt(quantityInput.value);
        if(qty < 99) {
            quantityInput.value = qty + 1;
        }
    });
    
    // 数量输入框事件
    quantityInput.addEventListener('change', function() {
        let qty = parseInt(this.value);
        if(isNaN(qty) || qty < 1) {
            this.value = 1;
        } else if(qty > 99) {
            this.value = 99;
        }
    });
    
    // 加入购物车按钮事件
    addToCartBtn.addEventListener('click', function() {
        const quantity = parseInt(quantityInput.value);
        const color = document.querySelector('.spec-option.active').getAttribute('data-value');
        const productName = document.querySelector('.product-info-detail h2').textContent;
        const productPrice = parseFloat(document.querySelector('.price').textContent.replace('¥', ''));
        
        if(isNaN(quantity) || quantity <= 0) {
            alert('请输入有效的商品数量');
            return;
        }
        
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
                name: productName + ' (' + color + '色)', // 添加颜色信息
                price: productPrice,
                quantity: quantity,
                image: 'img/goods2.png' // 使用商品主图
            };
            cart.push(newItem);
        }
        
        // 保存更新后的购物车数据到本地存储
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // 提示用户并跳转到购物车页面
        alert(`成功添加 ${quantity} 件 ${productName} (${color}色) 到购物车！`);
        window.location.href = 'cart.html';
    });
    
    // 立即购买按钮事件
    buyNowBtn.addEventListener('click', function() {
        const quantity = parseInt(quantityInput.value);
        const color = document.querySelector('.spec-option.active').getAttribute('data-value');
        
        if(isNaN(quantity) || quantity <= 0) {
            alert('请输入有效的商品数量');
            return;
        }
        
        // 这里应该跳转到订单确认页面
        alert(`准备购买 ${quantity} 件 ${color}色 无线蓝牙耳机`);
        window.location.href = 'order.html';
    });
});