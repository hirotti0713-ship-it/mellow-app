import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/contexts/AuthContext';
import { useThemeContext } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

type AuthMode = 'login' | 'signup' | 'reset';

export function AuthScreen() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const { signIn, signUp, signInWithGoogle, resetPassword } = useAuth();
  const { colors } = useThemeContext();

  const handleSubmit = async () => {
    if (!email) {
      Alert.alert('エラー', 'メールアドレスを入力してください');
      return;
    }
    if (mode !== 'reset' && !password) {
      Alert.alert('エラー', 'パスワードを入力してください');
      return;
    }
    if (mode !== 'reset' && password.length < 6) {
      Alert.alert('エラー', 'パスワードは6文字以上で入力してください');
      return;
    }

    setIsLoading(true);
    try {
      if (mode === 'reset') {
        const { error } = await resetPassword(email);
        if (error) {
          Alert.alert('エラー', 'パスワードリセットメールの送信に失敗しました');
        } else {
          Alert.alert('送信完了', 'パスワードリセット用のメールを送信しました');
          setMode('login');
        }
      } else if (mode === 'login') {
        const { error } = await signIn(email, password);
        if (error) {
          Alert.alert('ログインエラー', 'メールアドレスまたはパスワードが正しくありません');
        }
      } else {
        const { error } = await signUp(email, password);
        if (error) {
          const msg = error.message?.toLowerCase();
          let userMessage = '登録に失敗しました。もう一度お試しください。';
          if (msg?.includes('already registered') || msg?.includes('already exists')) {
            userMessage = 'このメールアドレスは既に登録されています。';
          } else if (msg?.includes('invalid email')) {
            userMessage = '無効なメールアドレスです。';
          } else if (msg?.includes('password')) {
            userMessage = 'パスワードは6文字以上で入力してください。';
          }
          Alert.alert('登録エラー', userMessage);
        } else {
          Alert.alert('登録完了', '確認メールを送信しました。メールをご確認ください。');
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      const { error } = await signInWithGoogle();
      if (error) {
        Alert.alert('Googleログインエラー', 'Googleログインに失敗しました。もう一度お試しください。');
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const titleText =
    mode === 'login' ? 'おかえりなさい' :
    mode === 'signup' ? 'はじめまして' :
    'パスワードをリセット';

  const subtitleText =
    mode === 'login' ? 'タスク管理を続けましょう' :
    mode === 'signup' ? '新しいアカウントを作成します' :
    'メールアドレスを入力してください';

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          padding: 24,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <MotiView
          from={{ opacity: 0, translateY: -20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400 }}
          style={{ alignItems: 'center', marginBottom: 32 }}
        >
          <Text style={{ fontSize: 28, fontWeight: 'bold', color: colors.foreground, marginBottom: 8 }}>
            {titleText}
          </Text>
          <Text style={{ fontSize: 15, color: colors.mutedForeground }}>
            {subtitleText}
          </Text>
        </MotiView>

        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 100 }}
          style={{
            backgroundColor: colors.card,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 24,
            gap: 16,
          }}
        >
          {/* Google Sign In */}
          {mode !== 'reset' && (
            <>
              <Button
                variant="outline"
                size="lg"
                onPress={handleGoogleSignIn}
                loading={isGoogleLoading}
                disabled={isLoading}
                style={{ gap: 8 }}
              >
                <Text style={{ fontSize: 15, fontWeight: '600', color: colors.foreground }}>
                  Googleでログイン
                </Text>
              </Button>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
                <Text style={{ fontSize: 12, color: colors.mutedForeground }}>または</Text>
                <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
              </View>
            </>
          )}

          {/* Email */}
          <Input
            label="メールアドレス"
            placeholder="example@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            editable={!isLoading && !isGoogleLoading}
          />

          {/* Password */}
          {mode !== 'reset' && (
            <Input
              label="パスワード"
              placeholder="6文字以上"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              editable={!isLoading && !isGoogleLoading}
            />
          )}

          {/* Forgot password */}
          {mode === 'login' && (
            <TouchableOpacity
              onPress={() => setMode('reset')}
              style={{ alignSelf: 'flex-end' }}
            >
              <Text style={{ fontSize: 13, color: colors.mutedForeground }}>
                パスワードを忘れた場合
              </Text>
            </TouchableOpacity>
          )}

          <Button
            variant="primary"
            size="lg"
            onPress={handleSubmit}
            loading={isLoading}
            disabled={isGoogleLoading}
          >
            {mode === 'login' ? 'ログイン' :
             mode === 'signup' ? 'アカウント作成' :
             'リセットメールを送信'}
          </Button>

          {/* Mode switch */}
          <TouchableOpacity
            onPress={() => {
              if (mode === 'reset') setMode('login');
              else setMode(mode === 'login' ? 'signup' : 'login');
            }}
            style={{ alignItems: 'center' }}
          >
            <Text style={{ fontSize: 13, color: colors.mutedForeground }}>
              {mode === 'reset' ? 'ログインに戻る' :
               mode === 'login' ? 'アカウントをお持ちでない方はこちら' :
               'すでにアカウントをお持ちの方はこちら'}
            </Text>
          </TouchableOpacity>
        </MotiView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
