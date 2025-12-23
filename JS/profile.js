// 个人中心页面功能
document.addEventListener('DOMContentLoaded', function() {
    // 模拟用户数据
    const userData = {
        username: '张三',
        email: 'zhangsan@example.com',
        regDate: '2023-01-01'
    };
    
    // 模拟订单数据
    const orders = [
        { id: 'ORD001', product: '时尚手表', amount: 199.00, status: '已发货' },
        { id: 'ORD002', product: '无线耳机', amount: 598.00, status: '已完成' },
        { id: 'ORD003', product: '智能手环', amount: 399.00, status: '待付款' }
    ];
    
    // 填充用户信息
    document.getElementById('username').textContent = userData.username;
    document.getElementById('email').textContent = userData.email;
    document.getElementById('regDate').textContent = userData.regDate;
    
    // 渲染订单列表
    const orderList = document.getElementById('orderList');
    
    if(orders.length === 0) {
        orderList.innerHTML = '<tr><td colspan="5" style="text-align: center;">暂无订单</td></tr>';
    } else {
        orders.forEach(order => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${order.id}</td>
                <td>${order.product}</td>
                <td>¥${order.amount.toFixed(2)}</td>
                <td>${order.status}</td>
                <td>
                    <button class="view-btn" data-id="${order.id}">查看</button>
                </td>
            `;
            orderList.appendChild(row);
        });
    }
    
    // 查看订单详情事件
    document.querySelectorAll('.view-btn').forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.dataset.id;
            alert(`查看订单 ${orderId} 的详情`);
            // 实际项目中应该跳转到订单详情页面
        });
    });
});