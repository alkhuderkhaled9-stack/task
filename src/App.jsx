import { useState } from 'react'
import './App.css'

function RegisterForm() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmError, setConfirmError] = useState('');

  function getPasswordStrength() {
    if (password.length === 0) {
      return '';
    }
    if (password.length < 4) {
      return 'ضعيفة';
    }
    if (password.length < 8) {
      return 'متوسطة';
    }
    return 'قوية';
  }

  function getStrengthColor() {
    if (password.length === 0) {
      return 'gray';
    }
    if (password.length < 4) {
      return 'red';
    }
    if (password.length < 8) {
      return 'orange';
    }
    return 'green';
  }

  function handleSubmit() {
    setUsernameError('');
    setEmailError('');
    setPasswordError('');
    setConfirmError('');

    let hasError = false;

    if (username === '') {
      setUsernameError('ادخل اسم المستخدم');
      hasError = true;
    }

    if (email === '') { 
      setEmailError('ادخل الايميل');
      hasError = true;
    } else if (!email.includes('.') || !email.includes('@')) {
      setEmailError('الايميل غير صحيح');
      hasError = true;
    }

    if (password === '') {
      setPasswordError('ادخل كلمة المرور');
      hasError = true;
    }

    if (confirmPassword === '') {
      setConfirmError('اكد كلمة المرور');
      hasError = true;
    }

    if (password !== confirmPassword) {
      setConfirmError('كلمة المرور غير متطابقة');
      hasError = true;
    }

    if (hasError === false) {
      console.log('تم التسجيل');
      alert('تم التسجيل بنجاح!');
    }
  }

  return (
    <div className="container">

      <div className="left-side">
        <h1>مرحباً بك</h1>
        <p>اكادمية ابستروفي التعليمية</p>
      </div>

      <div className="right-side">
        <h2>إنشاء حساب</h2>

        <div className="input-group">
          <label>اسم المستخدم</label>
          <input
            type="text"
            placeholder="اسم المستخدم"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <p className="error">{usernameError}</p>
        </div>

        <div className="input-group">
          <label>البريد الالكتروني</label>
          <input
            type="email"
            placeholder="البريد الالكتروني"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <p className="error">{emailError}</p>
        </div>

        <div className="input-group">
          <label>كلمة المرور</label>
          <input
            type="password"
            placeholder="كلمة المرور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <p className="error">{passwordError}</p>
          {password.length > 0 && (
            <p style={{color: getStrengthColor()}}>
              قوة كلمة المرور: {getPasswordStrength()}
            </p>
          )}
        </div>

        <div className="input-group">
          <label>تأكيد كلمة المرور</label>
          <input
            type="password"
            placeholder="تأكيد كلمة المرور"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <p className="error">{confirmError}</p>
        </div>

        <button onClick={handleSubmit}>تسجيل</button>
      </div>

    </div>
  )
}

export default RegisterForm