// 注册页面功能
document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        // 表单验证
        if(username.trim() === '') {
            alert('请输入用户名');
            return;
        }
        
        if(email.trim() === '' || !email.includes('@')) {
            alert('请输入有效的邮箱地址');
            return;
        }
        
        if(password.length < 6) {
            alert('密码长度不能少于6位');
            return;
        }
        
        if(password !== confirmPassword) {
            alert('两次输入的密码不一致');
            return;
        }
        
        // 这里应该是发送请求到服务器进行注册
        // 模拟注册成功
        alert('注册成功！');
        window.location.href = 'login.html';
    });
});