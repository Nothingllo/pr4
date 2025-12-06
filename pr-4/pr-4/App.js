import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  Pressable,
  Alert,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function App() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    comment: '',
    acceptTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const commentRef = useRef();

  const validateField = (fieldName, value) => {
    const newErrors = { ...errors };

    switch (fieldName) {
      case 'name':
        if (!value.trim()) {
          newErrors.name = 'Введите имя';
        } else if (form.name.trim().length < 2) {
          newErrors.name = 'Имя должно быть не менее 2х символов';
        } else {
          delete newErrors.name;
        }
        break;

      case 'email':
        if (!value.trim()) {
          newErrors.email = 'Введите Email';
        } else if (!/\S+@\S+\.\S+/.test(form.email)) {
          newErrors.email = 'Напишите корректную почту';
        } else {
          delete newErrors.email;
        }
        break;

      case 'password':
        if (!value.trim()) {
          newErrors.password = 'Введите пароль';
        } else if (value.length < 6) {
          newErrors.password = 'Пароль должен быть не менее 6 символов';
        } else if (value === '123456') {
          newErrors.password = 'Слишком лёгкий пароль';
        } else if (value.toLowerCase().includes('password')) {
          newErrors.password = 'Пароль = пароль? нет';
        } else {
          delete newErrors.password;
        }
        break;

      case 'comment':
        if (value.length > 200) {
          newErrors.comment = 'Максимум 200 символов';
        } else {
          delete newErrors.comment;
        }
        break;
    }

    setErrors(newErrors);
  };

  const handleChange = (fieldName, value) => {
    setForm((prev) => ({ ...prev, [fieldName]: value }));

    if (touched[fieldName]) {
      validateField(fieldName, value);
    }
  };

  const handleBlur = (fieldName) => {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    validateField(fieldName, form[fieldName]);
  };

  const validateForm = () => {
    const newErrors = {};
    const newTouched = {};

    if (!form.name.trim()) {
      newErrors.name = 'Введите имя';
      newTouched.name = true;
    } else if (form.name.trim().length < 2) {
      newErrors.name = 'Имя должно быть не менее 2х символов';
      newTouched.name = true;
    }

    if (!form.email.trim()) {
      newErrors.email = 'Введите Email';
      newTouched.email = true;
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Введите корректный email';
      newTouched.email = true;
    }

    if (!form.password) {
      newErrors.password = 'Введите пароль';
      newTouched.password = true;
    } else if (form.password.length < 6) {
      newErrors.password = 'Пароль не может быть минее 6ти символов';
      newTouched.password = true;
    }

    if (form.comment.length > 200) {
      newErrors.comment = 'Максимум 200 символов';
      newTouched.comment = true;
    }

    setErrors(newErrors);
    setTouched((prev) => ({ ...prev, ...newTouched }));

    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = () => {
    if (validateForm()) {
      Alert.alert(
        'Регистрация прошла успешно',
        `Данные:\nИмя: ${form.name}\nEmail: ${form.email}\nПароль: ${
          form.password
        }\nКомментарий: ${form.comment || 'нет'}`,
        [
          {
            text: 'OK',
            onPress: () => {
              setForm({
                name: '',
                email: '',
                password: '',
                comment: '',
              });
              setErrors({});
              setTouched({});
            },
          },
        ]
      );
    } else {
      Alert.alert('Ошибка', 'Пожалуйста, исправьте ошибки в форме');
    }
  };

  const getInputStyle = (fieldName) => {
    if (touched[fieldName] && errors[fieldName]) {
      return [styles.input, styles.inputError];
    }
    return styles.input;
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Форма регистрации</Text>

        <TextInput
          ref={nameRef}
          style={getInputStyle('name')}
          placeholder="Имя *"
          value={form.name}
          onChangeText={(text) => handleChange('name', text)}
          onBlur={() => handleBlur('name')}
          returnKeyType="next"
          onSubmitEditing={() => emailRef.current.focus()}
        />
        {touched.name && errors.name && (
          <Text style={styles.error}>{errors.name}</Text>
        )}

        <TextInput
          ref={emailRef}
          style={getInputStyle('email')}
          placeholder="Email *"
          value={form.email}
          onChangeText={(text) => handleChange('email', text)}
          onBlur={() => handleBlur('email')}
          keyboardType="email-address"
          autoCapitalize="none"
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current.focus()}
        />
        {touched.email && errors.email && (
          <Text style={styles.error}>{errors.email}</Text>
        )}

        <TextInput
          ref={passwordRef}
          style={getInputStyle('password')}
          placeholder="Пароль *"
          value={form.password}
          onChangeText={(text) => handleChange('password', text)}
          onBlur={() => handleBlur('password')}
          secureTextEntry={true}
          returnKeyType="next"
          onSubmitEditing={() => commentRef.current.focus()}
        />
        {touched.password && errors.password && (
          <Text style={styles.error}>{errors.password}</Text>
        )}

        <View
          style={[
            styles.switchContainer,
            touched.acceptTerms &&
              errors.acceptTerms &&
              styles.switchContainerError,
          ]}>
          <Text style={styles.switchText}>Принять условия использования *</Text>
          <Switch
            value={form.acceptTerms}
            onValueChange={(value) => {
              handleChange('acceptTerms', value);
              if (!touched.acceptTerms) {
                setTouched((prev) => ({ ...prev, acceptTerms: true }));
              }
            }}
            trackColor={{ false: '#bdafc9', true: '#876c99' }}
            thumbColor={form.acceptTerms ? '#fff' : '#fff'}
          />
      
        </View>
        {touched.acceptTerms && errors.acceptTerms && (
          <Text style={styles.error}>{errors.acceptTerms}</Text>
        )}


        <TextInput
          ref={commentRef}
          style={[getInputStyle('comment'), styles.textArea]}
          placeholder="Комментарий (максимум 200 символов)"
          value={form.comment}
          onChangeText={(text) => handleChange('comment', text)}
          onBlur={() => handleBlur('comment')}
          multiline={true}
          numberOfLines={4}
          maxLength={200}
        />
        <Text style={styles.counter}>{form.comment.length}/200 символов</Text>
        {touched.comment && errors.comment && (
          <Text style={styles.error}>{errors.comment}</Text>
        )}

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={handleRegister}>
          <Text style={styles.buttonText}>Зарегистрироваться</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 60,
    marginTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3c3047',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
    marginBottom: 8,
  },
  inputError: {
    borderColor: '#ff6b6b',
    borderWidth: 2,
    backgroundColor: '#fff5f5',
  },
  textArea: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  counter: {
    fontSize: 12,
    color: '#666',
    textAlign: 'right',
    marginBottom: 20,
  },
  error: {
    color: '#ff6b6b',
    fontSize: 12,
    marginBottom: 15,
    fontWeight: '500',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  switchContainerError: {
    borderColor: '#ff6b6b',
    borderWidth: 2,
    backgroundColor: '#fff5f5',
  },
  switchText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
    flex: 1,
  },
  button: {
    backgroundColor: '#876c99',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonPressed: {
    backgroundColor: '#3c3047',
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
