// 登录页面功能
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // 简单验证
        if(username.trim() === '') {
            alert('请输入用户名');
            return;
        }
        
        if(password.length < 6) {
            alert('密码长度不能少于6位');
            return;
        }
        
        // 这里应该是发送请求到服务器进行验证
        // 模拟登录成功
        alert('登录成功！');
        window.location.href = 'index.html';
    });
});