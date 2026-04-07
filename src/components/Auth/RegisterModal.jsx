import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  validateName,
  validatePhone,
  validateSnils,
  validateEmail,
  validatePassword,
  formatPhone,
  formatSnils,
  formatName
} from '../../utils/validation';
import './AuthModal.scss';

const RegisterModal = ({ isOpen, onClose, onSwitchToLogin }) => {
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    snils: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const handleNameChange = (e) => {
    let value = e.target.value.replace(/[^А-ЯЁа-яё\s-]/g, '');
    value = formatName(value);
    setFormData(prev => ({ ...prev, name: value }));
    if (touched.name) {
      const validation = validateName(value);
      setErrors(prev => ({ ...prev, name: validation.message }));
    }
  };

  const handlePhoneChange = (e) => {
    const value = formatPhone(e.target.value);
    setFormData(prev => ({ ...prev, phone: value }));
    if (touched.phone) {
      const validation = validatePhone(value);
      setErrors(prev => ({ ...prev, phone: validation.message }));
    }
  };

  const handleSnilsChange = (e) => {
    const value = formatSnils(e.target.value);
    setFormData(prev => ({ ...prev, snils: value }));
    if (touched.snils) {
      const validation = validateSnils(value);
      setErrors(prev => ({ ...prev, snils: validation.message }));
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value.toLowerCase().trim();
    setFormData(prev => ({ ...prev, email: value }));
    if (touched.email) {
      const validation = validateEmail(value);
      setErrors(prev => ({ ...prev, email: validation.message }));
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, password: value }));
    if (touched.password) {
      const validation = validatePassword(value);
      setErrors(prev => ({ ...prev, password: validation.message }));
    }
  };

  const handleConfirmPasswordChange = (e) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, confirmPassword: value }));
    if (touched.confirmPassword && value !== formData.password) {
      setErrors(prev => ({ ...prev, confirmPassword: 'Пароли не совпадают' }));
    } else {
      setErrors(prev => ({ ...prev, confirmPassword: '' }));
    }
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    
    switch (field) {
      case 'name':
        const nameValidation = validateName(formData.name);
        setErrors(prev => ({ ...prev, name: nameValidation.message }));
        break;
      case 'phone':
        const phoneValidation = validatePhone(formData.phone);
        setErrors(prev => ({ ...prev, phone: phoneValidation.message }));
        break;
      case 'snils':
        const snilsValidation = validateSnils(formData.snils);
        setErrors(prev => ({ ...prev, snils: snilsValidation.message }));
        break;
      case 'email':
        const emailValidation = validateEmail(formData.email);
        setErrors(prev => ({ ...prev, email: emailValidation.message }));
        break;
      case 'password':
        const passwordValidation = validatePassword(formData.password);
        setErrors(prev => ({ ...prev, password: passwordValidation.message }));
        break;
      case 'confirmPassword':
        if (formData.confirmPassword !== formData.password) {
          setErrors(prev => ({ ...prev, confirmPassword: 'Пароли не совпадают' }));
        }
        break;
      default:
        break;
    }
  };

  const validateAll = () => {
    const nameValidation = validateName(formData.name);
    const phoneValidation = validatePhone(formData.phone);
    const snilsValidation = validateSnils(formData.snils);
    const emailValidation = validateEmail(formData.email);
    const passwordValidation = validatePassword(formData.password);

    const newErrors = {
      name: nameValidation.message,
      phone: phoneValidation.message,
      snils: snilsValidation.message,
      email: emailValidation.message,
      password: passwordValidation.message,
      confirmPassword: formData.confirmPassword !== formData.password ? 'Пароли не совпадают' : ''
    };

    setErrors(newErrors);
    setTouched({
      name: true,
      phone: true,
      snils: true,
      email: true,
      password: true,
      confirmPassword: true
    });

    return Object.values(newErrors).every(error => !error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateAll()) {
      return;
    }

    setStatus('loading');
    await new Promise(resolve => setTimeout(resolve, 1000));

    const result = register({
      name: formData.name,
      phone: formData.phone,
      snils: formData.snils,
      email: formData.email,
      password: formData.password
    });

    if (result.success) {
      setStatus('success');
      setMessage(result.message);
      
      setTimeout(() => {
        onClose();
        setStatus('idle');
        setMessage('');
        setFormData({
          name: '',
          phone: '',
          snils: '',
          email: '',
          password: '',
          confirmPassword: ''
        });
        setErrors({});
        setTouched({});
        
        if (onSwitchToLogin) {
          onSwitchToLogin();
        }
      }, 2000);
    } else {
      setStatus('error');
      setMessage(result.message);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content auth-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <div className="auth-header">
          <h2>Регистрация</h2>
          <p>Создайте аккаунт для записи на приём</p>
        </div>

        {status === 'success' ? (
          <div className="auth-success">
            <span className="success-icon">✅</span>
            <h3>Регистрация успешна!</h3>
            <p>Перенаправление на вход...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className="form-group">
              <label>ФИО *</label>
              <input
                type="text"
                value={formData.name}
                onChange={handleNameChange}
                onBlur={() => handleBlur('name')}
                className={touched.name && errors.name ? 'input-error' : ''}
                placeholder="Иванов Иван Иванович"
                required
              />
              {touched.name && errors.name && (
                <span className="error-message">❌ {errors.name}</span>
              )}
              <span className="field-hint">2-3 слова, только кириллица</span>
            </div>

            <div className="form-group">
              <label>Номер телефона *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={handlePhoneChange}
                onBlur={() => handleBlur('phone')}
                className={touched.phone && errors.phone ? 'input-error' : ''}
                placeholder="+7 (___) ___-__-__"
                required
              />
              {touched.phone && errors.phone && (
                <span className="error-message">❌ {errors.phone}</span>
              )}
            </div>

            <div className="form-group">
              <label>СНИЛС *</label>
              <input
                type="text"
                value={formData.snils}
                onChange={handleSnilsChange}
                onBlur={() => handleBlur('snils')}
                className={touched.snils && errors.snils ? 'input-error' : ''}
                placeholder="xxx-xxx-xxx xx"
                required
              />
              {touched.snils && errors.snils && (
                <span className="error-message">❌ {errors.snils}</span>
              )}
              <span className="field-hint">11 цифр в формате xxx-xxx-xxx xx</span>
            </div>

            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={handleEmailChange}
                onBlur={() => handleBlur('email')}
                className={touched.email && errors.email ? 'input-error' : ''}
                placeholder="example@mail.ru"
                required
              />
              {touched.email && errors.email && (
                <span className="error-message">❌ {errors.email}</span>
              )}
            </div>

            <div className="form-group form-group--password">
              <label>Пароль *</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handlePasswordChange}
                  onBlur={() => handleBlur('password')}
                  className={touched.password && errors.password ? 'input-error' : ''}
                  placeholder="Минимум 6 символов"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                >
                  {showPassword ? (
                    <svg className="eye-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  ) : (
                    <svg className="eye-icon eye-closed" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                      <line x1="1" y1="1" x2="23" y2="23"></line>
                    </svg>
                  )}
                </button>
              </div>
              {touched.password && errors.password && (
                <span className="error-message">❌ {errors.password}</span>
              )}
            </div>

            <div className="form-group form-group--password">
              <label>Подтверждение пароля *</label>
              <div className="password-input-wrapper">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={handleConfirmPasswordChange}
                  onBlur={() => handleBlur('confirmPassword')}
                  className={touched.confirmPassword && errors.confirmPassword ? 'input-error' : ''}
                  placeholder="Повторите пароль"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? 'Скрыть пароль' : 'Показать пароль'}
                >
                  {showConfirmPassword ? (
                    <svg className="eye-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  ) : (
                    <svg className="eye-icon eye-closed" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                      <line x1="1" y1="1" x2="23" y2="23"></line>
                    </svg>
                  )}
                </button>
              </div>
              {touched.confirmPassword && errors.confirmPassword && (
                <span className="error-message">❌ {errors.confirmPassword}</span>
              )}
            </div>

            {status === 'error' && (
              <div className="auth-error">{message}</div>
            )}

            <button 
              type="submit" 
              className="btn btn--submit"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? (
                <>
                  <span className="loader"></span>
                  Регистрация...
                </>
              ) : (
                'Зарегистрироваться'
              )}
            </button>

            <p className="auth-switch">
              Уже есть аккаунт?{' '}
              <button type="button" onClick={onSwitchToLogin}>
                Войти
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default RegisterModal;